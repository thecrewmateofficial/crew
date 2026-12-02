/**
 * /api/admin/*  (Cloudflare Pages Function), for the team only.
 *
 * The dashboard at /admin signs in with an email and password and then uses
 * a session cookie (see functions/_lib/auth.js). Scripts can still use the
 * header  Authorization: Bearer <ADMIN_TOKEN>.
 *
 *   POST /api/admin/login              { email, password }
 *   POST /api/admin/logout
 *   GET  /api/admin/me                 who is signed in
 *   GET  /api/admin/summary            counts for the dashboard
 *   GET  /api/admin/leads              latest 1000 leads (JSON; ?format=csv for a spreadsheet)
 *   GET  /api/admin/applications       latest 1000 applications (JSON or ?format=csv)
 *   GET  /api/admin/jobs               every role, open or closed
 *   GET  /api/admin/resume?id=AP-...   download that applicant's CV
 *   POST /api/admin/status             { table: "leads"|"applications", id, status }
 *   POST /api/admin/notes              { id, notes }  your own notes on a lead
 *   POST /api/admin/job                { slug, open: true|false }
 */
import { json, safeEqual } from '../../_lib/util.js';
import { verifyPassword, makeSession, readSession, sessionCookie, tooManyFails, recordLogin } from '../../_lib/auth.js';
import { getCv } from '../../_lib/cvstore.js';

const LEAD_STATUSES = ['New', 'Contacted', 'Qualified', 'Proposal sent', 'Won', 'Lost'];
const APPLICATION_STATUSES = ['New', 'Shortlisted', 'Interview', 'Hired', 'Rejected'];

function csv(rows) {
  if (!rows.length) return '';
  const cols = Object.keys(rows[0]);
  const cell = (v) => {
    const s = String(v ?? '');
    // Neutralise spreadsheet formulas, then quote.
    const safe = /^[=+\-@]/.test(s) ? `'${s}` : s;
    return `"${safe.replace(/"/g, '""')}"`;
  };
  return [cols.join(','), ...rows.map((r) => cols.map((c) => cell(r[c])).join(','))].join('\n');
}

async function readJson(request) {
  try { return await request.json(); } catch { return null; }
}

async function login(request, env) {
  if (!env.ADMIN_EMAIL || !env.ADMIN_PASSWORD_HASH) return json({ ok: false, code: 'not_configured' }, 503);
  const ip = request.headers.get('cf-connecting-ip') || 'local';
  if (await tooManyFails(env, ip)) return json({ ok: false, code: 'too_many_attempts' }, 429);

  const body = await readJson(request);
  const email = String(body?.email || '').trim().toLowerCase();
  const password = String(body?.password || '');
  const emailOk = safeEqual(email, String(env.ADMIN_EMAIL).trim().toLowerCase());
  // Always run the slow hash, so a wrong email takes as long as a wrong password.
  const passOk = await verifyPassword(password, env.ADMIN_PASSWORD_HASH);
  const ok = emailOk && passOk && password.length > 0;
  await recordLogin(env, ip, ok);
  if (!ok) return json({ ok: false, code: 'wrong_credentials' }, 401);

  return json({ ok: true, email }, 200, { 'Set-Cookie': sessionCookie(await makeSession(env, email)) });
}

export async function onRequest({ request, env, params }) {
  const path = (params.path || []).join('/');
  const url = new URL(request.url);
  const method = request.method;

  if (method === 'POST' && path === 'login') return login(request, env);
  if (method === 'POST' && path === 'logout') return json({ ok: true }, 200, { 'Set-Cookie': sessionCookie('', 0) });

  // Who is asking: a signed-in session, or a script with the bearer token.
  const token = (request.headers.get('authorization') || '').replace(/^Bearer\s+/i, '');
  const viaToken = Boolean(env.ADMIN_TOKEN && token && safeEqual(token, env.ADMIN_TOKEN));
  const user = viaToken ? 'token' : await readSession(env, request);
  if (!user) return json({ ok: false, code: 'unauthorised' }, 401);

  // Changes from the browser must come from the dashboard itself.
  if (method === 'POST' && !viaToken && request.headers.get('x-crewmate-admin') !== '1') return json({ ok: false, code: 'forbidden' }, 403);

  if (method === 'GET' && path === 'me') return json({ ok: true, email: user });
  if (!env.DB) return json({ ok: false, code: 'no_db' }, 503);

  if (method === 'GET' && path === 'summary') {
    const one = (sql) => env.DB.prepare(sql).first().then((r) => r?.n ?? 0).catch(() => 0);
    const [leads, newLeads, apps, newApps, openRoles] = await Promise.all([
      one('SELECT COUNT(*) AS n FROM leads'),
      one("SELECT COUNT(*) AS n FROM leads WHERE status = 'New'"),
      one('SELECT COUNT(*) AS n FROM applications'),
      one("SELECT COUNT(*) AS n FROM applications WHERE status = 'New'"),
      one('SELECT COUNT(*) AS n FROM jobs WHERE is_open = 1'),
    ]);
    return json({ ok: true, leads, newLeads, applications: apps, newApplications: newApps, openRoles, leadStatuses: LEAD_STATUSES, applicationStatuses: APPLICATION_STATUSES });
  }

  if (method === 'GET' && (path === 'leads' || path === 'applications')) {
    const { results } = await env.DB.prepare(`SELECT * FROM ${path} ORDER BY created_at DESC LIMIT 1000`).all();
    if (url.searchParams.get('format') === 'csv') {
      return new Response(csv(results), {
        headers: { 'Content-Type': 'text/csv; charset=utf-8', 'Content-Disposition': `attachment; filename="crewmate-${path}.csv"`, 'Cache-Control': 'no-store' },
      });
    }
    return json({ ok: true, count: results.length, rows: results });
  }

  if (method === 'GET' && path === 'jobs') {
    const { results } = await env.DB.prepare('SELECT slug, title, team, location, job_type, openings, is_open FROM jobs ORDER BY sort, title').all();
    return json({ ok: true, rows: results });
  }

  if (method === 'GET' && path === 'resume') {
    const row = await env.DB.prepare('SELECT resume_key, resume_name, resume_type FROM applications WHERE id = ?').bind(url.searchParams.get('id') || '').first();
    if (!row) return json({ ok: false, code: 'not_found' }, 404);
    const body = await getCv(env, row.resume_key);
    if (!body) return json({ ok: false, code: 'not_found' }, 404);
    return new Response(body, {
      headers: { 'Content-Type': row.resume_type, 'Content-Disposition': `attachment; filename="${row.resume_name}"`, 'Cache-Control': 'no-store' },
    });
  }

  if (method === 'POST' && path === 'status') {
    const body = await readJson(request);
    if (!body) return json({ ok: false, code: 'bad_json' }, 400);
    const allowed = body.table === 'leads' ? LEAD_STATUSES : body.table === 'applications' ? APPLICATION_STATUSES : null;
    if (!allowed || !allowed.includes(body.status)) return json({ ok: false, code: 'invalid' }, 422);
    const res = await env.DB.prepare(`UPDATE ${body.table} SET status = ? WHERE id = ?`).bind(body.status, String(body.id || '')).run();
    return json({ ok: true, changed: res.meta?.changes ?? 0 });
  }

  if (method === 'POST' && path === 'notes') {
    const body = await readJson(request);
    if (!body) return json({ ok: false, code: 'bad_json' }, 400);
    const notes = String(body.notes ?? '').slice(0, 5000);
    const update = () => env.DB.prepare('UPDATE leads SET admin_notes = ? WHERE id = ?').bind(notes, String(body.id || '')).run();
    let res;
    try {
      res = await update();
    } catch (err) {
      // Databases created before the dashboard existed lack the column: add it once.
      if (!/no such column/i.test(String(err?.message))) throw err;
      await env.DB.prepare('ALTER TABLE leads ADD COLUMN admin_notes TEXT').run();
      res = await update();
    }
    return json({ ok: true, changed: res.meta?.changes ?? 0 });
  }

  if (method === 'POST' && path === 'job') {
    const body = await readJson(request);
    if (!body || typeof body.open !== 'boolean') return json({ ok: false, code: 'invalid' }, 422);
    const res = await env.DB.prepare('UPDATE jobs SET is_open = ? WHERE slug = ?').bind(body.open ? 1 : 0, String(body.slug || '')).run();
    return json({ ok: true, changed: res.meta?.changes ?? 0 });
  }

  return json({ ok: false, code: 'not_found' }, 404);
}

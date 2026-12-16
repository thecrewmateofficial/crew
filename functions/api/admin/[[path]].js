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
 *   GET  /api/admin/role?slug=...      one role with every field, for editing
 *   POST /api/admin/role               add or edit a role (see saveRole)
 *   POST /api/admin/delete             { table: "leads"|"applications"|"jobs"|"chats", ids: [...] }  permanent
 *
 *   Chatbot
 *   GET  /api/admin/chats              latest 1000 conversations (JSON or ?format=csv)
 *   GET  /api/admin/chat?id=...        one conversation with every message, both sides
 *   GET  /api/admin/questions          what visitors ask, grouped, with how often and whether it was answered
 *   GET  /api/admin/messages?format=csv  every message of every conversation, for a spreadsheet
 *   POST /api/admin/status             also takes table "chats"
 *   POST /api/admin/notes              also takes { table: "chats" }
 */
import { json, safeEqual } from '../../_lib/util.js';
import { verifyPassword, makeSession, readSession, sessionCookie, tooManyFails, recordLogin, isAdminEmail } from '../../_lib/auth.js';
import { getCv, deleteCv } from '../../_lib/cvstore.js';
import { ensureChatTables, DEFAULT_DAILY_LIMIT } from '../../../server/chat.js';

const LEAD_STATUSES = ['New', 'Contacted', 'Qualified', 'Proposal sent', 'Won', 'Lost'];
const APPLICATION_STATUSES = ['New', 'Shortlisted', 'Interview', 'Hired', 'Rejected'];
const CHAT_STATUSES = ['New', 'Lead', 'Followed up', 'Not relevant'];
const csvResponse = (rows, name) => new Response(csv(rows), {
  headers: { 'Content-Type': 'text/csv; charset=utf-8', 'Content-Disposition': `attachment; filename="crewmate-${name}.csv"`, 'Cache-Control': 'no-store' },
});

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

const ROLE_TEXT = { title: 120, team: 60, location: 120, job_type: 60, experience: 60, degree: 120, hours: 60, days: 60, tagline: 400 };
const lines = (v) => (Array.isArray(v) ? v : String(v ?? '').split('\n'))
  .map((x) => String(x).replace(/\s+/g, ' ').trim()).filter(Boolean).slice(0, 30).map((x) => x.slice(0, 300));
const slugify = (t) => String(t).toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 70);

/** Adds a role, or edits one when `original` names an existing slug. */
async function saveRole(env, body) {
  const v = {};
  for (const [k, max] of Object.entries(ROLE_TEXT)) v[k] = String(body[k] ?? '').replace(/\s+/g, ' ').trim().slice(0, max);
  const errors = {};
  if (v.title.length < 2) errors.title = 'Enter the role title.';
  const slug = slugify(body.slug || v.title);
  if (!slug) errors.slug = 'The role needs a web address.';
  const openings = Math.max(0, Math.min(999, Number.parseInt(body.openings, 10) || 0));
  const sort = Math.max(-999, Math.min(999, Number.parseInt(body.sort, 10) || 0));
  const duties = lines(body.duties); const skills = lines(body.skills); const benefits = lines(body.benefits);
  if (!duties.length) errors.duties = 'Add at least one duty.';
  if (Object.keys(errors).length) return json({ ok: false, code: 'invalid', errors }, 422);

  const original = String(body.original || '');
  const clash = await env.DB.prepare('SELECT slug FROM jobs WHERE slug = ?').bind(slug).first();
  if (clash && clash.slug !== original) return json({ ok: false, code: 'invalid', errors: { slug: 'Another role already uses this web address.' } }, 422);

  const vals = [slug, v.title, v.team, v.location, v.job_type, v.experience, v.degree, openings, v.hours, v.days, v.tagline,
    JSON.stringify(duties), JSON.stringify(skills), JSON.stringify(benefits), body.is_open === false ? 0 : 1, sort];
  if (original) {
    const res = await env.DB.prepare(`UPDATE jobs SET slug = ?, title = ?, team = ?, location = ?, job_type = ?, experience = ?, degree = ?,
      openings = ?, hours = ?, days = ?, tagline = ?, duties = ?, skills = ?, benefits = ?, is_open = ?, sort = ? WHERE slug = ?`).bind(...vals, original).run();
    if (!res.meta?.changes) return json({ ok: false, code: 'not_found' }, 404);
  } else {
    await env.DB.prepare(`INSERT INTO jobs (slug, title, team, location, job_type, experience, degree, openings, hours, days, tagline, duties, skills, benefits, is_open, sort)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`).bind(...vals).run();
  }
  return json({ ok: true, slug });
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
  const emailOk = isAdminEmail(env, email);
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
  if (!user) {
    // A wrong bearer token is a failed sign-in too. Without this the token is
    // the one credential here that can be guessed at an unlimited rate.
    if (token) {
      const ip = request.headers.get('cf-connecting-ip') || 'local';
      if (await tooManyFails(env, ip)) return json({ ok: false, code: 'too_many_attempts' }, 429);
      await recordLogin(env, ip, false);
    }
    return json({ ok: false, code: 'unauthorised' }, 401);
  }

  // Changes from the browser must come from the dashboard itself.
  if (method === 'POST' && !viaToken && request.headers.get('x-crewmate-admin') !== '1') return json({ ok: false, code: 'forbidden' }, 403);

  if (method === 'GET' && path === 'me') return json({ ok: true, email: user });
  if (!env.DB) return json({ ok: false, code: 'no_db' }, 503);
  await ensureChatTables(env.DB);

  if (method === 'GET' && path === 'summary') {
    const one = (sql) => env.DB.prepare(sql).first().then((r) => r?.n ?? 0).catch(() => 0);
    const [leads, newLeads, apps, newApps, openRoles, chats, newChats, chatLeads, unansweredQs, chatToday] = await Promise.all([
      one('SELECT COUNT(*) AS n FROM leads'),
      one("SELECT COUNT(*) AS n FROM leads WHERE status = 'New'"),
      one('SELECT COUNT(*) AS n FROM applications'),
      one("SELECT COUNT(*) AS n FROM applications WHERE status = 'New'"),
      one('SELECT COUNT(*) AS n FROM jobs WHERE is_open = 1'),
      one('SELECT COUNT(*) AS n FROM chat_sessions WHERE messages > 0'),
      one("SELECT COUNT(*) AS n FROM chat_sessions WHERE messages > 0 AND status = 'New'"),
      one('SELECT COUNT(*) AS n FROM chat_sessions WHERE lead_id IS NOT NULL'),
      one("SELECT COUNT(DISTINCT norm) AS n FROM chat_messages WHERE role = 'visitor' AND kind = 'question' AND answered = 0"),
      one(`SELECT n FROM chat_usage WHERE day = '${new Date().toISOString().slice(0, 10)}'`),
    ]);
    const limit = Number.parseInt(env.CHAT_DAILY_LIMIT, 10);
    const chatLimit = Number.isFinite(limit) && limit >= 0 ? limit : DEFAULT_DAILY_LIMIT;
    return json({ ok: true, leads, newLeads, applications: apps, newApplications: newApps, openRoles, chats, newChats, chatLeads, unansweredQuestions: unansweredQs, chatToday, chatLimit,
      leadStatuses: LEAD_STATUSES, applicationStatuses: APPLICATION_STATUSES, chatStatuses: CHAT_STATUSES });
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

  if (method === 'GET' && path === 'chats') {
    // Opened-but-silent chats are left out: they are page views, not conversations.
    const { results } = await env.DB.prepare(`SELECT s.*, (SELECT text FROM chat_messages m WHERE m.session_id = s.id AND m.role = 'visitor' AND m.kind = 'question' ORDER BY m.id LIMIT 1) AS first_question
      FROM chat_sessions s WHERE s.messages > 0 ORDER BY s.updated_at DESC LIMIT 1000`).all();
    const rows = results.map((r) => {
      let interests = {};
      try { interests = JSON.parse(r.interests || '{}'); } catch { /* keep empty */ }
      const utm = (() => { try { return JSON.parse(r.utm || '{}'); } catch { return {}; } })();
      return { ...r, interests: Object.entries(interests).sort((a, b) => b[1] - a[1]).map(([k]) => k).join(', '), utm_source: utm.utmSource || '', utm_campaign: utm.utmCampaign || '', utm: undefined, lead_step: undefined, lead_asked: undefined };
    });
    if (url.searchParams.get('format') === 'csv') return csvResponse(rows, 'chats');
    return json({ ok: true, count: rows.length, rows });
  }

  if (method === 'GET' && path === 'chat') {
    const id = url.searchParams.get('id') || '';
    const session = await env.DB.prepare('SELECT * FROM chat_sessions WHERE id = ?').bind(id).first();
    if (!session) return json({ ok: false, code: 'not_found' }, 404);
    const { results } = await env.DB.prepare('SELECT id, at, role, kind, text, entry_id, topic, score, answered FROM chat_messages WHERE session_id = ? ORDER BY id').bind(id).all();
    return json({ ok: true, session, messages: results });
  }

  if (method === 'GET' && path === 'questions') {
    const { results } = await env.DB.prepare(`SELECT norm, MAX(text) AS example, COUNT(*) AS asked, SUM(answered) AS answered, COUNT(DISTINCT session_id) AS visitors,
        MAX(at) AS last_asked, MAX(topic) AS topic, MAX(entry_id) AS entry_id, MAX(session_id) AS last_session
      FROM chat_messages WHERE role = 'visitor' AND kind = 'question' AND norm IS NOT NULL AND norm != ''
      GROUP BY norm ORDER BY last_asked DESC LIMIT 2000`).all();
    const rows = results.map((r) => ({ ...r, status: r.answered === r.asked ? 'Answered' : r.answered ? 'Sometimes answered' : 'Unanswered' }));
    if (url.searchParams.get('format') === 'csv') return csvResponse(rows, 'chat-questions');
    return json({ ok: true, count: rows.length, rows });
  }

  if (method === 'GET' && path === 'messages') {
    const { results } = await env.DB.prepare(`SELECT s.ref AS chat, s.name, s.phone, s.email, m.at, m.role, m.kind, m.text, m.topic, m.answered
      FROM chat_messages m JOIN chat_sessions s ON s.id = m.session_id ORDER BY m.id DESC LIMIT 20000`).all();
    return csvResponse(results, 'chat-messages');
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
    const tables = { leads: ['leads', LEAD_STATUSES], applications: ['applications', APPLICATION_STATUSES], chats: ['chat_sessions', CHAT_STATUSES] };
    const [table, allowed] = tables[body.table] || [];
    if (!allowed || !allowed.includes(body.status)) return json({ ok: false, code: 'invalid' }, 422);
    const res = await env.DB.prepare(`UPDATE ${table} SET status = ? WHERE id = ?`).bind(body.status, String(body.id || '')).run();
    return json({ ok: true, changed: res.meta?.changes ?? 0 });
  }

  if (method === 'POST' && path === 'notes') {
    const body = await readJson(request);
    if (!body) return json({ ok: false, code: 'bad_json' }, 400);
    const notes = String(body.notes ?? '').slice(0, 5000);
    if (body.table === 'chats') {
      const res = await env.DB.prepare('UPDATE chat_sessions SET admin_notes = ? WHERE id = ?').bind(notes, String(body.id || '')).run();
      return json({ ok: true, changed: res.meta?.changes ?? 0 });
    }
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

  if (method === 'GET' && path === 'role') {
    const row = await env.DB.prepare('SELECT * FROM jobs WHERE slug = ?').bind(url.searchParams.get('slug') || '').first();
    if (!row) return json({ ok: false, code: 'not_found' }, 404);
    const list = (x) => { try { const a = JSON.parse(x || '[]'); return Array.isArray(a) ? a : []; } catch { return []; } };
    return json({ ok: true, role: { ...row, duties: list(row.duties), skills: list(row.skills), benefits: list(row.benefits) } });
  }

  if (method === 'POST' && path === 'role') {
    const body = await readJson(request);
    if (!body) return json({ ok: false, code: 'bad_json' }, 400);
    return saveRole(env, body);
  }

  if (method === 'POST' && path === 'delete') {
    const body = await readJson(request);
    const table = body?.table;
    const ids = Array.isArray(body?.ids) ? body.ids.map(String).filter(Boolean).slice(0, 500) : [];
    if (!['leads', 'applications', 'jobs', 'chats'].includes(table) || !ids.length) return json({ ok: false, code: 'invalid' }, 422);
    const key = table === 'jobs' ? 'slug' : 'id';
    let removed = 0;
    for (const id of ids) {
      if (table === 'applications') {
        const row = await env.DB.prepare('SELECT resume_key FROM applications WHERE id = ?').bind(id).first();
        if (row?.resume_key) await deleteCv(env, row.resume_key);
      }
      if (table === 'chats') {
        await env.DB.prepare('DELETE FROM chat_messages WHERE session_id = ?').bind(id).run();
        const res = await env.DB.prepare('DELETE FROM chat_sessions WHERE id = ?').bind(id).run();
        removed += res.meta?.changes ?? 0;
        continue;
      }
      const res = await env.DB.prepare(`DELETE FROM ${table} WHERE ${key} = ?`).bind(id).run();
      removed += res.meta?.changes ?? 0;
    }
    return json({ ok: true, removed });
  }

  return json({ ok: false, code: 'not_found' }, 404);
}

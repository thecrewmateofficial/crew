/**
 * GET /api/jobs  (Cloudflare Pages Function)
 *
 * The open roles from D1, newest order first. The careers page renders the
 * built-in list (src/data/careers.js) and swaps in this one when it answers,
 * so roles can be opened or closed in the database without a redeploy.
 */
import { json } from '../_lib/util.js';

const list = (v) => { try { const a = JSON.parse(v || '[]'); return Array.isArray(a) ? a : []; } catch { return []; } };

export async function onRequestGet({ env }) {
  if (!env.DB) return json({ ok: false, code: 'no_db' }, 503);
  const { results } = await env.DB.prepare('SELECT * FROM jobs WHERE is_open = 1 ORDER BY sort, title').all();
  const jobs = results.map((r) => ({
    slug: r.slug, title: r.title, team: r.team, location: r.location, type: r.job_type,
    experience: r.experience, degree: r.degree, openings: r.openings, hours: r.hours, days: r.days,
    tagline: r.tagline, duties: list(r.duties), skills: list(r.skills), benefits: list(r.benefits),
  }));
  return json({ ok: true, jobs }, 200, { 'Cache-Control': 'public, max-age=300' });
}

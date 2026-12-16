/**
 * POST /api/chat  (Cloudflare Pages Function)
 *
 * The website chatbot. Answers come from the site's own content (see
 * server/chat.js and server/chatSearch.js); no AI service is called. Every
 * message is saved to D1 for the admin dashboard, and a completed set of
 * contact details becomes a lead and an email to the team.
 */
import { handleChat, chatStatus } from '../../server/chat.js';
import { json, allowedHosts, rowsHtml } from '../_lib/util.js';
import { sendMail, teamInbox } from '../_lib/mail.js';

/*
 * Visitors reach this function through Vercel (vercel.json rewrites /api/*),
 * so Cloudflare's own location is Vercel's server. Vercel passes the visitor's
 * on in x-vercel-ip-* headers; fall back to Cloudflare's for direct calls.
 */
function visitorGeo(request) {
  const h = (k) => { try { return decodeURIComponent(request.headers.get(k) || ''); } catch { return ''; } };
  return { country: h('x-vercel-ip-country') || request.cf?.country, city: h('x-vercel-ip-city') || request.cf?.city };
}

export async function onRequestPost(context) {
  const { request, env } = context;
  const notify = async ({ id, session: s, interests, asked }) => {
    context.waitUntil(sendMail(env, {
      to: teamInbox(env),
      subject: `New chatbot lead ${id}: ${s.name} (${s.location})`,
      html: `<h2 style="font:600 18px sans-serif">New lead from the website chatbot</h2>${rowsHtml([
        ['Lead ID', id], ['Chat', s.ref], ['Name', s.name], ['Phone', s.phone], ['Email', s.email], ['Location', s.location],
        ['Country (approx)', [s.city, s.country].filter(Boolean).join(', ')], ['Interested in', interests.join(', ')],
        ['Asked', asked.join('\n')], ['Opened on', s.page],
      ])}<p style="font:14px sans-serif">The full conversation is in the admin dashboard under Chats.</p>`,
      replyTo: s.email || undefined,
    }).catch((e) => console.error('[chat] mail', e)));
  };
  const { status, json: body } = await handleChat({
    rawBody: await request.text(),
    origin: request.headers.get('origin') || '',
    db: env.DB,
    geo: visitorGeo(request),
    allowedHosts: allowedHosts(env),
    notify,
    limit: env.CHAT_DAILY_LIMIT,
  });
  return json(body, status);
}

/**
 * GET /api/chat: is the chat on today? The widget asks once per visit and
 * stays hidden when the answer is no, or when this function does not answer
 * at all (Cloudflare's free daily limit reached, in either fail mode).
 */
export async function onRequestGet({ env }) {
  const { on } = await chatStatus({ db: env.DB, limit: env.CHAT_DAILY_LIMIT });
  return json({ ok: true, on }, 200, { 'Cache-Control': 'no-store' });
}

export const onRequest = () => json({ ok: false, code: 'method' }, 405, { Allow: 'GET, POST' });

/**
 * The website chatbot's conversation logic, independent of where it runs.
 *
 * functions/api/chat.js calls this on Cloudflare with the D1 database; the
 * Vite dev server calls the very same code with a local SQLite database that
 * speaks D1's API (scripts/d1-local.js). Same answers, same storage.
 *
 * Every message is stored, the visitor's and the bot's, so the admin
 * dashboard shows each conversation exactly as it happened.
 *
 * Request:  POST { sid, type: 'open' | 'message' | 'lead-yes' | 'lead-no', text?, page?, attribution? }
 * Response: { ok, reply, links, chips, ask, expect, leadId? }
 */
import { buildKnowledge } from './chatKnowledge.js';
import { buildIndex, search, confident, normalise } from './chatSearch.js';
import { makeId, makeLeadId, istStamp, isAllowedOrigin } from './enquiry.js';
import { chatbot } from '../src/data/chatbot.js';
import { greetingFor, leadIn, smallTalk, inBubbles, notUs } from './chatVoice.js';

const MAX_BODY = 4000;
const MAX_TEXT = 500;
const MAX_MESSAGES = 80;
const SID = /^[A-Za-z0-9-]{16,64}$/;
const STEPS = ['name', 'phone', 'email', 'location'];
/* Asking for details right away is the strongest signal; these always offer it. */
const STRONG = new Set(['price-general', 'start', 'contact']);
const WHATSAPP = { to: 'https://wa.me/919150172615?text=Hi%20Crewmate%2C%20I%20was%20chatting%20on%20your%20website.', label: 'WhatsApp the crew' };

/*
 * Staying inside Cloudflare's free plan. Workers Free allows 100,000 function
 * requests and D1 Free 100,000 rows written a day, both reset at 00:00 UTC.
 * One chat turn writes roughly ten rows (messages, their index, the session),
 * and the site's forms share the same allowance, so the chat stops itself
 * well before the account's limit and the widget hides until the next day.
 * Set CHAT_DAILY_LIMIT to change it (0 turns the chat off).
 */
export const DEFAULT_DAILY_LIMIT = 4000;
const utcDay = (now) => now.toISOString().slice(0, 10);
const limitOf = (v) => { const n = Number.parseInt(v, 10); return Number.isFinite(n) && n >= 0 ? n : DEFAULT_DAILY_LIMIT; };

/** Is the chat taking messages today? Costs one row read. Used by GET /api/chat. */
export async function chatStatus({ db, now = new Date(), limit }) {
  const max = limitOf(limit);
  if (!db || max === 0) return { on: false };
  try {
    await ensureChatTables(db);
    const row = await db.prepare('SELECT n FROM chat_usage WHERE day = ?').bind(utcDay(now)).first();
    return { on: (row?.n || 0) < max };
  } catch {
    return { on: false };
  }
}

/** Counts one chat request against today's allowance; false once it is used up. */
async function spend(db, now, limit) {
  const max = limitOf(limit);
  if (max === 0) return false;
  const row = await db.prepare('INSERT INTO chat_usage (day, n) VALUES (?, 1) ON CONFLICT(day) DO UPDATE SET n = n + 1 RETURNING n').bind(utcDay(now)).first();
  return (row?.n || 0) <= max;
}

let index;
const kb = () => (index ||= buildIndex(buildKnowledge()));

const reply = (status, json) => ({ status, json });
const clip = (v, n) => String(v ?? '').replace(/\s+/g, ' ').trim().slice(0, n);
const fill = (t, vars) => t.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? '');

/* ------------------------------------------------------------ tables */

const DDL = [
  `CREATE TABLE IF NOT EXISTS chat_sessions (id TEXT PRIMARY KEY, ref TEXT NOT NULL, created_at TEXT NOT NULL, updated_at TEXT NOT NULL,
    page TEXT, referrer TEXT, utm TEXT, country TEXT, city TEXT, name TEXT, phone TEXT, email TEXT, location TEXT, interests TEXT,
    lead_step TEXT, lead_id TEXT, lead_asked INTEGER, messages INTEGER NOT NULL DEFAULT 0, unanswered INTEGER NOT NULL DEFAULT 0,
    status TEXT NOT NULL DEFAULT 'New', admin_notes TEXT)`,
  'CREATE INDEX IF NOT EXISTS chat_sessions_updated ON chat_sessions (updated_at DESC)',
  `CREATE TABLE IF NOT EXISTS chat_messages (id INTEGER PRIMARY KEY AUTOINCREMENT, session_id TEXT NOT NULL, at TEXT NOT NULL,
    role TEXT NOT NULL, kind TEXT NOT NULL, text TEXT NOT NULL, norm TEXT, entry_id TEXT, topic TEXT, score REAL, answered INTEGER)`,
  'CREATE INDEX IF NOT EXISTS chat_messages_session ON chat_messages (session_id, id)',
  // Partial: only visitor questions carry `norm`, so bot replies cost no index write.
  'CREATE INDEX IF NOT EXISTS chat_messages_norm ON chat_messages (norm) WHERE norm IS NOT NULL',
  'CREATE TABLE IF NOT EXISTS chat_usage (day TEXT PRIMARY KEY, n INTEGER NOT NULL)',
];
const ready = new WeakSet();
/** Creates the chat tables the first time a database is used, so deploys need no manual step. */
export async function ensureChatTables(db) {
  if (ready.has(db)) return;
  for (const sql of DDL) await db.prepare(sql).run();
  ready.add(db);
}

/* ------------------------------------------------------------ details */

const VALIDATE = {
  name: (v) => (/^[\p{L}][\p{L} .'-]{1,79}$/u.test(v) ? v : null),
  phone: (v) => { const d = v.replace(/[^\d+]/g, ''); const n = d.replace(/\D/g, ''); return n.length >= 7 && n.length <= 15 ? d : null; },
  email: (v) => (/^[^\s@]{1,64}@[^\s@]{1,190}\.[a-z]{2,}$/i.test(v) ? v.toLowerCase() : null),
  location: (v) => (v.length >= 2 && v.length <= 100 ? v : null),
};
const RETRY = {
  name: 'Just your name is fine, for example “Priya” or “Arjun Kumar”.',
  phone: 'That number doesn’t look right. Could you send it with digits only, plus the country code if you’re outside India?',
  email: 'That email doesn’t look right. Could you check it? Something like name@company.com.',
  location: 'Which city and country are you in?',
};
const YES = /^(yes|yeah|yep|sure|ok|okay|go ahead|please do|why not|of course|definitely|y)\b/i;
const NO = /^(no|nope|not now|later|no thanks|nah|skip|cancel|stop|n)\b/i;
const EMAIL_IN = /[^\s@]{1,64}@[^\s@]{1,190}\.[a-z]{2,}/i;
const PHONE_IN = /(?:\+?\d[\d\s-]{6,16}\d)/;

/* ------------------------------------------------------------ storage */

async function getSession(db, sid) {
  return db.prepare('SELECT * FROM chat_sessions WHERE id = ?').bind(sid).first();
}

async function log(db, sid, at, m) {
  await db.prepare('INSERT INTO chat_messages (session_id, at, role, kind, text, norm, entry_id, topic, score, answered) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)')
    .bind(sid, at, m.role, m.kind, m.text, m.norm ?? null, m.entry ?? null, m.topic ?? null, m.score ?? null, m.answered ?? null).run();
}

async function update(db, sid, fields) {
  const keys = Object.keys(fields);
  if (!keys.length) return;
  await db.prepare(`UPDATE chat_sessions SET ${keys.map((k) => `${k} = ?`).join(', ')} WHERE id = ?`).bind(...keys.map((k) => fields[k]), sid).run();
}

const parseJson = (v, d) => { try { return JSON.parse(v || '') || d; } catch { return d; } };
const topInterests = (s, n = 3) => Object.entries(parseJson(s.interests, {})).sort((a, b) => b[1] - a[1]).slice(0, n).map(([k]) => k);

/** Turns a finished conversation into a row in `leads`, the team's one inbox. */
async function createLead(db, s, now, notify) {
  const id = makeLeadId(now);
  const { results: asked } = await db.prepare("SELECT text FROM chat_messages WHERE session_id = ? AND role = 'visitor' AND kind = 'question' ORDER BY id DESC LIMIT 8").bind(s.id).all();
  const interests = topInterests(s, 5);
  const utm = parseJson(s.utm, {});
  const details = [
    `Location: ${s.location}`,
    interests.length ? `Interested in: ${interests.join(', ')}` : '',
    asked.length ? `Asked the chatbot:\n${asked.reverse().map((r) => `- ${r.text}`).join('\n')}` : '',
  ].filter(Boolean).join('\n');
  const notes = [`Form: Chatbot`, `Chat: ${s.ref}`, `Location: ${s.location}`, s.country ? `Country (approx): ${[s.city, s.country].filter(Boolean).join(', ')}` : ''].filter(Boolean).join(' · ');
  await db.prepare(`INSERT INTO leads (id, submission_key, created_at, name, phone, email, requirement, details, source, landing_page, referrer,
      utm_source, utm_medium, utm_campaign, utm_content, utm_term, notes) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`)
    .bind(id, `chat-${s.id}`, istStamp(now), s.name, s.phone, s.email, interests[0] || 'Chatbot enquiry', details, 'Chatbot',
      utm.landingPage || s.page || '', s.referrer || '', utm.utmSource || '', utm.utmMedium || '', utm.utmCampaign || '', utm.utmContent || '', utm.utmTerm || '', notes)
    .run();
  if (notify) await notify({ id, session: s, interests, asked: asked.map((r) => r.text), details }).catch((e) => console.error('[chat] notify', e));
  return id;
}

/* ------------------------------------------------------------ handler */

/**
 * @param {{ rawBody: string, origin?: string, db: object, geo?: { country?: string, city?: string },
 *           now?: Date, allowedHosts?: string[], notify?: Function }} input
 */
export async function handleChat(input) {
  try {
    return await converse(input);
  } catch (err) {
    // Most often D1's daily free allowance running out. The widget hides itself on this.
    console.error('[chat]', err?.message || err);
    return reply(503, { ok: false, code: 'unavailable' });
  }
}

async function converse({ rawBody, origin, db, geo = {}, now = new Date(), allowedHosts = [], notify, limit }) {
  if (!isAllowedOrigin(origin, allowedHosts)) return reply(403, { ok: false, code: 'origin' });
  if (typeof rawBody !== 'string' || rawBody.length > MAX_BODY) return reply(413, { ok: false, code: 'too_large' });
  let body;
  try { body = JSON.parse(rawBody); } catch { return reply(400, { ok: false, code: 'bad_json' }); }
  const sid = String(body?.sid || '');
  if (!SID.test(sid)) return reply(400, { ok: false, code: 'bad_sid' });
  if (!db) return reply(503, { ok: false, code: 'no_db' });
  await ensureChatTables(db);
  if (!(await spend(db, now, limit))) return reply(503, { ok: false, code: 'quota' });

  const at = istStamp(now);
  let s = await getSession(db, sid);
  if (!s) {
    const a = body.attribution && typeof body.attribution === 'object' ? body.attribution : {};
    const utm = {};
    ['landingPage', 'utmSource', 'utmMedium', 'utmCampaign', 'utmContent', 'utmTerm'].forEach((k) => { if (a[k]) utm[k] = clip(a[k], 200); });
    await db.prepare('INSERT INTO chat_sessions (id, ref, created_at, updated_at, page, referrer, utm, country, city, interests) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)')
      .bind(sid, makeId('CH', now), at, at, clip(body.page, 300), clip(a.referrer, 300), JSON.stringify(utm), clip(geo.country, 60), clip(geo.city, 80), '{}').run();
    s = await getSession(db, sid);
  }

  const type = body.type;
  if (type === 'open') {
    const back = s.messages > 0;
    const first = s.name ? s.name.split(' ')[0] : '';
    const greeting = back ? `Welcome back${first ? `, ${first}` : ''}! 👋 Pick up where we left off, or ask me something new.` : greetingFor(body.page || s.page, now);
    return reply(200, { ok: true, ref: s.ref, bubbles: [greeting], reply: greeting, chips: back ? chatbot.starters.slice(0, 3) : chatbot.goals, links: [], expect: s.lead_step && STEPS.includes(s.lead_step) ? s.lead_step : null, hasLead: Boolean(s.lead_id) });
  }

  if (s.messages >= MAX_MESSAGES) {
    return reply(200, { ok: true, reply: 'We have covered a lot! For anything more, message the crew on WhatsApp at +91 91501 72615 and a person will pick it up.', links: [{ to: '/contact', label: 'Contact the crew' }], chips: [] });
  }

  const say = async (text, kind = 'answer', extra = {}) => { await log(db, sid, at, { role: 'bot', kind, text, ...extra }); return text; };
  const startDetails = async () => {
    await update(db, sid, { lead_step: 'name', updated_at: at });
    return reply(200, { ok: true, reply: await say(chatbot.leadSteps.name, 'prompt'), expect: 'name', chips: [], links: [] });
  };

  if (type === 'lead-yes') {
    await log(db, sid, at, { role: 'visitor', kind: 'detail', text: 'Yes, contact me' });
    if (s.lead_id) return reply(200, { ok: true, reply: await say('You’re already on the list, and the crew will be in touch soon.', 'prompt'), chips: [], links: [] });
    return startDetails();
  }
  if (type === 'lead-no') {
    await log(db, sid, at, { role: 'visitor', kind: 'detail', text: 'Not now' });
    await update(db, sid, { lead_step: null, updated_at: at });
    return reply(200, { ok: true, reply: await say('No problem. Ask me anything else whenever you like.', 'prompt'), chips: [], links: [] });
  }
  if (type !== 'message') return reply(400, { ok: false, code: 'bad_type' });

  const text = clip(body.text, MAX_TEXT);
  if (!text) return reply(400, { ok: false, code: 'empty' });

  /* Collecting details: the message is the answer to the last question. */
  if (s.lead_step && STEPS.includes(s.lead_step)) {
    const step = s.lead_step;
    await log(db, sid, at, { role: 'visitor', kind: 'detail', text });
    await update(db, sid, { messages: s.messages + 1, updated_at: at });
    if (NO.test(text) && text.split(' ').length <= 3) {
      await update(db, sid, { lead_step: null });
      return reply(200, { ok: true, reply: await say('No problem, I’ve stopped there. Ask me anything else.', 'prompt'), chips: [], links: [] });
    }
    const value = VALIDATE[step](text);
    if (!value) return reply(200, { ok: true, reply: await say(RETRY[step], 'prompt'), expect: step, chips: [], links: [] });
    const next = STEPS[STEPS.indexOf(step) + 1] || null;
    await update(db, sid, { [step]: value, lead_step: next });
    s = { ...s, [step]: value, lead_step: next };
    if (next) {
      return reply(200, { ok: true, reply: await say(fill(chatbot.leadSteps[next], { name: s.name.split(' ')[0] }), 'prompt'), expect: next, chips: [], links: [] });
    }
    let leadId = s.lead_id;
    if (!leadId) {
      leadId = await createLead(db, s, now, notify);
      await update(db, sid, { lead_id: leadId, status: 'Lead' });
    }
    return reply(200, { ok: true, reply: await say(fill(chatbot.leadDone, { id: leadId, name: s.name.split(' ')[0] }), 'prompt'), leadId, celebrate: true, chips: chatbot.starters.slice(0, 3), links: [WHATSAPP] });
  }

  /* A yes or no to "want the crew to reach out?" typed rather than tapped. */
  if (s.lead_step === 'ask') {
    if (YES.test(text) && text.split(' ').length <= 4) {
      await log(db, sid, at, { role: 'visitor', kind: 'detail', text });
      return startDetails();
    }
    await update(db, sid, { lead_step: null });
    if (NO.test(text) && text.split(' ').length <= 4) {
      await log(db, sid, at, { role: 'visitor', kind: 'detail', text });
      return reply(200, { ok: true, reply: await say('No problem. Ask me anything else whenever you like.', 'prompt'), chips: [], links: [] });
    }
  }

  /* Details offered without being asked are kept, never ignored. */
  const found = {};
  const em = text.match(EMAIL_IN);
  if (em && !s.email) found.email = em[0].toLowerCase();
  const ph = text.replace(EMAIL_IN, '').match(PHONE_IN);
  if (ph && !s.phone && ph[0].replace(/\D/g, '').length >= 7) found.phone = ph[0].replace(/[^\d+]/g, '');

  const count = s.messages + 1;
  const words = text.split(/\s+/).length;
  let answer;
  let kind = 'answer';
  let links = [];
  let chips = [];
  let hit = null;
  let answered = 1;
  let ask = false;
  let visitorKind = 'question';

  const firstName = s.name ? s.name.split(' ')[0] : '';
  const talk = smallTalk(text, firstName, count);
  const other = talk ? null : notUs(text);
  if (other) {
    // Asked as if we were a shipping, courier or crewing company: a clear no, logged so the team can see how often.
    hit = { entry: { id: other.id, topic: other.topic }, score: 0 };
    answer = other.reply;
    chips = other.chips;
    if (other.link) links = [{ to: other.link[0], label: other.link[1] }];
    if (other.lead && !s.lead_id && (!s.lead_asked || count - s.lead_asked >= 4)) ask = true;
  } else if (talk) {
    visitorKind = talk.human ? 'question' : 'chat';
    answer = talk.reply;
    chips = talk.goals ? chatbot.goals : talk.chips;
    if (talk.human) { links = [WHATSAPP]; answered = 0; kind = 'fallback'; if (!s.lead_id) ask = true; }
  } else if (Object.keys(found).length && words <= 6) {
    visitorKind = 'detail';
    answer = 'Thanks, I’ve saved that.';
    if (!s.lead_id) ask = true;
  } else {
    const result = search(kb(), text);
    if (confident(result)) {
      hit = result.hits[0];
      answer = [leadIn(text, hit.entry, count), hit.entry.a].filter(Boolean).join(' ');
      if (hit.entry.link) links = [{ to: hit.entry.link[0], label: hit.entry.link[1] }];
      const seen = new Set([hit.entry.q]);
      chips = hit.entry.next || result.hits.slice(1).filter((h) => h.coverage >= 0.5 && !seen.has(h.entry.q) && seen.add(h.entry.q)).slice(0, 3).map((h) => h.entry.q);
      if (!s.lead_id && (STRONG.has(hit.entry.id) || (hit.entry.lead && count >= 3 && (!s.lead_asked || count - s.lead_asked >= 4)))) ask = true;
    } else {
      kind = 'fallback';
      answered = 0;
      answer = chatbot.fallback;
      links = [WHATSAPP];
      chips = result.hits.filter((h) => h.coverage >= 0.5).slice(0, 3).map((h) => h.entry.q);
      if (!s.lead_id) ask = true;
    }
  }

  await log(db, sid, at, { role: 'visitor', kind: visitorKind, text, norm: visitorKind === 'question' ? normalise(text) : null, entry: hit?.entry.id, topic: hit?.entry.topic, score: hit ? Math.round(hit.score * 100) / 100 : null, answered });
  await say(answer, kind, { entry: hit?.entry.id, topic: hit?.entry.topic });

  const interests = parseJson(s.interests, {});
  if (hit?.entry.topic) interests[hit.entry.topic] = (interests[hit.entry.topic] || 0) + 1;
  const fields = { messages: count, unanswered: s.unanswered + (answered ? 0 : 1), interests: JSON.stringify(interests), updated_at: at, ...found };

  let followUp = null;
  if (ask) {
    // The fallback already ends with the offer; everything else gets it as its own bubble.
    if (kind !== 'fallback') followUp = await say(chatbot.leadAsk, 'prompt');
    fields.lead_step = 'ask';
    fields.lead_asked = count;
  }
  await update(db, sid, fields);
  return reply(200, { ok: true, reply: answer, bubbles: inBubbles(answer), followUp, links, chips, ask, expect: null });
}

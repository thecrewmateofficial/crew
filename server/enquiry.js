/**
 * Enquiry handling, independent of where it runs.
 *
 * The Cloudflare Pages Function (functions/api/enquiry.js) calls this with a
 * sink that writes to the D1 database; the older Netlify Function calls it
 * with a Google Sheet sink. The Vite dev server (vite.config.js) calls
 * the very same code with a sink that writes to a local file, so validation
 * and the request/response contract are identical in both places.
 *
 * A "sink" is `{ save({ mode, key, row }) -> Promise<{ ok, leadId, duplicate? }> }`.
 */
import { validateQuick, validateDetails, clean, cleanText } from '../src/lib/lead.js';

const MAX_BODY = 12_000;
const KEY = /^[A-Za-z0-9-]{16,64}$/;
const ID_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

/** PREFIX-YYYYMMDD-XXXX, dated in India time. Web Crypto, so it runs in Node and Workers alike. */
export function makeId(prefix = 'CM', now = new Date()) {
  const ist = new Date(now.getTime() + 5.5 * 3600 * 1000);
  const ymd = ist.toISOString().slice(0, 10).replace(/-/g, '');
  const bytes = new Uint8Array(4);
  globalThis.crypto.getRandomValues(bytes);
  let tail = '';
  for (const b of bytes) tail += ID_ALPHABET[b % ID_ALPHABET.length];
  return `${prefix}-${ymd}-${tail}`;
}

/** CM-YYYYMMDD-XXXX: a website enquiry. */
export const makeLeadId = (now = new Date()) => makeId('CM', now);

/** "2026-11-13 14:05:09" in India time, which is what the team reads. */
export function istStamp(now = new Date()) {
  const ist = new Date(now.getTime() + 5.5 * 3600 * 1000);
  return ist.toISOString().slice(0, 19).replace('T', ' ');
}

/**
 * Forms are only accepted from the site itself. `extraHosts` comes from the
 * ALLOWED_HOSTS setting, so a new domain can be added without a code change.
 */
export function isAllowedOrigin(origin, extraHosts = []) {
  if (!origin) return false;
  let host;
  try { host = new URL(origin).hostname; } catch { return false; }
  return (
    host === 'crewmate.in' || host === 'www.crewmate.in' ||
    extraHosts.includes(host) ||
    host.endsWith('.pages.dev') || host.endsWith('.netlify.app') ||
    host === 'localhost' || host === '127.0.0.1'
  );
}

const reply = (status, json) => ({ status, json });

/**
 * @param {{ rawBody: string, origin?: string, sink: object, now?: Date, allowedHosts?: string[] }} input
 * @returns {Promise<{ status: number, json: object }>}
 */
export async function handleEnquiry({ rawBody, origin, sink, now = new Date(), allowedHosts = [] }) {
  if (!isAllowedOrigin(origin, allowedHosts)) return reply(403, { ok: false, code: 'origin' });
  if (typeof rawBody !== 'string' || rawBody.length > MAX_BODY) return reply(413, { ok: false, code: 'too_large' });

  let body;
  try { body = JSON.parse(rawBody); } catch { return reply(400, { ok: false, code: 'bad_json' }); }
  if (!body || typeof body !== 'object') return reply(400, { ok: false, code: 'bad_json' });

  const key = clean(body.key, 64);
  if (!KEY.test(key)) return reply(400, { ok: false, code: 'bad_key' });

  const stage = body.stage === 'details' ? 'details' : 'quick';

  if (stage === 'quick') {
    // A form filled faster than a person can type is refused out loud, never
    // dropped silently: a real visitor simply presses the button again.
    if (!(Number(body.elapsedMs) >= 1200)) return reply(422, { ok: false, code: 'too_fast' });

    const { values, errors } = validateQuick(body.fields);
    if (Object.keys(errors).length) return reply(422, { ok: false, code: 'invalid', errors });

    const a = body.attribution || {};
    // A filled honeypot is flagged, not discarded, in case a browser's
    // autofill reached the hidden field for a genuine visitor.
    const suspicious = clean(body.hp, 50) !== '';

    const row = {
      'Lead ID': makeLeadId(now),
      'Date and time': istStamp(now),
      'Full name': values.name,
      Email: values.email,
      Phone: `${values.countryCode} ${values.phone}`,
      Company: values.company,
      'Website URL': '',
      Industry: '',
      'Requirement category': values.requirement,
      'Requirement details': cleanText(body.fields?.details, 1500),
      Budget: '',
      Timeline: '',
      'Landing page': clean(a.landingPage, 300),
      Referrer: clean(a.referrer, 300),
      'UTM source': clean(a.utmSource, 120),
      'UTM medium': clean(a.utmMedium, 120),
      'UTM campaign': clean(a.utmCampaign, 120),
      'UTM content': clean(a.utmContent, 120),
      'UTM term': clean(a.utmTerm, 120),
      Status: 'New',
      'Assigned to': '',
      'Last contacted': '',
      'Next follow-up': '',
      Notes: [
        clean(body.source, 80) ? `Form: ${clean(body.source, 80)}` : '',
        suspicious ? 'Possible spam (hidden field was filled)' : '',
      ].filter(Boolean).join(' · '),
      Engagement: clean(body.engagement, 80),
      'Submission key': key,
    };

    try {
      const saved = await sink.save({ mode: 'create', key, row });
      if (!saved?.ok) throw new Error(saved?.code || 'sink refused');
      return reply(200, { ok: true, leadId: saved.leadId || row['Lead ID'], duplicate: Boolean(saved.duplicate) });
    } catch (err) {
      console.error(`[enquiry] save failed for ${row['Lead ID']}: ${err?.message || err}`);
      return reply(502, { ok: false, code: 'save_failed' });
    }
  }

  const { values, errors } = validateDetails(body.fields);
  if (Object.keys(errors).length) return reply(422, { ok: false, code: 'invalid', errors });

  const row = {
    Email: values.email,
    'Website URL': values.website,
    Industry: values.industry,
    'Requirement details': [
      values.details,
      values.techOwner ? `Technology handled today by: ${values.techOwner}` : '',
    ].filter(Boolean).join('\n'),
    Budget: values.budget,
    Timeline: values.timeline,
    Engagement: clean(body.engagement, 80),
  };

  try {
    const saved = await sink.save({ mode: 'update', key, row });
    if (!saved?.ok) throw new Error(saved?.code || 'sink refused');
    return reply(200, { ok: true, leadId: saved.leadId || null });
  } catch (err) {
    console.error(`[enquiry] details update failed: ${err?.message || err}`);
    return reply(502, { ok: false, code: 'save_failed' });
  }
}

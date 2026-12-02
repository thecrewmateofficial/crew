/* eslint-env node */
/**
 * POST /api/enquiry
 *
 * Validates a website enquiry and saves it to the "Crewmate Website Leads"
 * Google Sheet through a secret-protected Apps Script web app (see
 * docs/seo/google-sheet-setup.md).
 *
 * Both values below live in Netlify's environment variables and never reach
 * the browser:
 *   LEADS_WEBHOOK_URL   the Apps Script web app URL
 *   LEADS_SECRET        the shared secret the script checks on every request
 */
import { handleEnquiry } from '../../server/enquiry.js';

const TIMEOUT_MS = 9000;

const sheetSink = {
  async save(payload) {
    const url = process.env.LEADS_WEBHOOK_URL;
    const secret = process.env.LEADS_SECRET;
    if (!url || !secret) throw new Error('LEADS_WEBHOOK_URL or LEADS_SECRET is not set');

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
    try {
      // Apps Script answers a POST with a redirect to the response body;
      // fetch follows it.
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ secret, ...payload }),
        redirect: 'follow',
        signal: controller.signal,
      });
      const text = await res.text();
      let json;
      try { json = JSON.parse(text); } catch { throw new Error(`sheet returned non-JSON (HTTP ${res.status})`); }
      if (!json.ok) throw new Error(`sheet refused: ${json.code || 'unknown'}`);
      return json;
    } finally {
      clearTimeout(timer);
    }
  },
};

export default async function enquiry(req) {
  if (req.method !== 'POST') {
    return Response.json({ ok: false, code: 'method' }, { status: 405, headers: { Allow: 'POST' } });
  }
  const rawBody = await req.text();
  const { status, json } = await handleEnquiry({
    rawBody,
    origin: req.headers.get('origin') || '',
    sink: sheetSink,
  });
  return Response.json(json, { status, headers: { 'Cache-Control': 'no-store' } });
}

export const config = { path: '/api/enquiry' };

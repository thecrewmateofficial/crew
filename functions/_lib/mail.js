/**
 * Outgoing email through Resend's HTTPS API (the same provider the previous
 * careers backend used). Configure in Cloudflare Pages > Settings > Variables:
 *
 *   RESEND_API_KEY  secret, from resend.com (verify your sending domain there)
 *   MAIL_FROM       e.g. "Crewmate <crew@yourdomain.in>" on that verified domain
 *   MAIL_TO         where new leads and applications are sent, comma separated
 *
 * Email is a notification only: every lead and application is already saved
 * in D1 before this runs, so a mail outage never loses anything.
 */

export const mailReady = (env) => Boolean(env.RESEND_API_KEY && env.MAIL_FROM);

/**
 * The owner's inbox, copied on every lead and every application whatever the
 * variables say, so nothing is lost to a mistyped or missing MAIL_TO. This
 * file only ever runs on the server — functions/ is deployed as Pages
 * Functions and is never bundled into the site — so the address is not
 * published anywhere a visitor or a crawler can read it. It is deliberately
 * kept out of replyAddress() below, which visitors do see.
 */
const OWNER_INBOX = 'webzspotcorp@gmail.com';

const listOf = (v) => String(v || '').split(',').map((s) => s.trim()).filter(Boolean);

/** Same address twice is one address; the first spelling wins. */
const uniq = (list) => {
  const seen = new Set();
  return list.filter((a) => { const k = a.toLowerCase(); if (seen.has(k)) return false; seen.add(k); return true; });
};

/** Where new leads are sent. */
export const teamInbox = (env) => uniq([OWNER_INBOX, ...listOf(env.MAIL_TO)]);

/** Where job applications are sent: CAREERS_TO when it is set, else the lead inbox. */
export const careersInbox = (env) => uniq([OWNER_INBOX, ...listOf(env.CAREERS_TO || env.MAIL_TO)]);

/**
 * @param {object} env
 * @param {{ to: string[]|string, subject: string, html: string, text?: string, replyTo?: string,
 *           attachments?: { filename: string, content: string }[] }} msg  attachment content is base64
 */
export async function sendMail(env, msg) {
  if (!mailReady(env)) {
    console.warn('[mail] RESEND_API_KEY or MAIL_FROM not set; skipped:', msg.subject);
    return { ok: false, skipped: true };
  }
  const to = Array.isArray(msg.to) ? msg.to : [msg.to];
  if (!to.filter(Boolean).length) return { ok: false, skipped: true };

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: env.MAIL_FROM,
      to,
      subject: msg.subject,
      html: msg.html,
      text: msg.text,
      reply_to: msg.replyTo || undefined,
      attachments: msg.attachments?.length ? msg.attachments : undefined,
    }),
  });
  if (!res.ok) {
    console.error('[mail] send failed', res.status, (await res.text()).slice(0, 300));
    return { ok: false, status: res.status };
  }
  return { ok: true };
}

const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/**
 * Where replies to visitor emails go: REPLY_TO, else the first configured
 * MAIL_TO address. The owner's inbox above is never used here, because this
 * address is printed in the header of every mail a visitor receives.
 */
export const replyAddress = (env) => listOf(env.REPLY_TO)[0] || listOf(env.MAIL_TO)[0] || undefined;

/**
 * The branded email a visitor gets after an enquiry or a job application.
 * `rows` is a short summary of what they sent, as [label, value] pairs.
 */
export function visitorMailHtml({ heading, intro, rows = [], next = [], sign = 'The Crewmate crew' }) {
  const table = rows
    .filter(([, v]) => v !== undefined && v !== null && String(v).trim() !== '')
    .map(([k, v]) => `<tr><td style="padding:8px 16px 8px 0;color:#6b675f;font-size:13px;white-space:nowrap;vertical-align:top">${esc(k)}</td><td style="padding:8px 0;color:#12110e;font-size:14px">${esc(v).replace(/\n/g, '<br>')}</td></tr>`)
    .join('');
  const steps = next
    .map((t, i) => `<tr><td style="padding:6px 12px 6px 0;vertical-align:top"><span style="display:inline-block;width:22px;height:22px;border-radius:50%;background:#12110e;color:#fff;font:600 11px/22px -apple-system,Segoe UI,Roboto,sans-serif;text-align:center">${i + 1}</span></td><td style="padding:6px 0;color:#2b2924;font-size:14px;line-height:1.5">${esc(t)}</td></tr>`)
    .join('');
  return `<!doctype html><html><body style="margin:0;background:#f4f1ea;padding:32px 12px;font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif">
<table role="presentation" width="100%" style="max-width:560px;margin:0 auto;background:#ffffff;border-radius:14px;overflow:hidden;border:1px solid #e7e2d8">
<tr><td style="padding:28px 32px 0"><span style="font:700 20px/1 Georgia,'Times New Roman',serif;letter-spacing:-.02em;color:#12110e">Crewmate</span></td></tr>
<tr><td style="padding:22px 32px 6px"><h1 style="margin:0;font:600 24px/1.25 Georgia,'Times New Roman',serif;color:#12110e">${esc(heading)}</h1></td></tr>
<tr><td style="padding:8px 32px 4px;color:#4a4740;font-size:15px;line-height:1.6">${esc(intro)}</td></tr>
${table ? `<tr><td style="padding:16px 32px 4px"><table role="presentation" style="border-collapse:collapse;width:100%;border-top:1px solid #eee9df">${table}</table></td></tr>` : ''}
${steps ? `<tr><td style="padding:18px 32px 4px"><p style="margin:0 0 8px;font:600 12px/1 -apple-system,Segoe UI,Roboto,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#8a857a">What happens next</p><table role="presentation" style="border-collapse:collapse">${steps}</table></td></tr>` : ''}
<tr><td style="padding:22px 32px 28px;color:#4a4740;font-size:14px;line-height:1.6">Questions? Just reply to this email.<br><br>${esc(sign)}<br><span style="color:#8a857a">Technology · Marketing · AI automation · crewmate.in</span></td></tr>
</table></body></html>`;
}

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

export const teamInbox = (env) =>
  String(env.MAIL_TO || '').split(',').map((s) => s.trim()).filter(Boolean);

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

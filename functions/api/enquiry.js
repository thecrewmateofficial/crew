/**
 * POST /api/enquiry  (Cloudflare Pages Function)
 *
 * Validates a website enquiry with the shared rules in server/enquiry.js,
 * saves it to D1 (binding DB) and emails the team (see ../_lib/mail.js).
 */
import { handleEnquiry } from '../../server/enquiry.js';
import { json, allowedHosts, rowsHtml } from '../_lib/util.js';
import { sendMail, teamInbox, replyAddress, visitorMailHtml } from '../_lib/mail.js';

/* Sheet-style row keys (shared with the other sinks) -> D1 columns. */
const COLUMNS = {
  'Full name': 'name', Phone: 'phone', Company: 'company', 'Requirement category': 'requirement',
  Email: 'email', 'Website URL': 'website', Industry: 'industry', Budget: 'budget', Timeline: 'timeline',
  'Requirement details': 'details', 'Landing page': 'landing_page', Referrer: 'referrer',
  'UTM source': 'utm_source', 'UTM medium': 'utm_medium', 'UTM campaign': 'utm_campaign',
  'UTM content': 'utm_content', 'UTM term': 'utm_term', Notes: 'notes',
};

function d1Sink(env, ctx) {
  return {
    async save({ mode, key, row }) {
      if (!env.DB) throw new Error('D1 binding DB is not configured');

      if (mode === 'create') {
        const existing = await env.DB.prepare('SELECT id FROM leads WHERE submission_key = ?').bind(key).first();
        if (existing) return { ok: true, leadId: existing.id, duplicate: true };

        const cols = ['id', 'submission_key', 'created_at', 'source'];
        const vals = [row['Lead ID'], key, row['Date and time'], (row.Notes || '').match(/Form: ([^·]+)/)?.[1]?.trim() || ''];
        for (const [k, col] of Object.entries(COLUMNS)) {
          if (row[k] !== undefined) { cols.push(col); vals.push(String(row[k] ?? '')); }
        }
        await env.DB.prepare(`INSERT INTO leads (${cols.join(', ')}) VALUES (${cols.map(() => '?').join(', ')})`).bind(...vals).run();

        ctx.waitUntil(sendMail(env, {
          to: teamInbox(env),
          subject: `New lead ${row['Lead ID']}: ${row.Company} (${row['Requirement category']})`,
          html: `<h2 style="font:600 18px sans-serif">New website enquiry</h2>${rowsHtml([
            ['Lead ID', row['Lead ID']], ['Received', `${row['Date and time']} IST`], ['Name', row['Full name']],
            ['Business', row.Company], ['Email', row.Email], ['Phone', row.Phone], ['Looking for', row['Requirement category']],
            ['About it', row['Requirement details']],
            ['Form', vals[3]], ['Landing page', row['Landing page']], ['Referrer', row.Referrer],
            ['Campaign', [row['UTM source'], row['UTM medium'], row['UTM campaign']].filter(Boolean).join(' / ')], ['Notes', row.Notes],
          ])}`,
          replyTo: row.Email || undefined,
        }).catch((e) => console.error('[enquiry] mail', e)));
        if (row.Email && !String(row.Notes || '').includes('Possible spam')) {
          const first = String(row['Full name'] || '').split(' ')[0];
          ctx.waitUntil(sendMail(env, {
            to: row.Email,
            subject: `We have your request, ${first} (${row['Lead ID']})`,
            replyTo: replyAddress(env),
            html: visitorMailHtml({
              heading: `Thanks, ${first}. Your request is with our crew.`,
              intro: `We have received your enquiry for ${row.Company}. Here is a copy for your records. Your request number is ${row['Lead ID']}.`,
              rows: [['Request', row['Lead ID']], ['Looking for', row['Requirement category']], ['Business', row.Company], ['Phone', row.Phone], ['About it', row['Requirement details']]],
              next: [
                'A crew lead reads your request and looks at your business online.',
                'We call you within one working day to understand what you need.',
                'You get a written plan: what to build, what to run, the timeline and the cost.',
              ],
            }),
          }).catch((e) => console.error('[enquiry] confirmation mail', e)));
        }
        return { ok: true, leadId: row['Lead ID'] };
      }

      // mode === 'update': the optional second step adds detail to the same lead.
      const sets = [];
      const vals = [];
      for (const [k, col] of Object.entries(COLUMNS)) {
        if (row[k] !== undefined && row[k] !== '') { sets.push(`${col} = ?`); vals.push(String(row[k])); }
      }
      if (!sets.length) return { ok: true };
      const res = await env.DB.prepare(`UPDATE leads SET ${sets.join(', ')} WHERE submission_key = ? RETURNING id`).bind(...vals, key).first();
      return res ? { ok: true, leadId: res.id } : { ok: false, code: 'not_found' };
    },
  };
}

export async function onRequestPost(context) {
  const { request, env } = context;
  const { status, json: body } = await handleEnquiry({
    rawBody: await request.text(),
    origin: request.headers.get('origin') || '',
    sink: d1Sink(env, context),
    allowedHosts: allowedHosts(env),
  });
  return json(body, status);
}

export const onRequest = () => json({ ok: false, code: 'method' }, 405, { Allow: 'POST' });

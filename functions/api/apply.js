/**
 * POST /api/apply  (Cloudflare Pages Function, multipart/form-data)
 *
 * A job application from /careers/<role>. The CV goes to R2 (binding
 * RESUMES), the application to D1 (binding DB), then the hiring inbox gets
 * an email with the CV attached and the applicant gets a confirmation.
 */
import { validateApplication, checkResume, RESUME_TYPES, RESUME_MAX_BYTES } from '../../server/careers.js';
import { makeId, istStamp, isAllowedOrigin } from '../../server/enquiry.js';
import { jobs as builtInJobs } from '../../src/data/careers.js';
import { json, allowedHosts, rowsHtml, escapeHtml, toBase64 } from '../_lib/util.js';
import { sendMail, teamInbox, replyAddress, visitorMailHtml } from '../_lib/mail.js';
import { putCv } from '../_lib/cvstore.js';

async function openRoles(env) {
  try {
    const { results } = await env.DB.prepare('SELECT title FROM jobs WHERE is_open = 1').all();
    if (results.length) return results.map((r) => r.title);
  } catch { /* table empty or not created yet: fall back to the built-in list */ }
  return builtInJobs.map((j) => j.title);
}

export async function onRequestPost(context) {
  const { request, env } = context;
  if (!isAllowedOrigin(request.headers.get('origin') || '', allowedHosts(env))) return json({ ok: false, code: 'origin' }, 403);
  if (Number(request.headers.get('content-length') || 0) > RESUME_MAX_BYTES + 200_000) return json({ ok: false, code: 'too_large' }, 413);
  if (!env.DB) return json({ ok: false, code: 'not_configured' }, 503);

  let form;
  try { form = await request.formData(); } catch { return json({ ok: false, code: 'bad_form' }, 400); }

  // Honeypot: real people never see this field.
  if (String(form.get('hp_notes') || '').trim()) return json({ ok: true, applicationId: 'AP-RECEIVED' });

  const fields = Object.fromEntries([...form.entries()].filter(([, v]) => typeof v === 'string'));
  const { values, errors } = validateApplication(fields, await openRoles(env));
  const resume = form.get('resume');
  const resumeError = checkResume(resume);
  if (resumeError) errors.resume = resumeError;
  if (Object.keys(errors).length) return json({ ok: false, code: 'invalid', errors }, 422);

  const now = new Date();
  const id = makeId('AP', now);
  const ext = RESUME_TYPES[resume.type];
  const safeName = `${values.name.replace(/[^A-Za-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'cv'}-${id}.${ext}`;
  const key = `resumes/${id}/${safeName}`;
  const bytes = await resume.arrayBuffer();

  try {
    await putCv(env, key, bytes, resume.type, { applicationId: id, role: values.role });
    await env.DB.prepare(`INSERT INTO applications
      (id, created_at, role, name, email, phone, city, degree, year_passed, experience, notice, current_salary, expected_salary, portfolio, note, resume_key, resume_name, resume_type, resume_size)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`)
      .bind(id, istStamp(now), values.role, values.name, values.email, values.phone, values.city, values.degree, values.yearPassed,
        values.experience, values.notice, values.currentSalary, values.expectedSalary, values.portfolio, values.note,
        key, safeName, resume.type, resume.size)
      .run();
  } catch (err) {
    console.error('[apply] save failed', err);
    return json({ ok: false, code: 'save_failed' }, 502);
  }

  context.waitUntil(Promise.all([
    sendMail(env, {
      to: String(env.CAREERS_TO || '').split(',').map((s) => s.trim()).filter(Boolean).length
        ? String(env.CAREERS_TO).split(',').map((s) => s.trim()) : teamInbox(env),
      replyTo: values.email,
      subject: `Application ${id}: ${values.role}, ${values.name}`,
      html: `<h2 style="font:600 18px sans-serif">New application: ${escapeHtml(values.role)}</h2>${rowsHtml([
        ['Application', id], ['Name', values.name], ['Email', values.email], ['Phone', values.phone], ['City', values.city],
        ['Qualification', `${values.degree} (${values.yearPassed})`], ['Experience', values.experience], ['Notice period', values.notice],
        ['Current salary', values.currentSalary], ['Expected salary', values.expectedSalary], ['Portfolio', values.portfolio], ['Note', values.note],
      ])}<p style="font:13px sans-serif;color:#6b675f">CV attached. Also stored as ${escapeHtml(key)}; download it from the admin dashboard.</p>`,
      attachments: [{ filename: safeName, content: toBase64(bytes) }],
    }),
    sendMail(env, {
      to: values.email,
      replyTo: replyAddress(env),
      subject: `We have your application for ${values.role} (${id})`,
      html: visitorMailHtml({
        heading: `Thanks for applying, ${values.name.split(' ')[0]}.`,
        intro: `Your application for the ${values.role} role at Crewmate has reached our hiring team. Your reference is ${id}.`,
        rows: [['Reference', id], ['Role', values.role], ['Name', values.name], ['Phone', values.phone], ['CV', safeName]],
        next: [
          'Our hiring team reads every application and CV.',
          'If your profile fits the role, we call or email you to set up a conversation.',
          'Shortlisted people get a short task or interview before an offer.',
        ],
        sign: 'The Crewmate hiring team',
      }),
    }),
  ]).catch((e) => console.error('[apply] mail', e)));

  return json({ ok: true, applicationId: id });
}

export const onRequest = () => json({ ok: false, code: 'method' }, 405, { Allow: 'POST' });

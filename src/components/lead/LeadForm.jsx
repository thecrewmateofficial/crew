import { useEffect, useMemo, useRef, useState } from 'react';
import { FaWhatsapp } from 'react-icons/fa6';
import emailjs from 'emailjs-com';
import { REQUIREMENTS, COUNTRY_CODES, validateQuick, cleanText } from '../../lib/lead';
import { getAttribution, getEngagement } from '../../lib/attribution';
import { contact } from '../../data/site';

const ENDPOINT = '/api/enquiry';
const TIMEOUT_MS = 12000;
const WA_NUMBER = '919150182615';

const newKey = () =>
  (globalThis.crypto?.randomUUID?.() ?? `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}-${Math.random().toString(36).slice(2)}`);

/**
 * `keepalive` lets the request finish even when the visitor has already left
 * for WhatsApp (on phones the app takes over the screen straight away).
 */
async function post(payload) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal,
      keepalive: true,
    });
    let json = null;
    try { json = await res.json(); } catch { /* not JSON: treated as a failure below */ }
    return { status: res.status, json };
  } catch {
    return { status: 0, json: null };
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Last resort when the lead register cannot be reached: email the enquiry to
 * the team through the EmailJS template the old contact form used. Skipped on
 * the local dev server so testing never sends real email.
 */
async function emailFallback(values, brief, source) {
  if (import.meta.env.DEV) return;
  try {
    await emailjs.send('service_hn5ucxf', 'template_pu4pcpa', {
      firstName: values.name,
      lastName: '',
      phone: `${values.countryCode} ${values.phone}`,
      email: '',
      address: values.company,
      requirements: `[NOT SAVED TO SHEET, add manually] ${values.requirement}${brief ? ` · ${brief}` : ''} · via ${source}`,
    }, 'jYMFrRKVxl4NTIwRe');
  } catch { /* nothing more we can do; the WhatsApp chat is still open */ }
}

/**
 * Saves the enquiry to the lead register without making the visitor wait.
 * The WhatsApp chat carries the conversation; this row is what makes sure a
 * visitor who opens WhatsApp but never presses send is still followed up.
 */
async function saveLead({ key, values, brief, hp, elapsedMs, source }) {
  const { status, json } = await post({
    stage: 'quick', key, fields: values, hp, elapsedMs,
    attribution: getAttribution(), engagement: getEngagement(), source,
  });
  if (status === 200 && json?.ok) {
    try { window.localStorage.setItem('wz_lead_sent', String(Date.now())); } catch { /* storage blocked */ }
    if (brief) await post({ stage: 'details', key, fields: { details: brief }, engagement: getEngagement() });
    return;
  }
  // A 422 means the server judged the submission invalid or automated; the
  // browser already checked the fields, so there is nothing to retry.
  if (status === 422) return;
  await emailFallback(values, brief, source);
}

/** The first message in the chat, already written for the visitor. */
function whatsappHref(values, brief) {
  const lines = [
    'Hi Crewmate, I would like to start a project.',
    '',
    `Name: ${values.name}`,
    `Business: ${values.company}`,
    `Looking for: ${values.requirement}`,
    `Phone: ${values.countryCode} ${values.phone}`,
  ];
  if (brief) lines.push('', `About the project: ${brief}`);
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
}

function Field({ label, error, optional, children }) {
  return (
    <label className={`xf${error ? ' has-error' : ''}`}>
      <span className="xf__label">{label}{optional && <em>Optional</em>}</span>
      {children}
      {error && <span className="xf__error" role="alert">{error}</span>}
    </label>
  );
}

/**
 * The enquiry form. One step: the visitor fills four fields (and an optional
 * line about the project), presses the button, and lands in a WhatsApp chat
 * with all of it already typed. The lead is saved in the background.
 */
export default function LeadForm({ preset, source = 'Contact page', onClose, autoFocus = false, dark = false }) {
  const [errors, setErrors] = useState({});
  const [opened, setOpened] = useState('');
  const [quick, setQuick] = useState({
    requirement: REQUIREMENTS.includes(preset?.requirement) ? preset.requirement : '',
    name: '', company: '', countryCode: '+91', phone: '',
  });
  const [brief, setBrief] = useState('');
  const [hp, setHp] = useState('');

  const key = useMemo(newKey, []);
  const openedAt = useRef(Date.now());
  const firstRef = useRef(null);
  const origin = preset?.source || source;

  useEffect(() => { if (autoFocus) firstRef.current?.focus(); }, [autoFocus]);

  const setQ = (name) => (e) => { setQuick((v) => ({ ...v, [name]: e.target.value })); setErrors((x) => ({ ...x, [name]: undefined })); };

  const submit = (event) => {
    event.preventDefault();
    const checked = validateQuick(quick);
    if (Object.keys(checked.errors).length) { setErrors(checked.errors); return; }
    const note = cleanText(brief, 600);
    const href = whatsappHref(checked.values, note);

    // Opened inside the click itself, so no browser treats it as a popup.
    const win = window.open(href, '_blank');
    if (win) { try { win.opener = null; } catch { /* cross-origin already */ } }

    saveLead({
      key, values: checked.values, brief: note, hp,
      elapsedMs: Date.now() - openedAt.current, source: origin,
    });

    if (!win) { window.location.href = href; return; }
    if (onClose) { onClose(); return; }
    setOpened(href);
  };

  return (
    <form className={`xform${dark ? ' xform--dark' : ''}`} onSubmit={submit} noValidate>
      <Field label="What are we building?" error={errors.requirement}>
        <select ref={firstRef} name="requirement" value={quick.requirement} onChange={setQ('requirement')} required>
          <option value="" disabled>Choose one</option>
          {REQUIREMENTS.map((x) => <option key={x}>{x}</option>)}
        </select>
      </Field>

      <div className="xform__row">
        <Field label="Your name" error={errors.name}>
          <input type="text" name="name" autoComplete="name" placeholder="Full name" value={quick.name} onChange={setQ('name')} required />
        </Field>
        <Field label="Business name" error={errors.company}>
          <input type="text" name="organization" autoComplete="organization" placeholder="Company name" value={quick.company} onChange={setQ('company')} required />
        </Field>
      </div>

      <Field label="WhatsApp number" error={errors.phone || errors.countryCode}>
        <span className="xf__phone">
          <select name="countryCode" autoComplete="tel-country-code" aria-label="Country code" value={quick.countryCode} onChange={setQ('countryCode')}>
            {COUNTRY_CODES.map((c) => <option key={c}>{c}</option>)}
          </select>
          <input type="tel" name="phone" autoComplete="tel-national" inputMode="numeric" placeholder="98765 43210" value={quick.phone} onChange={setQ('phone')} required />
        </span>
      </Field>

      <Field label="Tell us a little about it" optional>
        <textarea name="details" rows="2" placeholder="What should it do for your business?" value={brief} onChange={(e) => setBrief(e.target.value)} />
      </Field>

      {/* Hidden from people; a filled value flags the lead for review. */}
      <div className="xf__hp" aria-hidden="true">
        <label>Leave this empty<input type="text" name="hp_notes" tabIndex={-1} autoComplete="off" value={hp} onChange={(e) => setHp(e.target.value)} /></label>
      </div>

      <button className="xform__submit" type="submit" data-cursor="hover">
        <FaWhatsapp aria-hidden="true" /> Continue on WhatsApp
      </button>
      <p className="xform__fine">
        Your message opens in WhatsApp, already written. Prefer a call? <a href={contact.phoneHref}>{contact.phone}</a>
      </p>

      {opened && (
        <p className="xform__opened" role="status">
          WhatsApp opened in a new tab. Not there? <a href={opened} target="_blank" rel="noopener noreferrer">Open the chat</a>
        </p>
      )}
    </form>
  );
}

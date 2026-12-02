import { useEffect, useMemo, useRef, useState } from 'react';
import { PiArrowRightBold, PiCheckCircleFill, PiLockSimpleFill } from 'react-icons/pi';
import { REQUIREMENTS, COUNTRY_CODES, validateQuick, cleanText } from '../../lib/lead';
import { getAttribution, getEngagement } from '../../lib/attribution';
import { contact } from '../../data/site';

const ENDPOINT = '/api/enquiry';
const TIMEOUT_MS = 15000;

const newKey = () =>
  (globalThis.crypto?.randomUUID?.() ?? `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}-${Math.random().toString(36).slice(2)}`);

async function post(payload) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal,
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

/** Remembered so the timed popup never asks someone who already enquired. */
export const LEAD_SENT_KEY = 'cm_lead_sent';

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
 * The enquiry form. The visitor fills it in, presses the button and stays on
 * the page: the lead is saved, the team is emailed, and the visitor gets a
 * confirmation email with their request number.
 */
export default function LeadForm({ preset, source = 'Contact page', autoFocus = false, dark = false, cta = 'Get my free growth plan' }) {
  const [errors, setErrors] = useState({});
  const [state, setState] = useState({ phase: 'idle', leadId: '', code: '' });
  const [quick, setQuick] = useState({
    requirement: REQUIREMENTS.includes(preset?.requirement) ? preset.requirement : '',
    name: '', company: '', email: '', countryCode: '+91', phone: '',
  });
  const [brief, setBrief] = useState('');
  const [hp, setHp] = useState('');

  const key = useMemo(newKey, []);
  const openedAt = useRef(Date.now());
  const firstRef = useRef(null);
  const origin = preset?.source || source;

  useEffect(() => { if (autoFocus) firstRef.current?.focus(); }, [autoFocus]);

  const setQ = (name) => (e) => { setQuick((v) => ({ ...v, [name]: e.target.value })); setErrors((x) => ({ ...x, [name]: undefined })); };

  const submit = async (event) => {
    event.preventDefault();
    if (state.phase === 'sending') return;
    const checked = validateQuick({ ...quick, details: brief });
    if (Object.keys(checked.errors).length) { setErrors(checked.errors); return; }
    setState({ phase: 'sending', leadId: '', code: '' });

    const { status, json } = await post({
      stage: 'quick', key, fields: { ...checked.values, details: cleanText(brief, 1500) }, hp,
      elapsedMs: Date.now() - openedAt.current,
      attribution: getAttribution(), engagement: getEngagement(), source: origin,
    });

    if (status === 200 && json?.ok) {
      try { window.localStorage.setItem(LEAD_SENT_KEY, String(Date.now())); } catch { /* storage blocked */ }
      setState({ phase: 'done', leadId: json.leadId || '', code: '' });
      return;
    }
    if (status === 422 && json?.errors) setErrors(json.errors);
    setState({ phase: 'error', leadId: '', code: json?.code || 'network' });
  };

  if (state.phase === 'done') {
    const first = quick.name.trim().split(/\s+/)[0];
    return (
      <div className={`xdone${dark ? ' xdone--dark' : ''}`} role="status">
        <span className="xdone__icon" aria-hidden="true"><PiCheckCircleFill /></span>
        <h3>You’re in, {first}.</h3>
        <p>
          Your request {state.leadId && <b>{state.leadId}</b>} has reached our crew. We will call you on{' '}
          <b>{quick.countryCode} {quick.phone}</b> within one working day with the first steps.
        </p>
        <p className="xdone__mail">A confirmation is on its way to <b>{quick.email}</b>.</p>
      </div>
    );
  }

  const sending = state.phase === 'sending';

  return (
    <form className={`xform${dark ? ' xform--dark' : ''}`} onSubmit={submit} noValidate>
      <Field label="What do you need?" error={errors.requirement}>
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

      <div className="xform__row">
        <Field label="Work email" error={errors.email}>
          <input type="email" name="email" autoComplete="email" inputMode="email" placeholder="you@company.com" value={quick.email} onChange={setQ('email')} required />
        </Field>
        <Field label="Phone number" error={errors.phone || errors.countryCode}>
          <span className="xf__phone">
            <select name="countryCode" autoComplete="tel-country-code" aria-label="Country code" value={quick.countryCode} onChange={setQ('countryCode')}>
              {COUNTRY_CODES.map((c) => <option key={c}>{c}</option>)}
            </select>
            <input type="tel" name="phone" autoComplete="tel-national" inputMode="numeric" placeholder="Mobile number" value={quick.phone} onChange={setQ('phone')} required />
          </span>
        </Field>
      </div>

      <Field label="What should it do for your business?" optional>
        <textarea name="details" rows="2" placeholder="A line or two is enough" value={brief} onChange={(e) => setBrief(e.target.value)} />
      </Field>

      {/* Hidden from people; a filled value flags the lead for review. */}
      <div className="xf__hp" aria-hidden="true">
        <label>Leave this empty<input type="text" name="hp_notes" tabIndex={-1} autoComplete="off" value={hp} onChange={(e) => setHp(e.target.value)} /></label>
      </div>

      <button className="xform__submit" type="submit" data-cursor="hover" disabled={sending}>
        <span>{sending ? 'Sending…' : cta}</span>
        {!sending && <PiArrowRightBold aria-hidden="true" />}
      </button>

      {state.phase === 'error' ? (
        <p className="xform__err" role="alert">
          {state.code === 'invalid' ? 'Please check the highlighted fields.' : <>We could not send it just now. Please try again, or call us on <a href={contact.phoneHref}>{contact.phone}</a>.</>}
        </p>
      ) : (
        <p className="xform__fine"><PiLockSimpleFill aria-hidden="true" /> Free, no obligation. Your details stay with our team.</p>
      )}
    </form>
  );
}

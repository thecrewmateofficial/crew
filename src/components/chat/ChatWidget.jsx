import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { PiXBold, PiPaperPlaneRightFill, PiArrowUpRightBold, PiWhatsappLogoFill } from 'react-icons/pi';
import { getAttribution } from '../../lib/attribution';
import { chatbot } from '../../data/chatbot';
import './chat.css';

/**
 * The website chatbot: the Crewmate mark bottom-right that opens a chat.
 *
 * All the thinking happens on the server (server/chat.js), which answers from
 * the site's own content and stores every message for the admin dashboard.
 * This component draws the conversation and sends what the visitor types.
 *
 * It only appears when the chat API says it is on. When Cloudflare's free
 * daily allowance runs out the API errors or is skipped (the site's HTML comes
 * back instead of JSON); either way the bubble stays hidden until the next
 * UTC day, when the allowance resets.
 */
const KEY = 'cm_chat';
const OFF_KEY = 'cm_chat_off';
const ON_KEY = 'cm_chat_on';
const TEASE_AFTER_MS = 20000;
const INPUTS = {
  name: { type: 'text', placeholder: 'Your name', autoComplete: 'name' },
  phone: { type: 'tel', placeholder: 'Phone / WhatsApp, with country code', autoComplete: 'tel' },
  email: { type: 'email', placeholder: 'you@company.com', autoComplete: 'email' },
  location: { type: 'text', placeholder: 'City, country', autoComplete: 'address-level2' },
};
const WHATSAPP = 'https://wa.me/919150172615?text=Hi%20Crewmate%2C%20I%20was%20on%20your%20website.';

const store = (area) => {
  try { return window[area]; } catch { return null; }
};
const load = () => { try { return JSON.parse(store('sessionStorage')?.getItem(KEY)) || null; } catch { return null; } };
const save = (v) => { try { store('sessionStorage')?.setItem(KEY, JSON.stringify(v)); } catch { /* storage blocked */ } };
const today = () => new Date().toISOString().slice(0, 10);
const markOff = () => { try { store('localStorage')?.setItem(OFF_KEY, today()); store('sessionStorage')?.removeItem(ON_KEY); } catch { /* ignore */ } };
const isOffToday = () => { try { return store('localStorage')?.getItem(OFF_KEY) === today(); } catch { return false; } };
const newSid = () => (window.crypto?.randomUUID ? window.crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}-${Math.random().toString(36).slice(2)}`);
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const reduced = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

/** The Crewmate mark, the same paths as the favicon. */
function CrewMark({ className }) {
  return (
    <svg className={className} viewBox="3 2 37 44" aria-hidden="true" focusable="false">
      <path d="M5 27 Q11.02 12 38.54 4 L31.66 15 Q14.46 18 5 27 Z M8.44 17.5 Q14.46 9 26.5 4 L23.49 8.2 Q15.32 11 8.44 17.5 Z M5 29 Q12.74 34 22.2 35.5 L20.05 32.3 Q29.08 35 37.68 36 L32.52 44 Q12.74 43 5 29 Z" fill="currentColor" />
    </svg>
  );
}

const external = (to) => /^https?:\/\//.test(to);
const teaserFor = (path) => chatbot.teasers[path.split('/')[1]] || chatbot.teasers.default;

export default function ChatWidget() {
  const { pathname } = useLocation();
  const saved = useRef(load());
  const [sid] = useState(() => saved.current?.sid || newSid());
  const [ready, setReady] = useState(false); // the API said yes
  const [offline, setOffline] = useState(false);
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState(() => saved.current?.msgs || []);
  const [expect, setExpect] = useState(() => saved.current?.expect || null);
  const [busy, setBusy] = useState(false);
  const [text, setText] = useState('');
  const [tease, setTease] = useState(false);
  const [party, setParty] = useState(false);
  const listRef = useRef(null);
  const inputRef = useRef(null);
  const started = useRef(msgs.length > 0);

  /* Ask once per visit whether the chat is on; stay hidden if not. */
  useEffect(() => {
    if (isOffToday()) return undefined;
    if (store('sessionStorage')?.getItem(ON_KEY) === '1') { setReady(true); return undefined; }
    let live = true;
    (async () => {
      try {
        const res = await fetch('/api/chat', { headers: { Accept: 'application/json' } });
        const data = (res.headers.get('content-type') || '').includes('json') ? await res.json() : null;
        if (!live) return;
        if (res.ok && data?.ok && data.on) {
          store('sessionStorage')?.setItem(ON_KEY, '1');
          setReady(true);
        } else markOff();
      } catch { /* offline: just stay hidden this time */ }
    })();
    return () => { live = false; };
  }, []);

  useEffect(() => { save({ sid, msgs: msgs.slice(-60), expect }); }, [sid, msgs, expect]);
  useEffect(() => { window.__cmChatOpen = open; }, [open]);

  // A small nudge once per visit, never once the chat has been used.
  useEffect(() => {
    if (!ready || started.current) return undefined;
    const t = setTimeout(() => { if (!started.current) setTease(true); }, TEASE_AFTER_MS);
    return () => clearTimeout(t);
  }, [ready]);

  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: reduced() ? 'auto' : 'smooth' });
  }, [msgs, busy, open]);

  const post = useCallback(async (body) => {
    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ sid, page: pathname, ...body }),
    });
    const isJson = (res.headers.get('content-type') || '').includes('json');
    const data = isJson ? await res.json().catch(() => null) : null;
    if (!res.ok || !data?.ok) {
      const e = new Error(data?.code || `HTTP ${res.status}`);
      // Out of free allowance, or the function was skipped: off for today.
      e.off = !isJson || res.status === 429 || res.status === 503 || data?.code === 'quota' || data?.code === 'unavailable';
      throw e;
    }
    return data;
  }, [sid, pathname]);

  /* Show the bot's reply, typed out like a person: a pause, then each bubble. */
  const receive = useCallback(async (data) => {
    const parts = data.bubbles?.length ? data.bubbles : [data.reply];
    const add = parts.map((t, i) => ({ from: 'bot', text: t, links: i === parts.length - 1 ? data.links || [] : [] }));
    const last = add[add.length - 1];
    if (data.followUp) add.push({ from: 'bot', text: data.followUp, ask: true, chips: data.chips || [] });
    else Object.assign(last, { chips: data.chips || [], ask: Boolean(data.ask) });
    setExpect(data.expect || null);
    for (let i = 0; i < add.length; i += 1) {
      const m = add[i];
      if (i > 0) setBusy(true);
      // eslint-disable-next-line no-await-in-loop
      await wait(reduced() ? 150 : Math.min(1400, 380 + m.text.length * 6));
      setMsgs((x) => [...x, m]);
    }
    if (data.celebrate && !reduced()) { setParty(true); setTimeout(() => setParty(false), 1800); }
  }, []);

  const fail = (err) => {
    if (err?.off) {
      markOff();
      setOffline(true);
      setMsgs((x) => [...x, { from: 'bot', text: 'I’m taking a short tea break ☕. The crew is still around though: message us on WhatsApp and a person will reply.', links: [{ to: WHATSAPP, label: 'WhatsApp the crew' }], error: true }]);
      return;
    }
    setMsgs((x) => [...x, { from: 'bot', text: 'Hmm, my message didn’t go through. Mind trying again? Or reach the crew on WhatsApp.', links: [{ to: WHATSAPP, label: 'WhatsApp the crew' }], error: true }]);
  };

  const openChat = async () => {
    setOpen(true);
    setTease(false);
    if (started.current) { setTimeout(() => inputRef.current?.focus(), 80); return; }
    started.current = true;
    setBusy(true);
    try { await receive(await post({ type: 'open', attribution: getAttribution() })); } catch (e) { fail(e); }
    setBusy(false);
    setTimeout(() => inputRef.current?.focus(), 80);
  };

  const send = async (value, type = 'message', shown = value) => {
    if (busy || offline) return;
    setMsgs((x) => [...x.map((m) => ({ ...m, chips: [], ask: false })), ...(shown ? [{ from: 'me', text: shown }] : [])]);
    setText('');
    setBusy(true);
    try { await receive(await post({ type, text: value })); } catch (e) { fail(e); }
    setBusy(false);
    inputRef.current?.focus();
  };

  const submit = (e) => {
    e.preventDefault();
    const v = text.trim();
    if (v) send(v);
  };

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  // Hidden until the API says yes; gone for the day once it says no, after the panel closes.
  if (!ready || (offline && !open)) return null;

  const field = INPUTS[expect] || { type: 'text', placeholder: 'Type your question…', autoComplete: 'off' };
  const last = msgs.length - 1;
  const closeOnPhone = () => { if (window.innerWidth < 640) setOpen(false); };

  return (
    <div className={`cmchat${open ? ' is-open' : ''}`} data-lenis-prevent>
      {open && (
        <section className="cmchat__panel" role="dialog" aria-label="Chat with Crewmate">
          <header className="cmchat__head">
            <span className="cmchat__avatar" aria-hidden="true"><CrewMark /><i className="cmchat__online" /></span>
            <div className="cmchat__who">
              <b>Crewmate crew</b>
              <small>{busy ? <span className="cmchat__status-typing">typing…</span> : 'Online · replies in seconds'}</small>
            </div>
            <a className="cmchat__wa" href={WHATSAPP} target="_blank" rel="noopener noreferrer" aria-label="Message the crew on WhatsApp"><PiWhatsappLogoFill /></a>
            <button type="button" className="cmchat__close" onClick={() => setOpen(false)} aria-label="Close chat"><PiXBold /></button>
          </header>

          <div className="cmchat__list" ref={listRef} aria-live="polite">
            <p className="cmchat__day">Today · usually replies instantly</p>
            {msgs.map((m, i) => {
              const nextSame = msgs[i + 1]?.from === m.from;
              return (
                <div key={i} className={`cmchat__msg cmchat__msg--${m.from}${m.error ? ' is-error' : ''}${nextSame ? ' is-grouped' : ''}`}>
                  {m.from === 'bot' && <span className={`cmchat__mini${nextSame ? ' is-ghost' : ''}`} aria-hidden="true"><CrewMark /></span>}
                  <div className="cmchat__body">
                    <p>{m.text}</p>
                    {m.links?.length > 0 && (
                      <div className="cmchat__links">
                        {m.links.map((l) => (external(l.to)
                          ? <a key={l.to} href={l.to} target="_blank" rel="noopener noreferrer" className={l.to.includes('wa.me') ? 'is-wa' : ''}>{l.to.includes('wa.me') && <PiWhatsappLogoFill aria-hidden="true" />}{l.label} <PiArrowUpRightBold aria-hidden="true" /></a>
                          : <Link key={l.to} to={l.to} onClick={closeOnPhone}>{l.label} <PiArrowUpRightBold aria-hidden="true" /></Link>))}
                      </div>
                    )}
                    {i === last && m.ask && !busy && (
                      <div className="cmchat__chips">
                        <button type="button" className="is-primary" onClick={() => send('', 'lead-yes', 'Yes, contact me')}>Yes, contact me 👍</button>
                        <button type="button" style={{ '--i': 1 }} onClick={() => send('', 'lead-no', 'Not now')}>Not now</button>
                      </div>
                    )}
                    {i === last && m.chips?.length > 0 && !busy && (
                      <div className="cmchat__chips">
                        {m.chips.map((c, k) => <button type="button" key={c} style={{ '--i': k }} onClick={() => send(c)}>{c}</button>)}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
            {busy && (
              <div className="cmchat__msg cmchat__msg--bot">
                <span className="cmchat__mini" aria-hidden="true"><CrewMark /></span>
                <div className="cmchat__typing" aria-label="The crew is typing"><span /><span /><span /></div>
              </div>
            )}
          </div>

          {party && <div className="cmchat__party" aria-hidden="true">{Array.from({ length: 18 }, (_, i) => <i key={i} style={{ '--k': i }} />)}</div>}

          <form className="cmchat__form" onSubmit={submit}>
            <input
              ref={inputRef}
              type={field.type}
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder={field.placeholder}
              autoComplete={field.autoComplete}
              maxLength={500}
              aria-label={field.placeholder}
              disabled={offline}
            />
            <button type="submit" disabled={!text.trim() || busy || offline} aria-label="Send"><PiPaperPlaneRightFill /></button>
          </form>
          <p className="cmchat__foot">Chats are saved so the crew can follow up · <Link to="/terms?policy=privacy">Privacy</Link></p>
        </section>
      )}

      {tease && !open && (
        <button type="button" className="cmchat__tease" onClick={openChat}>
          <span className="cmchat__tease-av" aria-hidden="true"><CrewMark /></span>
          <span>{teaserFor(pathname)}</span>
          <span role="presentation" className="cmchat__tease-x" onClick={(e) => { e.stopPropagation(); setTease(false); }}>×</span>
        </button>
      )}

      <button
        type="button"
        className={`cmchat__bubble${tease ? ' has-news' : ''}`}
        onClick={() => (open ? setOpen(false) : openChat())}
        aria-label={open ? 'Close chat' : 'Chat with Crewmate'}
        aria-expanded={open}
        data-cursor="hover"
      >
        <span className="cmchat__ring" aria-hidden="true" />
        <span className="cmchat__icon" aria-hidden="true">{open ? <PiXBold /> : <CrewMark />}</span>
        {!open && <span className="cmchat__label">Ask the crew</span>}
        {tease && !open && <span className="cmchat__badge" aria-hidden="true">1</span>}
      </button>
    </div>
  );
}

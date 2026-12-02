import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useLead } from './useLead';
import LeadForm from './LeadForm';
import { lockScroll, unlockScroll } from '../../lib/smooth';

/**
 * The enquiry sheet. Opens only when a visitor presses a button, never on a
 * timer: an unprompted popup is the opposite of the calm, premium first
 * impression the site is built to make.
 */
export default function LeadModal() {
  const { open, preset, closeLead } = useLead();
  const { pathname } = useLocation();
  const lastFocus = useRef(null);

  // A new form (and a new submission key) each time it is opened.
  const [session, setSession] = useState(0);
  useEffect(() => { if (open) setSession((n) => n + 1); }, [open]);

  useEffect(() => { closeLead(); }, [pathname, closeLead]);

  useEffect(() => {
    if (!open) return undefined;
    lastFocus.current = document.activeElement;
    lockScroll();
    const onKey = (e) => { if (e.key === 'Escape') closeLead(); };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      unlockScroll();
      lastFocus.current?.focus?.();
    };
  }, [open, closeLead]);

  if (!open) return null;

  return (
    <div className="xmodal" role="dialog" aria-modal="true" aria-labelledby="xmodal-title" data-lenis-prevent>
      <div className="xmodal__scrim" onClick={closeLead} />
      <div className="xmodal__panel">
        <button type="button" className="xmodal__close" onClick={closeLead} aria-label="Close">
          <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3.5 3.5l9 9M12.5 3.5l-9 9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
        </button>
        <p className="xmodal__eyebrow">Start a project</p>
        <h2 id="xmodal-title">{preset?.title || <>Tell us where your business <em>is going next.</em></>}</h2>
        <p className="xmodal__lede">A few details and WhatsApp opens with your message already written. Our team replies there.</p>
        <LeadForm key={session} preset={preset} source={preset?.source || 'Popup'} onClose={closeLead} autoFocus />
      </div>
    </div>
  );
}

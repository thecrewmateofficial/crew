import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useLead } from './useLead';
import { LEAD_SENT_KEY } from './LeadForm';

const DELAY_MS = 15000;
const SEEN_KEY = 'cm_popup_seen';
const QUIET_DAYS = 3;
/* Pages where the form is already the page, or where a sales popup is out of place. */
const SKIP = [/^\/contact/, /^\/careers/, /^\/admin/, /^\/terms/];

const read = (store, k) => { try { return window[store].getItem(k); } catch { return null; } };
const write = (store, k, v) => { try { window[store].setItem(k, v); } catch { /* storage blocked */ } };

/**
 * Opens the enquiry form once, after a visitor has spent 15 seconds on the
 * site. It stays quiet for three days after it has been shown, never shows to
 * someone who already sent an enquiry, and waits if another form is open.
 */
export default function AutoLeadPopup() {
  const { open, openLead } = useLead();
  const { pathname } = useLocation();

  useEffect(() => {
    if (SKIP.some((r) => r.test(pathname))) return undefined;
    if (read('localStorage', LEAD_SENT_KEY)) return undefined;
    const seen = Number(read('localStorage', SEEN_KEY) || 0);
    if (seen && Date.now() - seen < QUIET_DAYS * 864e5) return undefined;

    // The 15 seconds count across pages in one visit, not from each page load.
    const started = Number(read('sessionStorage', 'cm_visit_start') || 0) || Date.now();
    write('sessionStorage', 'cm_visit_start', String(started));
    const wait = Math.max(1500, DELAY_MS - (Date.now() - started));

    const t = setTimeout(() => {
      if (open || document.visibilityState === 'hidden') return;
      write('localStorage', SEEN_KEY, String(Date.now()));
      openLead({
        auto: true,
        source: 'Timed popup (15 s)',
        eyebrow: 'Free growth plan',
        title: <>Want more customers, <em>with less manual work?</em></>,
        lede: 'Share a few details. Our crew calls you with a clear plan for your website, marketing and automation. Free, no obligation.',
      });
    }, wait);
    return () => clearTimeout(t);
  }, [pathname, open, openLead]);

  return null;
}

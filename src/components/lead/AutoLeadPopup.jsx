import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useLead } from './useLead';
import { LEAD_SENT_KEY } from './LeadForm';

const DELAY_MS = 60000;
const SEEN_KEY = 'cm_popup_seen';
/* Pages where the form is already the page, or where a sales popup is out of place. */
const SKIP = [/^\/contact/, /^\/careers/, /^\/admin/, /^\/terms/];

const read = (store, k) => { try { return window[store].getItem(k); } catch { return null; } };
const write = (store, k, v) => { try { window[store].setItem(k, v); } catch { /* storage blocked */ } };

/**
 * Opens the service enquiry form once per visit, after a visitor has spent
 * 60 seconds on the site. It never shows to someone who already sent an
 * enquiry, waits if another form is open, and waits for the tab to be in view.
 */
export default function AutoLeadPopup() {
  const { open, openLead } = useLead();
  const { pathname } = useLocation();

  useEffect(() => {
    if (SKIP.some((r) => r.test(pathname))) return undefined;
    if (read('localStorage', LEAD_SENT_KEY)) return undefined;
    if (read('sessionStorage', SEEN_KEY)) return undefined;

    // The 60 seconds count across pages in one visit, not from each page load.
    const started = Number(read('sessionStorage', 'cm_visit_start') || 0) || Date.now();
    write('sessionStorage', 'cm_visit_start', String(started));
    const wait = Math.max(1500, DELAY_MS - (Date.now() - started));

    let t;
    const fire = () => {
      if (open) return;
      // Someone already talking to the chatbot does not need a form on top.
      if (window.__cmChatOpen) { t = setTimeout(fire, 30000); return; }
      if (document.visibilityState === 'hidden') {
        document.addEventListener('visibilitychange', fire, { once: true });
        return;
      }
      write('sessionStorage', SEEN_KEY, '1');
      openLead({
        auto: true,
        source: 'Timed popup (60 s)',
        eyebrow: 'Let’s talk',
        title: <>Want more customers, <em>with less manual work?</em></>,
        lede: 'Share a few details. Our crew calls you with a clear plan for your website, marketing and automation.',
      });
    };
    t = setTimeout(fire, wait);
    return () => { clearTimeout(t); document.removeEventListener('visibilitychange', fire); };
  }, [pathname, open, openLead]);

  return null;
}

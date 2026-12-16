import { lazy, Suspense, useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import SiteNav from './SiteNav';
import SiteFooter from './SiteFooter';
import Cursor from './Cursor';
import Preloader from './Preloader';
import { initSmoothScroll, jumpToTop, scrollTo } from '../../lib/smooth';
import OrganizationSchema from '../seo/OrganizationSchema';
import ChapterPill from './ChapterPill';
import { LeadProvider } from '../lead/LeadContext';
import LeadModal from '../lead/LeadModal';
import AutoLeadPopup from '../lead/AutoLeadPopup';
import { trackPageView } from '../../lib/attribution';

/* The chatbot is its own chunk, fetched after the page is up: it is not needed for the first paint. */
const ChatWidget = lazy(() => import('../chat/ChatWidget'));

/** App shell: smooth scroll, cursor, preloader, nav and footer. */
export default function Layout({ children }) {
  const { pathname, hash } = useLocation();
  const [booted, setBooted] = useState(false);

  useEffect(() => { initSmoothScroll(); }, []);

  // Every route starts at the top — Lenis keeps its own scroll position.
  useEffect(() => { jumpToTop(); trackPageView(pathname); }, [pathname]);

  // In-page anchors such as /#ecosystem: wait for the page to lay out, then glide there.
  useEffect(() => {
    if (!hash) return undefined;
    const t = setTimeout(() => scrollTo(hash, { offset: -20 }), 700);
    return () => clearTimeout(t);
  }, [pathname, hash]);

  return (
    <LeadProvider>
      <OrganizationSchema />
      {/* Client-only chrome. Prerendered, the loader put "Loading 000 %" at
          the top of every page's text — the first thing a crawler reads. */}
      {!import.meta.env.SSR && <Preloader onDone={() => setBooted(true)} />}
      <Cursor />
      <div className="progress" aria-hidden="true"><i data-progress-bar /></div>
      <div className="egrain" aria-hidden="true" />

      <SiteNav />

      <main id="top" className={booted ? 'is-booted' : undefined}>
        {children}
      </main>
      <SiteFooter />
      <ChapterPill />
      <LeadModal />
      {!import.meta.env.SSR && <AutoLeadPopup />}
      {!import.meta.env.SSR && booted && <Suspense fallback={null}><ChatWidget /></Suspense>}
    </LeadProvider>
  );
}

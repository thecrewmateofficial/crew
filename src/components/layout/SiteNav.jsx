import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaWhatsapp } from 'react-icons/fa6';
import { navLinks, contact } from '../../data/site';
import { lockScroll, unlockScroll } from '../../lib/smooth';
import BrandMark from './BrandMark';
import { useLead, leadClick } from '../lead/useLead';

const MENU = [{ to: '/', label: 'Home' }, ...navLinks];
/* Shown in the bar on wide screens; everything else lives in the menu. */
const BAR = [
  { to: '/technology', label: 'Technology' },
  { to: '/growth', label: 'Marketing' },
  { to: '/ai-automation', label: 'AI automation' },
  { to: '/work', label: 'Work' },
  { to: '/blog', label: 'Insights' },
];

/**
 * Editorial chrome: the logo sits at the top of the page and scrolls away
 * with it; a round MENU button stays pinned top-right and opens a
 * full-screen index of the site.
 */
export default function SiteNav() {
  const location = useLocation();
  const { openLead } = useLead();
  const [open, setOpen] = useState(false);

  useEffect(() => { setOpen(false); }, [location.pathname]);

  useEffect(() => {
    if (open) lockScroll();
    else unlockScroll();
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  useEffect(() => () => unlockScroll(), []);

  // The bar gains a solid glass background once the page has moved.
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`enav xnav${open ? ' is-open' : ''}${scrolled ? ' is-scrolled' : ''}${location.pathname === '/' ? ' enav--home' : ''}`}>
      <div className="xnav__bar">
      <Link className="enav__brand" to="/" aria-label="Crewmate home" data-cursor="hover">
        <BrandMark />
      </Link>

      <nav className="xnav__links" aria-label="Main">
        {BAR.map((l) => (
          <Link key={l.to} to={l.to} className={location.pathname.startsWith(l.to) ? 'is-current' : undefined} data-cursor="hover">{l.label}</Link>
        ))}
      </nav>

      <Link
        to="/contact"
        className="xnav__cta"
        data-cursor="hover"
        onClick={leadClick(openLead, { source: 'Navbar' })}
      >
        Free growth plan
      </Link>

      <button
        type="button"
        className="enav__btn"
        aria-expanded={open}
        aria-controls="emenu"
        aria-label={open ? 'Close menu' : 'Open menu'}
        onClick={() => setOpen((v) => !v)}
        data-cursor="hover"
      >
        <span className="enav__label" aria-hidden="true">{open ? 'Close' : 'Menu'}</span>
        <span className="enav__circle" aria-hidden="true"><i /><i /></span>
      </button>
      </div>

      <div className="emenu" id="emenu" aria-hidden={!open} data-lenis-prevent>
        <div className="emenu__in">
          <nav className="emenu__nav" aria-label="Site">
            {MENU.map((link, i) => (
              <Link
                key={link.to}
                to={link.to}
                tabIndex={open ? 0 : -1}
                className={location.pathname === link.to ? 'is-current' : undefined}
                style={{ '--i': i }}
                onClick={() => setOpen(false)}
              >
                <span className="emenu__n">( {String(i + 1).padStart(2, '0')} )</span>
                <span className="emenu__t">{link.label}</span>
              </Link>
            ))}
          </nav>

          <aside className="emenu__side">
            <p className="emenu__k">Your Business. Our Crew.</p>
            <p className="emenu__pitch">The technology, growth and automation behind your business, built and run as one connected system.</p>
            <Link
              to="/contact"
              className="ebtn"
              tabIndex={open ? 0 : -1}
              onClick={(e) => { setOpen(false); leadClick(openLead, { source: 'Menu' })(e); }}
            >
              <span>Get my free growth plan</span>
            </Link>
            <p className="emenu__k">Reach us</p>
            <a href={`mailto:${contact.email}`} tabIndex={open ? 0 : -1}>{contact.email}</a>
            <a href={contact.phoneHref} tabIndex={open ? 0 : -1}>{contact.phone}</a>
            <div className="emenu__social">
              <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" tabIndex={open ? 0 : -1}><FaWhatsapp /></a>
            </div>
          </aside>
        </div>
      </div>
    </header>
  );
}

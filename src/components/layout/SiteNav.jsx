import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaWhatsapp } from 'react-icons/fa6';
import { navLinks, contact } from '../../data/site';
import { lockScroll, unlockScroll } from '../../lib/smooth';
import BrandMark from './BrandMark';
import { useLead, leadClick } from '../lead/useLead';

/* The full-screen menu: the main pages big, the rest small. */
const MENU_MAIN = [
  { to: '/technology', label: 'Technology', note: 'Websites, software, CRM and integrations', img: '/shots/emc-fullstack-card.webp' },
  { to: '/growth', label: 'Growth', note: 'Brand, SEO, ads and funnels', img: '/shots/vistatech-card.webp' },
  { to: '/ai-automation', label: 'AI & Automation', note: 'Agents, WhatsApp and workflows', img: '/shots/sarancastle-card.webp' },
  { to: '/work', label: 'Our Work', note: 'A few of our projects', img: '/shots/agneljohn-card.webp' },
  { to: '/products', label: 'Products', note: 'LogicQR and buildfree', img: '/real/logicqr-d.jpg' },
  { to: '/about', label: 'About', note: 'Why Crewmate exists', img: '/shots/insightconsulting-card.webp' },
];
const MENU_MORE = navLinks.filter((l) => !MENU_MAIN.some((m) => m.to === l.to));
/* Shown in the bar on wide screens; everything else lives in the menu. */
const BAR = [
  { to: '/', label: 'Home' },
  { to: '/technology', label: 'Technology' },
  { to: '/growth', label: 'Growth' },
  { to: '/ai-automation', label: 'AI & Automation' },
  { to: '/work', label: 'Our Work' },
  { to: '/about', label: 'About' },
  { to: '/careers', label: 'Careers' },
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
  const [hover, setHover] = useState(0);

  useEffect(() => { setOpen(false); }, [location.pathname]);

  useEffect(() => {
    if (open) lockScroll();
    else unlockScroll();
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  useEffect(() => () => unlockScroll(), []);

  // The bar gains a solid glass background once the page has moved, slides
  // away while scrolling down and comes back as soon as you scroll up.
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    let last = window.scrollY;
    let ticking = false;
    const update = () => {
      ticking = false;
      const y = window.scrollY;
      setScrolled(y > 24);
      if (Math.abs(y - last) < 6) return;
      setHidden(y > last && y > 140);
      last = y;
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => { setHidden(false); }, [location.pathname]);

  // A white pill slides behind the link under the pointer and rests on the
  // current page's link.
  const linksRef = useRef(null);
  const movePill = (target) => {
    const nav = linksRef.current;
    if (!nav) return;
    const el = target || nav.querySelector('a.is-current');
    if (!el) { nav.style.setProperty('--po', 0); return; }
    nav.style.setProperty('--px', `${el.offsetLeft}px`);
    nav.style.setProperty('--pw', `${el.offsetWidth}px`);
    nav.style.setProperty('--po', 1);
  };
  useLayoutEffect(() => { movePill(null); }, [location.pathname]);
  useEffect(() => {
    const onResize = () => movePill(null);
    document.fonts?.ready.then(onResize);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return (
    <header className={`enav xnav${open ? ' is-open' : ''}${scrolled ? ' is-scrolled' : ''}${hidden && !open ? ' is-hidden' : ''}${location.pathname === '/' ? ' enav--home' : ''}`}>
      <div className="xnav__bar">
      <Link className="enav__brand" to="/" aria-label="Crewmate home" data-cursor="hover">
        <BrandMark />
      </Link>

      <nav className="xnav__links" aria-label="Main" ref={linksRef} onMouseLeave={() => movePill(null)}>
        <span className="xnav__pill" aria-hidden="true" />
        {BAR.map((l) => (
          <Link key={l.to} to={l.to} className={(l.to === '/' ? location.pathname === '/' : location.pathname.startsWith(l.to)) ? 'is-current' : undefined} data-cursor="hover" onMouseEnter={(e) => movePill(e.currentTarget)} onFocus={(e) => movePill(e.currentTarget)}>{l.label}</Link>
        ))}
      </nav>

      <Link
        to="/contact"
        className="xnav__cta"
        data-cursor="hover"
        onClick={leadClick(openLead, { source: 'Navbar' })}
      >
        Let’s Talk <i className="xnav__go" aria-hidden="true"><svg viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg></i>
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

      <div className="emenu xmenu" id="emenu" aria-hidden={!open} data-lenis-prevent>
        <div className="xmenu__in">
          <nav className="xmenu__main" aria-label="Site">
            {MENU_MAIN.map((link, i) => (
              <Link
                key={link.to}
                to={link.to}
                tabIndex={open ? 0 : -1}
                className={`xmenu__link${location.pathname.startsWith(link.to) ? ' is-current' : ''}${hover === i ? ' is-hover' : ''}`}
                style={{ '--i': i }}
                onMouseEnter={() => setHover(i)}
                onFocus={() => setHover(i)}
                onClick={() => setOpen(false)}
              >
                <span className="xmenu__t"><span>{link.label}</span></span>
                <span className="xmenu__note">{link.note}</span>
              </Link>
            ))}
          </nav>

          <aside className="xmenu__side">
            <div className="xmenu__preview" aria-hidden="true">
              {MENU_MAIN.map((m, i) => (
                <img key={m.img} src={m.img} alt="" loading="lazy" decoding="async" className={hover === i ? 'is-on' : undefined} />
              ))}
            </div>
            <nav className="xmenu__more" aria-label="More">
              {[{ to: '/', label: 'Home' }, ...MENU_MORE].map((l) => (
                <Link key={l.to} to={l.to} tabIndex={open ? 0 : -1} onClick={() => setOpen(false)} className={location.pathname === l.to ? 'is-current' : undefined}>{l.label}</Link>
              ))}
            </nav>
            <div className="xmenu__contact">
              <Link
                to="/contact"
                className="xmenu__cta"
                tabIndex={open ? 0 : -1}
                onClick={(e) => { setOpen(false); leadClick(openLead, { source: 'Menu' })(e); }}
              >
                Let’s Talk <span aria-hidden="true">→</span>
              </Link>
              {contact.email && <a href={`mailto:${contact.email}`} tabIndex={open ? 0 : -1}>{contact.email}</a>}
              <a href={contact.phoneHref} tabIndex={open ? 0 : -1}>{contact.phone}</a>
              <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" tabIndex={open ? 0 : -1} className="xmenu__wa"><FaWhatsapp aria-hidden="true" /> WhatsApp</a>
            </div>
          </aside>
        </div>
      </div>
    </header>
  );
}

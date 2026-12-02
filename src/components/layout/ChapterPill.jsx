import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaWhatsapp } from 'react-icons/fa6';
import { contact } from '../../data/site';
import { useLead, leadClick } from '../lead/useLead';

const pad = (n) => String(n).padStart(2, '0');

/**
 * The floating pill at the bottom of the screen: which chapter you are in
 * ("03 / 08", from the page's `[data-chapter]` sections), the one call to
 * action, and WhatsApp. It slides up once the opening screen is behind you.
 */
export default function ChapterPill() {
  const { pathname } = useLocation();
  const { openLead } = useLead();
  const [shown, setShown] = useState(false);
  const [idx, setIdx] = useState(0);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    let io;
    const timer = setTimeout(() => {
      const secs = [...document.querySelectorAll('main [data-chapter]')];
      setTotal(secs.length);
      setIdx(0);
      if (!secs.length) return;
      io = new IntersectionObserver((entries) => {
        entries.forEach((e) => { if (e.isIntersecting) setIdx(secs.indexOf(e.target)); });
      }, { rootMargin: '-48% 0px -50% 0px' });
      secs.forEach((s) => io.observe(s));
    }, 250);
    return () => { clearTimeout(timer); io?.disconnect(); };
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > window.innerHeight * 0.55);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  return (
    <div className={`epill${shown ? ' is-shown' : ''}`}>
      <div className="epill__in">
        {total > 1 && (
          <span className="epill__count" aria-label={`Section ${idx + 1} of ${total}`}>
            <span className="epill__idx"><span key={idx}>{pad(idx + 1)}</span></span>
            <i>/</i>
            <span>{pad(total)}</span>
          </span>
        )}
        {pathname !== '/contact' && (
          <Link to="/contact" className="epill__cta" data-cursor="hover" onClick={leadClick(openLead, { source: 'Floating pill' })}>
            Free growth plan
          </Link>
        )}
        <a className="epill__wa" href={contact.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Chat with Crewmate on WhatsApp" data-cursor="hover">
          <FaWhatsapp />
        </a>
      </div>
    </div>
  );
}

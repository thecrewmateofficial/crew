import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLead, leadClick } from './useLead';

/**
 * A small enquiry button that appears once a visitor has scrolled a little
 * and then stays, bottom-right (WhatsApp sits bottom-left). The main nav
 * button is hidden on phones, so this is what keeps the enquiry one tap away
 * there. It is not shown on the contact page, where the form is the page.
 */
export default function LeadDock() {
  const { openLead } = useLead();
  const { pathname } = useLocation();
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY <= 500) return;
      setShown(true);
      window.removeEventListener('scroll', onScroll);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (pathname === '/contact') return null;

  return (
    <Link
      to="/contact"
      className={`v8dock${shown ? ' is-shown' : ''}`}
      onClick={leadClick(openLead, { source: 'Floating button' })}
      data-cursor="hover"
    >
      Discuss your technology <span aria-hidden="true">→</span>
    </Link>
  );
}

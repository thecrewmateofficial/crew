import { useEffect, useState } from 'react';
import { FaWhatsapp } from 'react-icons/fa6';
import { contact } from '../../data/site';

/**
 * Persistent WhatsApp button, bottom-left.
 *
 * Left rather than the usual right: the page's own floating controls, the
 * scroll progress and the "back to top" all live on the right, and a floating
 * button there would sit on top of them.
 *
 * It stays out of the opening frame — landing straight into a floating CTA
 * undercuts the hero — then fades up once you start scrolling and stays put
 * from there. It only steps aside for the mobile menu,
 * which own the screen while they are open.
 */
export default function WhatsAppDock() {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    // A latch, not a toggle: once it is in, it stays in. The listener drops
    // itself so the rest of the page scrolls without this running at all.
    const onScroll = () => {
      if (window.scrollY <= 120) return;
      setShown(true);
      window.removeEventListener('scroll', onScroll);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <a
      className={`wadock${shown ? ' is-shown' : ''}`}
      href={contact.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Crewmate on WhatsApp"
      data-cursor="hover"
      data-magnetic="0.18"
    >
      <span className="wadock__icon" aria-hidden="true">
        <FaWhatsapp />
      </span>
      <span className="wadock__label">Chat with us</span>
      <span className="wadock__ping" aria-hidden="true" />
    </a>
  );
}

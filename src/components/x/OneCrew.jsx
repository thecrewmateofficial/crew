import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import {
  SiNextdotjs, SiShopify, SiRazorpay, SiZoho, SiWordpress,
  SiInstagram, SiMeta, SiGoogleads, SiYoutube, SiGmail, SiWhatsapp,
  SiOpenai, SiGooglesheets, SiGooglecalendar, SiHubspot, SiSlack, SiZapier,
} from 'react-icons/si';
import { Label } from './Blocks';
import { Mark } from '../layout/BrandMark';

gsap.registerPlugin(ScrollTrigger);

/*
 * "One crew": the tools a business runs on, drawn as three orbits around it.
 * Scrolling brings the three orbits, stacked apart like three separate
 * vendors, down into one plane around the business. The logos are the
 * tools the crew works with, not client claims.
 */
const RINGS = [
  {
    key: 'tech', name: 'Technology', c: '#7EB6FF', r: 0.2, t: 50, dir: 1,
    apps: [[SiNextdotjs, '#000', 'Website'], [SiShopify, '#5E8E3E', 'Store'], [SiRazorpay, '#0C2451', 'Payments'], [SiZoho, '#E42527', 'CRM'], [SiWordpress, '#21759B', 'CMS']],
  },
  {
    key: 'growth', name: 'Growth', c: '#FF8FB3', r: 0.335, t: 70, dir: -1,
    apps: [[SiInstagram, '#E1306C', 'Instagram'], [SiMeta, '#0866FF', 'Meta ads'], [SiGoogleads, '#4285F4', 'Google Ads'], [SiYoutube, '#FF0000', 'YouTube'], [SiGmail, '#EA4335', 'Email'], [SiWhatsapp, '#25D366', 'WhatsApp']],
  },
  {
    key: 'ai', name: 'Intelligence', c: '#E3EA3C', r: 0.47, t: 92, dir: 1,
    apps: [[SiOpenai, '#111', 'AI agents'], [SiZapier, '#FF4F00', 'Automations'], [SiGooglesheets, '#0F9D58', 'Sheets'], [SiHubspot, '#FF7A59', 'Pipeline'], [SiGooglecalendar, '#4285F4', 'Bookings'], [SiSlack, '#4A154B', 'Team alerts']],
  },
];

const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

export default function OneCrew() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const set = (p) => {
      el.style.setProperty('--join', smooth(0.08, 0.62, p).toFixed(4));
      el.style.setProperty('--core', smooth(0.5, 0.78, p).toFixed(4));
    };
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { set(1); return undefined; }
    set(0);
    const st = ScrollTrigger.create({ trigger: el, start: 'top top', end: 'bottom bottom', onUpdate: (s) => set(s.progress) });
    // Spin only while the section is on screen.
    const io = new IntersectionObserver(([e]) => el.classList.toggle('is-on', e.isIntersecting), { rootMargin: '100px' });
    io.observe(el);
    return () => { st.kill(); io.disconnect(); };
  }, []);

  return (
    <section ref={ref} className="xorb" data-chapter="One crew" aria-labelledby="xorb-title">
      <div className="xorb__pin">
        <header className="xorb__head ewrap ecenter">
          <Label n="05">One crew</Label>
          <h2 className="etitle etitle--xl" id="xorb-title" data-split>Your entire business. <em>One crew.</em></h2>
          <p className="xorb__cap">
            <span className="xorb__cap-a">From building your digital infrastructure to accelerating your growth, everything works together.</span>
            <span className="xorb__cap-b">With Crewmate they turn around one centre: your business.</span>
          </p>
        </header>

        <div className="xorb__stage" aria-hidden="true">
          <div className="xorb__sys">
            {RINGS.map((ring, k) => (
              <div key={ring.key} className={`xorb__ring xorb__ring--${ring.key}${ring.dir < 0 ? ' xorb__ring--rev' : ''}`} style={{ '--r': ring.r, '--t': `${ring.t}s`, '--c': ring.c, '--k': k - 1 }}>
                <span className="xorb__line" />
                <div className="xorb__spin">
                  {[[null, null, ring.name], ...ring.apps].map(([Icon, color, label], i, all) => (
                    <span key={label} className={`xorb__slot${Icon ? '' : ' xorb__slot--tag'}`} style={{ '--a': `${(360 / all.length) * i + k * 22}deg` }}>
                      <span className="xorb__unspin">
                        <span className="xorb__face">
                          {Icon ? (
                            <span className="xorb__app"><span className="xorb__tile" style={{ color }}><Icon /></span><em>{label}</em></span>
                          ) : (
                            <span className="xorb__tag"><i />{label}</span>
                          )}
                        </span>
                      </span>
                    </span>
                  ))}
                </div>
              </div>
            ))}
            <div className="xorb__core">
              <span className="xorb__face xorb__coreface">
                <span className="xorb__mark"><Mark /></span>
                <b>Your business</b>
              </span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

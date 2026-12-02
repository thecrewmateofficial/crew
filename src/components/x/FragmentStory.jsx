import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { problem, realisation } from '../../data/brand';
import { Label } from './Blocks';
import {
  PiMegaphoneFill, PiCodeFill, PiHandshakeFill, PiClipboardTextFill,
  PiDatabaseFill, PiArrowsClockwiseFill, PiUserFill, PiStorefrontFill,
} from 'react-icons/pi';
import {
  SiMeta, SiGoogleads, SiInstagram, SiWordpress, SiShopify, SiGithub, SiWhatsapp, SiGmail,
  SiMicrosoftexcel, SiGooglesheets, SiGoogleforms, SiGooglecalendar, SiGoogledrive,
} from 'react-icons/si';

gsap.registerPlugin(ScrollTrigger);

/*
 * Chapters 01 and 02 in one pinned scene.
 *
 * Scrolling drives a single progress value p (0 to 1). While p is low the
 * stage shows the problem: six business systems as app cards, each with the
 * real tools it lives in, scattered and marked "Not connected" around the
 * owner, who is left holding them together. Around p = 0.5 the headline
 * changes, the cards glide into a ring around "Your business", lines grow in
 * with data flowing along them, and each card swaps its pain for the outcome.
 * Positions are % of the stage, applied as transforms.
 *
 * Without JS, with reduced motion or on the server, the scene is not pinned:
 * it renders in its connected end state with both chapters' text stacked.
 */

const COUNT = problem.fragments.length;

const LAYOUTS = {
  wide: {
    core: [73, 52],
    scatter: [[56, 15], [91, 20], [57, 47], [91, 61], [58, 85], [84, 90]],
    ring: [20, 33],
  },
  narrow: {
    core: [50, 72],
    scatter: [[24, 50], [76, 49], [22, 66], [78, 66], [26, 90], [74, 91]],
    ring: [30, 19],
  },
};

/*
 * Each system gets its own colour and the real tools it usually lives in,
 * so the cards read as the actual mess: ads in one place, leads in WhatsApp
 * and Gmail, data in spreadsheets.
 */
const KIT = {
  marketing: { icon: PiMegaphoneFill, c: '#E8467C', tools: [[SiMeta, '#0081FB'], [SiGoogleads, '#FBBC04'], [SiInstagram, '#E1306C']] },
  software: { icon: PiCodeFill, c: '#3B82F6', tools: [[SiWordpress, '#21759B'], [SiShopify, '#7AB55C'], [SiGithub, '#181717']] },
  sales: { icon: PiHandshakeFill, c: '#16A34A', tools: [[SiWhatsapp, '#25D366'], [SiGmail, '#EA4335'], [SiMicrosoftexcel, '#217346']] },
  ops: { icon: PiClipboardTextFill, c: '#F59E0B', tools: [[SiGoogleforms, '#7248B9'], [SiGooglecalendar, '#4285F4'], [SiGooglesheets, '#34A853']] },
  data: { icon: PiDatabaseFill, c: '#8B5CF6', tools: [[SiGooglesheets, '#34A853'], [SiMicrosoftexcel, '#217346'], [SiGoogledrive, '#1FA463']] },
  process: { icon: PiArrowsClockwiseFill, c: '#0EA5A4', tools: [[SiWhatsapp, '#25D366'], [SiGmail, '#EA4335'], [SiGooglesheets, '#34A853']] },
};

/** Tilt of each card while it is lying around, unconnected. */
const TILT = [-4, 3, -2, 4, 2, -4];

const lerp = (a, b, t) => a + (b - a) * t;
const clamp01 = (v) => Math.min(1, Math.max(0, v));
const smooth = (a, b, v) => { const t = clamp01((v - a) / (b - a)); return t * t * (3 - 2 * t); };

function ringPoint(layout, i) {
  const a = ((-90 + (i * 360) / COUNT) * Math.PI) / 180;
  return [layout.core[0] + layout.ring[0] * Math.cos(a), layout.core[1] + layout.ring[1] * Math.sin(a)];
}

export default function FragmentStory() {
  const root = useRef(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return undefined;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const stage = el.querySelector('.cm-frag__stage');
    const nodes = [...el.querySelectorAll('[data-fnode]')];
    const wires = [...el.querySelectorAll('[data-fwire]')];
    const packets = [...el.querySelectorAll('[data-fpacket]')];
    const core = el.querySelector('[data-fcore]');
    const texts = [...el.querySelectorAll('[data-fchapter]')];
    let lastP = reduced ? 1 : 0;
    let W = 0;
    let H = 0;
    let layout = LAYOUTS.wide;

    const measure = () => {
      W = stage.clientWidth;
      H = stage.clientHeight;
      layout = window.matchMedia('(max-width: 760px)').matches ? LAYOUTS.narrow : LAYOUTS.wide;
    };

    // Everything is placed with transforms (in px from % of the stage), so a
    // scroll frame never triggers layout.
    const place = (node, x, y, extra = '') => {
      node.style.transform = `translate3d(${(x * W) / 100}px, ${(y * H) / 100}px, 0) translate(-50%, -50%)${extra}`;
    };

    const apply = (p) => {
      lastP = p;
      const e = smooth(0.3, 0.68, p);
      const link = smooth(0.5, 0.8, p);
      const [cx, cy] = layout.core;
      place(core, cx, cy);
      core.style.setProperty('--e', e.toFixed(3));
      nodes.forEach((node, i) => {
        const [sx, sy] = layout.scatter[i];
        const [rx, ry] = ringPoint(layout, i);
        const x = lerp(sx, rx, e);
        const y = lerp(sy, ry, e);
        place(node, x, y, ` rotate(${(TILT[i] * (1 - e)).toFixed(2)}deg) scale(${(0.94 + 0.06 * e).toFixed(3)})`);
        // The line grows from the card into the middle once the cards are in place.
        const wx = lerp(x, cx, link);
        const wy = lerp(y, cy, link);
        [wires[i], packets[i]].forEach((ln) => {
          ln.setAttribute('x1', x); ln.setAttribute('y1', y);
          ln.setAttribute('x2', wx); ln.setAttribute('y2', wy);
        });
      });
      el.style.setProperty('--link', link.toFixed(3));
      el.classList.toggle('is-connected', link > 0.92);
      const chapter = p < 0.5 ? 0 : 1;
      texts.forEach((t, i) => t.classList.toggle('is-on', i === chapter));
    };

    const onResize = () => { measure(); apply(lastP); };
    window.addEventListener('resize', onResize);
    [core, ...nodes].forEach((n) => { n.style.left = '0'; n.style.top = '0'; });
    measure();

    if (reduced) {
      apply(1);
      return () => window.removeEventListener('resize', onResize);
    }

    el.classList.remove('is-static');
    measure();
    apply(0);
    const st = ScrollTrigger.create({
      trigger: el,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.9,
      onRefresh: () => { measure(); apply(lastP); },
      onUpdate: (self) => apply(self.progress),
    });
    return () => { window.removeEventListener('resize', onResize); st.kill(); };
  }, []);

  const start = LAYOUTS.wide;
  return (
    <section className="cm-frag is-static" ref={root} data-chapter="The problem" aria-label="The problem and the realisation">
      <div className="cm-frag__pin">
        <div className="cm-frag__text">
          <div className="cm-frag__t is-on" data-fchapter="0">
            <Label n="01">The problem</Label>
            <h2 className="etitle etitle--xl">{problem.title}</h2>
            <p className="elede">{problem.body}</p>
            <ul className="esr">{problem.fragments.map((f) => <li key={f.key}>{f.label}: {f.note}</li>)}</ul>
          </div>
          <div className="cm-frag__t" data-fchapter="1">
            <Label n="02">The realisation</Label>
            <h2 className="etitle etitle--xl">{realisation.title}</h2>
            <p className="elede">{realisation.body}</p>
          </div>
        </div>

        <div className="cm-frag__stage" aria-hidden="true">
          <svg className="cm-frag__links" viewBox="0 0 100 100" preserveAspectRatio="none">
            {problem.fragments.map((f, i) => {
              const [x, y] = ringPoint(start, i);
              return (
                <g key={f.key}>
                  <line data-fwire x1={x} y1={y} x2={start.core[0]} y2={start.core[1]} className="cm-frag__wire" />
                  <line data-fpacket x1={x} y1={y} x2={start.core[0]} y2={start.core[1]} className="cm-frag__packet" style={{ animationDelay: `${i * -0.37}s`, '--c': KIT[f.key].c }} />
                </g>
              );
            })}
          </svg>
          <div className="cm-frag__core" data-fcore style={{ left: `${start.core[0]}%`, top: `${start.core[1]}%` }}>
            <span className="cm-frag__who cm-frag__who--owner"><span className="cm-frag__avatar"><PiUserFill /></span><b>You</b><small>holding it all together</small></span>
            <span className="cm-frag__who cm-frag__who--biz"><span className="cm-frag__avatar"><PiStorefrontFill /></span><b>Your business</b><small>one connected system</small></span>
          </div>
          {problem.fragments.map((f, i) => {
            const [x, y] = ringPoint(start, i);
            const kit = KIT[f.key];
            return (
              <div className="cm-frag__node" data-fnode key={f.key} style={{ left: `${x}%`, top: `${y}%`, '--k': i, '--c': kit.c }}>
                <span className="cm-frag__card">
                  <span className="cm-frag__top">
                    <span className="cm-frag__ico"><kit.icon /></span>
                    <b className="cm-frag__label">{f.label}</b>
                  </span>
                  <span className="cm-frag__note">
                    <small className="cm-frag__bad">{f.note}</small>
                    <small className="cm-frag__good">{f.fix}</small>
                  </span>
                  <span className="cm-frag__foot">
                    <span className="cm-frag__tools">{kit.tools.map(([T, col], k) => <span key={k} style={{ color: col }}><T /></span>)}</span>
                    <span className="cm-frag__status"><i /><em className="cm-frag__bad">Not connected</em><em className="cm-frag__good">Connected</em></span>
                  </span>
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

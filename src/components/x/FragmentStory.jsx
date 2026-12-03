import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { problem, realisation } from '../../data/brand';
import { Label, Arrow } from './Blocks';
import {
  PiMegaphoneFill, PiCodeFill, PiHandshakeFill, PiClipboardTextFill,
  PiDatabaseFill, PiArrowsClockwiseFill, PiUserFill, PiStorefrontFill, PiPlugsBold, PiPlugsConnectedBold,
} from 'react-icons/pi';
import {
  SiMeta, SiGoogleads, SiInstagram, SiWordpress, SiShopify, SiGithub, SiWhatsapp, SiGmail,
  SiMicrosoftexcel, SiGooglesheets, SiGoogleforms, SiGooglecalendar, SiGoogledrive,
} from 'react-icons/si';

gsap.registerPlugin(ScrollTrigger);

/*
 * Chapters 01 and 02 in one pinned scene.
 *
 * Scrolling drives a single progress value p (0 to 1), applied directly like a scrub. While p is low the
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
    core: [72, 55],
    scatter: [[56, 18], [91, 22], [57, 49], [91, 62], [58, 86], [84, 90]],
    ring: [19, 30],
  },
  narrow: {
    core: [50, 72],
    scatter: [[24, 50], [76, 49], [22, 66], [78, 66], [26, 90], [74, 91]],
    ring: [30, 19],
  },
  /* Phones: the stage is its own box under the text, not the whole screen. */
  stack: {
    core: [50, 50],
    scatter: [[25, 12], [75, 10], [22, 46], [78, 48], [27, 88], [73, 90]],
    ring: [30, 36],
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

/** The three crews that orbit the business once it is connected. */
const CREW = [['CTO', '#7EB6FF'], ['CMO', '#FF8FB3'], ['AI', '#E3EA3C']];

/** Tilt of each card while it is lying around, unconnected. */
const TILT = [-4, 3, -2, 4, 2, -4];

const lerp = (a, b, t) => a + (b - a) * t;
const clamp01 = (v) => Math.min(1, Math.max(0, v));
const smooth = (a, b, v) => { const t = clamp01((v - a) / (b - a)); return t * t * (3 - 2 * t); };

/** A title split into words, so each can darken on its own as you scroll. */
function Words({ text }) {
  return text.split(' ').map((w, i) => <span key={i} className="cm-frag__w">{w}{' '}</span>);
}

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
    const orbits = [...el.querySelectorAll('[data-forbit]')];
    const glow = el.querySelector('[data-fglow]');
    const texts = [...el.querySelectorAll('[data-fchapter]')];
    let lastP = reduced ? 1 : 0;
    let W = 0;
    let H = 0;
    let layout = LAYOUTS.wide;
    // Phones get the two chapters as plain text with the stage below them,
    // so no screen height can make the cards cover the words.
    const phone = window.matchMedia('(max-width: 760px)').matches;

    const measure = () => {
      W = stage.clientWidth;
      H = stage.clientHeight;
      layout = phone ? LAYOUTS.stack : LAYOUTS.wide;
      if (glow) { glow.style.left = `${layout.core[0]}%`; glow.style.top = `${layout.core[1]}%`; }
    };

    // Everything is placed with transforms (in px from % of the stage), so a
    // scroll frame never triggers layout.
    const place = (node, x, y, extra = '') => {
      node.style.transform = `translate3d(${(x * W) / 100}px, ${(y * H) / 100}px, 0) translate(-50%, -50%)${extra}`;
    };

    const words = texts.map((t) => [...t.querySelectorAll('.cm-frag__w')]);
    const bodies = texts.map((t) => [...t.querySelectorAll('[data-fbody]')]);
    // Each chapter: when its words darken, and when the whole block fades.
    const CH = [
      { words: [0, 0.2], fadeIn: [-1, 0], fadeOut: [0.38, 0.47] },
      { words: [0.55, 0.76], fadeIn: [0.5, 0.6], fadeOut: [2, 3] },
    ];

    const apply = (p, stageOnly = phone) => {
      lastP = p;
      const e = smooth(0.26, 0.66, p);
      const link = smooth(0.5, 0.8, p);
      const [cx, cy] = layout.core;
      place(core, cx, cy, ` scale(${(1 + 0.06 * link).toFixed(3)})`);
      // The orbits open out from the centre as the cards connect.
      const grow = 0.55 + 0.45 * link;
      orbits.forEach((o) => {
        const k = Number(o.dataset.forbit);
        o.setAttribute('cx', cx); o.setAttribute('cy', cy);
        o.setAttribute('rx', (layout.ring[0] * k * grow).toFixed(2));
        o.setAttribute('ry', (layout.ring[1] * k * grow).toFixed(2));
      });
      nodes.forEach((node, i) => {
        const [sx, sy] = layout.scatter[i];
        const [rx, ry] = ringPoint(layout, i);
        // While scattered, every card keeps drifting with the scroll, so the
        // scene is never still between the two states.
        const bob = (1 - e) * Math.sin(i * 1.7 + p * 9) * 2.2;
        const x = lerp(sx, rx, e);
        const y = lerp(sy, ry, e) + bob;
        const rot = TILT[i] * (1 - e) + (1 - e) * Math.cos(i + p * 7) * 2;
        place(node, x, y, ` rotate(${rot.toFixed(2)}deg) scale(${(0.94 + 0.06 * e).toFixed(3)})`);
        const wx = lerp(x, cx, link);
        const wy = lerp(y, cy, link);
        [wires[i], packets[i]].forEach((ln) => {
          ln.setAttribute('x1', x.toFixed(2)); ln.setAttribute('y1', y.toFixed(2));
          ln.setAttribute('x2', wx.toFixed(2)); ln.setAttribute('y2', wy.toFixed(2));
        });
      });
      el.style.setProperty('--link', link.toFixed(3));
      el.classList.toggle('is-connected', link > 0.92);
      if (stageOnly) return;
      texts.forEach((t, k) => {
        const c = CH[k];
        const vis = smooth(c.fadeIn[0], c.fadeIn[1], p) * (1 - smooth(c.fadeOut[0], c.fadeOut[1], p));
        const shift = (1 - smooth(c.fadeIn[0], c.fadeIn[1], p)) * 40 - smooth(c.fadeOut[0], c.fadeOut[1], p) * 40;
        t.style.opacity = vis.toFixed(3);
        t.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0)`;
        t.style.pointerEvents = vis > 0.5 ? 'auto' : 'none';
        const ws = words[k];
        const [w0, w1] = c.words;
        ws.forEach((w, j) => {
          const at = w0 + ((w1 - w0) * j) / ws.length;
          w.style.opacity = (0.16 + 0.84 * smooth(at, at + 0.05, p)).toFixed(3);
        });
        bodies[k].forEach((b) => { b.style.opacity = smooth(w1 - 0.04, w1 + 0.04, p).toFixed(3); });
      });
    };

    const onResize = () => { measure(); apply(lastP); };
    window.addEventListener('resize', onResize);
    [core, ...nodes].forEach((n) => { n.style.left = '0'; n.style.top = '0'; });
    measure();

    if (reduced || phone) {
      texts.forEach((t) => { t.style.opacity = ''; t.style.transform = ''; });
      words.flat().concat(bodies.flat()).forEach((w) => { w.style.opacity = ''; });
    }
    if (phone && !reduced) {
      // Cards drift in scattered and click into the ring as the stage scrolls through.
      apply(0.15);
      const st = ScrollTrigger.create({
        trigger: stage,
        start: 'top 85%',
        end: 'bottom 75%',
        onRefresh: (self) => { measure(); apply(0.15 + 0.72 * self.progress); },
        onUpdate: (self) => apply(0.15 + 0.72 * self.progress),
      });
      return () => { window.removeEventListener('resize', onResize); st.kill(); };
    }

    if (reduced) {
      apply(1);
      texts.forEach((t) => { t.style.opacity = ''; t.style.transform = ''; });
      words.flat().concat(bodies.flat()).forEach((w) => { w.style.opacity = ''; });
      return () => window.removeEventListener('resize', onResize);
    }

    el.classList.remove('is-static');
    measure();
    apply(0);
    // Tied straight to the (Lenis-smoothed) scroll position, like a scrub.
    const st = ScrollTrigger.create({
      trigger: el,
      start: 'top top',
      end: 'bottom bottom',
      onRefresh: (self) => { measure(); apply(self.progress); },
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
            <Label n="01">{problem.label}</Label>
            <h2 className="etitle etitle--xl"><Words text={problem.title} /></h2>
            <p className="elede" data-fbody>{problem.body}</p>
            <a href="#meet" className="elink cm-frag__cta" data-fbody data-cursor="hover">{problem.cta} <Arrow /></a>
            <ul className="esr">{problem.fragments.map((f) => <li key={f.key}>{f.label}: {f.note}</li>)}</ul>
          </div>
          <div className="cm-frag__t" data-fchapter="1">
            <Label n="02">{realisation.label}</Label>
            <h2 className="etitle etitle--xl"><Words text={realisation.title} /></h2>
            <p className="elede" data-fbody>{realisation.body}</p>
          </div>
        </div>

        <div className="cm-frag__stage" aria-hidden="true">
          <div className="cm-frag__glow" data-fglow style={{ left: `${start.core[0]}%`, top: `${start.core[1]}%` }} />
          <svg className="cm-frag__links" viewBox="0 0 100 100" preserveAspectRatio="none">
            <ellipse data-forbit="1" className="cm-frag__orbit" cx={start.core[0]} cy={start.core[1]} rx={start.ring[0]} ry={start.ring[1]} />
            <ellipse data-forbit="1" className="cm-frag__orbit cm-frag__orbit--dots" cx={start.core[0]} cy={start.core[1]} rx={start.ring[0]} ry={start.ring[1]} />
            <ellipse data-forbit="0.56" className="cm-frag__orbit cm-frag__orbit--in" cx={start.core[0]} cy={start.core[1]} rx={start.ring[0] * 0.56} ry={start.ring[1] * 0.56} />
            <ellipse data-forbit="1.42" className="cm-frag__orbit cm-frag__orbit--out" cx={start.core[0]} cy={start.core[1]} rx={start.ring[0] * 1.42} ry={start.ring[1] * 1.42} />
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
            <span className="cm-frag__crew">
              {CREW.map(([t, c], i) => <span key={t} style={{ '--a': `${i * 120 - 90}deg`, '--c': c }}><b>{t}</b></span>)}
            </span>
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
                    <span className="cm-frag__status"><span className="cm-frag__bad"><PiPlugsBold />Not connected</span><span className="cm-frag__good"><PiPlugsConnectedBold />Connected</span></span>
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

import { useEffect, useRef } from 'react';

/** Real screen recordings of the live client sites (public/real), made with a
 *  headless browser scrolling each site. Older generated loops are the fallback. */
const REAL = {
  d: ['vistatech', 'agneljohn', 'cutscoffeestudio', 'errormakesclever', 'insightconsulting', 'narpaviproperties', 'sarancastle'],
  m: ['vistatech', 'cutscoffeestudio', 'errormakesclever', 'insightconsulting', 'sarancastle', 'townscholar'],
};
const hasReal = (name, kind = 'd') => REAL[kind].includes(name);
const src = (name, kind) => (hasReal(name, kind) ? `/real/${name}-${kind}` : `/loops/${name}-r3`);

/** Resolves once the page has loaded and the main thread is idle, so videos
 *  never compete with the first paint. */
let ready;
const pageIdle = () => {
  if (!ready) {
    ready = new Promise((res) => {
      const go = () => (window.requestIdleCallback ? requestIdleCallback(res, { timeout: 2500 }) : setTimeout(res, 600));
      if (document.readyState === 'complete') go(); else window.addEventListener('load', go, { once: true });
    });
  }
  return ready;
};

/**
 * Silent looping recording. Loads only after the page is idle and only while
 * on screen; pauses off screen. The poster is a real frame, so it never looks blank.
 */
export default function LoopVideo({ name, kind = 'd', eager = false, className = '' }) {
  const ref = useRef(null);
  const base = src(name, kind);
  useEffect(() => {
    const v = ref.current;
    if (!v || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let io;
    let alive = true;
    pageIdle().then(() => {
      if (!alive) return;
      io = new IntersectionObserver(([e]) => {
        if (e.isIntersecting) {
          if (!v.dataset.loaded) {
            v.innerHTML = `<source src="${base}.webm" type="video/webm"><source src="${base}.mp4" type="video/mp4">`;
            v.dataset.loaded = '1';
            v.load();
          }
          v.play().catch(() => {});
        } else v.pause();
      }, { rootMargin: eager ? '200px' : '0px', threshold: 0.15 });
      io.observe(v);
    });
    return () => { alive = false; io?.disconnect(); };
  }, [base, eager]);
  const poster = `${base}.webp`;
  const [w, h] = kind === 'm' ? [360, 780] : [960, 600];
  return <video ref={ref} className={`v3loop ${className}`} poster={poster} muted loop playsInline preload="none" width={w} height={h} />;
}

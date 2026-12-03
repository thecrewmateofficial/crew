import { useEffect, useRef } from 'react';

/** Real screen recordings of the live client sites (public/real), made with a
 *  headless browser scrolling each site. Older generated loops are the fallback. */
const REAL = {
  d: ['vistatech', 'agneljohn', 'cutscoffeestudio', 'errormakesclever', 'insightconsulting', 'narpaviproperties', 'sarancastle', 'logicqr', 'buildfree', 'bfsaas', 'townscholar', 'hrlearnershub'],
  m: ['vistatech', 'cutscoffeestudio', 'errormakesclever', 'insightconsulting', 'sarancastle', 'townscholar', 'logicqr', 'buildfree', 'bfsaas', 'agneljohn', 'narpaviproperties', 'hrlearnershub'],
};
/* Recordings made later have JPEG posters. */
const JPG = { d: ['logicqr', 'buildfree', 'bfsaas', 'townscholar', 'hrlearnershub'], m: ['logicqr', 'buildfree', 'bfsaas', 'agneljohn', 'narpaviproperties', 'hrlearnershub'] };
const hasReal = (name, kind = 'd') => REAL[kind].includes(name);
/* Small 480w / 180w clips (public/drift) used instead on phones when `lite`. */
const DRIFT = ['agneljohn', 'bfsaas', 'errormakesclever', 'vistatech', 'narpaviproperties', 'logicqr', 'insightconsulting', 'cutscoffeestudio', 'townscholar', 'hrlearnershub', 'sarancastle'];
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
export default function LoopVideo({ name, kind = 'd', eager = false, lite = false, className = '' }) {
  const ref = useRef(null);
  const base = src(name, kind);
  const poster = `${base}.${JPG[kind]?.includes(name) ? 'jpg' : 'webp'}`;
  // Posters of videos further down the page load only as they come near.
  useEffect(() => {
    const v = ref.current;
    if (!v || eager) return undefined;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { v.poster = poster; io.disconnect(); } }, { rootMargin: '900px 0px' });
    io.observe(v);
    return () => io.disconnect();
  }, [poster, eager]);
  useEffect(() => {
    const v = ref.current;
    if (!v || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const small = lite && DRIFT.includes(name) && window.matchMedia('(max-width: 760px)').matches;
    let io;
    let alive = true;
    pageIdle().then(() => {
      if (!alive) return;
      io = new IntersectionObserver(([e]) => {
        if (e.isIntersecting) {
          if (!v.dataset.loaded) {
            v.innerHTML = small
              ? `<source src="/drift/${name}-${kind}.mp4" type="video/mp4">`
              : `<source src="${base}.webm" type="video/webm"><source src="${base}.mp4" type="video/mp4">`;
            v.dataset.loaded = '1';
            v.load();
          }
          v.play().catch(() => {});
        } else v.pause();
      }, { rootMargin: eager ? '200px' : '0px', threshold: 0.15 });
      io.observe(v);
    });
    return () => { alive = false; io?.disconnect(); };
  }, [base, eager, lite, name, kind]);
  const [w, h] = kind === 'm' ? [360, 780] : [960, 600];
  return <video ref={ref} className={`v3loop ${className}`} poster={eager ? poster : undefined} muted loop playsInline preload="none" width={w} height={h} />;
}

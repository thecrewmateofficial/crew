import Lenis from 'lenis';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export let lenis = null;

/** Boots Lenis once for the whole app and wires it to ScrollTrigger. */
export function initSmoothScroll() {
  if (lenis) return lenis;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  lenis = new Lenis({
    duration: 1.1,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: !reduced,
    touchMultiplier: 1.6,
    infinite: false,
  });

  lenis.on('scroll', ScrollTrigger.update);

  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  // Dev only: lets QA jump to a section from the console.
  if (import.meta.env.DEV) window.__lenis = lenis;

  return lenis;
}

/** Scrolls to an element or `#id`, routed through Lenis when it is running. */
export function scrollTo(target, { offset = -10, duration = 1.3 } = {}) {
  const el = typeof target === 'string' ? document.querySelector(target) : target;
  if (!el) return;
  if (lenis) lenis.scrollTo(el, { offset, duration });
  else el.scrollIntoView({ behavior: 'smooth' });
}

export function scrollToTop({ duration = 1.5 } = {}) {
  if (lenis) lenis.scrollTo(0, { duration });
  else window.scrollTo({ top: 0, behavior: 'smooth' });
}

/** Jump, no easing — used on route changes. */
export function jumpToTop() {
  if (lenis) lenis.scrollTo(0, { immediate: true });
  window.scrollTo(0, 0);
}

export const lockScroll = () => {
  lenis?.stop();
  document.body.classList.add('is-locked');
};

export const unlockScroll = () => {
  lenis?.start();
  document.body.classList.remove('is-locked');
};

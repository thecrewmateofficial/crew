import gsap from 'gsap';
import { useIsomorphicLayoutEffect } from './useIsomorphicLayoutEffect';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { splitLines, splitWords, initReveals, initScrollWords, paintGradientRuns } from './reveal';
import { initMagnetic } from './cursor';

gsap.registerPlugin(ScrollTrigger);

/**
 * Per-page motion boot. Page-specific setup runs first — some of it injects
 * markup that the shared passes then need to see — followed by type splitting,
 * scroll reveals and the magnetic buttons.
 *
 * On unmount every ScrollTrigger is torn down. Each route owns its own set, so
 * the clean sweep is what stops a pinned section leaking across navigations.
 *
 * @param {() => (void | (() => void))} [extra] page setup; may return a cleanup.
 * @param {any[]} [deps] re-run key, as with useEffect.
 */
export function usePageMotion(extra, deps = []) {
  useIsomorphicLayoutEffect(() => {
    let cleanupExtra;

    const ctx = gsap.context(() => {
      cleanupExtra = extra?.();
      splitLines();
      splitWords();
      paintGradientRuns();
      initReveals();
      initScrollWords();
      initMagnetic();
    });

    // Late-loading images and webfonts both change layout height; fonts also
    // reflow the split characters the gradient offsets are measured from.
    const refresh = () => { paintGradientRuns(); ScrollTrigger.refresh(); };
    document.fonts?.ready?.then(refresh).catch(() => {});
    window.addEventListener('load', refresh);
    window.addEventListener('resize', refresh);
    const timer = setTimeout(refresh, 400);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('load', refresh);
      window.removeEventListener('resize', refresh);
      if (typeof cleanupExtra === 'function') cleanupExtra();
      ScrollTrigger.getAll().forEach((st) => st.kill(true));
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

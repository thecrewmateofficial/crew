import gsap from 'gsap';
import { useIsomorphicLayoutEffect } from './useIsomorphicLayoutEffect';

/**
 * Stagger a container's children in. For lists that arrive after the page's
 * reveal pass has already run — fetched data, tab switches — where the shared
 * `[data-stagger]` trigger would have found an empty container.
 */
export function useStaggerIn(ref, deps = [], { y = 26, stagger = 0.06 } = {}) {
  useIsomorphicLayoutEffect(() => {
    const children = ref.current?.children;
    if (!children?.length) return;
    const anim = gsap.fromTo(
      children,
      { y, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', stagger, overwrite: true }
    );
    return () => anim.kill();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

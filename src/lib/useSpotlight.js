import { useEffect } from 'react';

/**
 * Pointer-tracked spotlight across a grid of cards.
 *
 * One listener on the container writes `--mx` / `--my` on every card as the
 * pointer moves, so each card can light its own border and bloom from the
 * cursor's position relative to *itself* — cards near the pointer glow, the
 * hovered one glows most. Layering is in CSS; this only supplies coordinates.
 *
 * Updates are coalesced into one rAF: pointermove fires far faster than the
 * screen refreshes, and writing custom properties per card per event is enough
 * style invalidation to show up on a mid-range phone.
 *
 * Skipped entirely on coarse pointers — there is no hover to track, and the
 * cards carry their own :focus-within styling for keyboards.
 */
export function useSpotlight(ref, selector = '.scard') {
  useEffect(() => {
    const host = ref.current;
    if (!host || window.matchMedia('(pointer: coarse)').matches) return;

    let frame = 0;
    let last = null;

    const paint = () => {
      frame = 0;
      if (!last) return;
      host.querySelectorAll(selector).forEach((card) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${last.x - r.left}px`);
        card.style.setProperty('--my', `${last.y - r.top}px`);
      });
    };

    const onMove = (e) => {
      last = { x: e.clientX, y: e.clientY };
      if (!frame) frame = requestAnimationFrame(paint);
    };

    host.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      host.removeEventListener('pointermove', onMove);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [ref, selector]);
}

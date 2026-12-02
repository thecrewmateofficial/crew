import { useEffect, useLayoutEffect } from 'react';

/**
 * `useLayoutEffect` in the browser, `useEffect` when prerendering.
 *
 * Layout effects cannot run on the server, and React warns loudly for every
 * component that asks for one — six components here do, so a prerender pass
 * buried its actual output under the same warning repeated dozens of times.
 * Nothing behaves differently: effects of either kind are skipped server-side.
 * This only picks the variant that does not complain about it.
 */
export const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect;

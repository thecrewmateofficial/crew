import { lazy } from 'react';

const pages = [];

/**
 * A route page in its own chunk, so a phone opening one page does not download
 * every other page first.
 *
 * Preloaded pages render synchronously: the lazy factory hands React a thenable
 * that resolves inside `.then`, and React 18's lazy initialiser reads that as
 * already resolved instead of suspending. The prerender awaits every page and
 * the browser awaits the current one before hydrating, so the server HTML and
 * the first client render match with no fallback flash.
 */
export function lazyPage(load, pick = (m) => m.default) {
  let Comp = null;
  let pending = null;
  const preload = () => {
    if (Comp) return Promise.resolve(Comp);
    pending ||= load().then((m) => { Comp = pick(m); return Comp; });
    return pending;
  };
  const Page = lazy(() => (Comp
    ? { then: (ok) => ok({ default: Comp }) }
    : preload().then((C) => ({ default: C }))));
  Page.preload = preload;
  pages.push(Page);
  return Page;
}

/** Every page chunk: used by the prerender, and in the browser once it is idle. */
export const preloadAll = () => Promise.all(pages.map((p) => p.preload()));

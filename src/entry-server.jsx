import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import { HelmetProvider } from 'react-helmet-async';
import AppRoutes from './AppRoutes';
export { preloadAll } from './lib/lazyPage';

/**
 * Render one route to HTML at build time (see scripts/prerender.js).
 *
 * Effects never run here, which is exactly what we want: GSAP writes its
 * opacity and transform values from effects, so nothing in this output is
 * hidden. What comes out is the plain semantic page — headings, copy and
 * links — which is what a crawler should be given.
 */
export function render(url) {
  const helmetContext = {};

  const html = renderToString(
    <HelmetProvider context={helmetContext}>
      <StaticRouter location={url}>
        <AppRoutes />
      </StaticRouter>
    </HelmetProvider>
  );

  return { html, helmet: helmetContext.helmet };
}

/**
 * Turn the built SPA into real HTML documents, one per route.
 *
 * Runs after both Vite builds: the client build produces dist/index.html with
 * the hashed asset tags, and the SSR build produces a render() we can call in
 * Node. For each route we render the tree, splice the markup and the per-page
 * head tags into that template, and write dist/<route>/index.html.
 *
 * The point is that a crawler — and the first paint — gets the page's real
 * headings, copy and links instead of an empty <div id="root">. The browser
 * still boots the full app on top; see main.jsx for why it replaces this
 * markup rather than hydrating it.
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');

/** Keep in step with AppRoutes. dist/sitemap.xml is written from this list. */
import { posts, guides } from '../src/data/blog.js';
import { SITE_URL } from '../src/data/site.js';
import { jobs } from '../src/data/careers.js';
const ROUTES = [
  '/', '/technology', '/growth', '/ai-automation', '/work', '/about', '/contact', '/terms',
  '/careers', '/blog', '/campaigns/pookie-couple',
  ...posts.map((p) => `/work/${p.slug}`),
  ...guides.map((p) => `/blog/${p.slug}`),
  ...jobs.map((j) => `/careers/${j.slug}`),
];

/**
 * Any path that matches no route renders the NotFound page; it is written to
 * dist/404.html, which Netlify serves with a 404 status for unknown URLs. It is
 * deliberately not in the sitemap.
 */
const NOT_FOUND = '/page-not-found';

const template = readFileSync(resolve(root, 'dist/index.html'), 'utf-8');
const { render } = await import(resolve(root, 'dist-ssr/entry-server.js'));

/**
 * Where each route's document goes: "/" is dist/index.html, "/x" is dist/x.html.
 *
 * Flat files rather than x/index.html. Netlify serves dist/service.html at
 * /service with a plain 200, whereas the directory form makes /service a 301 to
 * /service/ — so the URL in the sitemap, and the one the page names as its own
 * canonical, would answer with a redirect instead of the page.
 */
const outFor = (route) =>
  route === '/' ? resolve(root, 'dist/index.html')
  : route === NOT_FOUND ? resolve(root, 'dist/404.html')
  : resolve(root, `dist${route}.html`);

let written = 0;

for (const route of [...ROUTES, NOT_FOUND]) {
  const { html, helmet } = render(route);

  // Helmet owns title/meta/link/script per route; the template already carries
  // the shared ones, so its <title> is replaced and the rest appended.
  const head = [
    helmet?.title?.toString(),
    helmet?.meta?.toString(),
    helmet?.link?.toString(),
    helmet?.script?.toString(),
  ].filter(Boolean).join('\n    ');

  // Drop the template's fallback title only when the route brought its own,
  // otherwise the page would ship with none at all.
  const body = helmet?.title?.toString()?.includes('<title')
    ? template.replace(/<title>.*?<\/title>/s, '')
    : template;

  const page = body
    .replace('</head>', `  ${head}\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root">${html}</div>`);

  if (!page.includes('id="root"><')) {
    throw new Error(`${route}: markup was not injected — did the template's #root markup change?`);
  }

  const out = outFor(route);
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, page);

  written += 1;
  const kb = (Buffer.byteLength(page) / 1024).toFixed(1);
  console.log(`  ${route.padEnd(10)} -> ${out.replace(root + '/', '').padEnd(26)} ${kb} kB`);
}

console.log(`\nPrerendered ${written} routes.`);

// The sitemap comes from the same list, so a new page can never be left out.
const today = new Date().toISOString().slice(0, 10);
const priority = (r) => (r === '/' ? '1.0' : r.split('/').length > 2 ? '0.6' : '0.8');
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${ROUTES.map((r) => `  <url>
    <loc>${SITE_URL}${r === '/' ? '/' : r}</loc>
    <lastmod>${today}</lastmod>
    <priority>${priority(r)}</priority>
  </url>`).join('\n')}
</urlset>
`;
writeFileSync(resolve(root, 'dist/sitemap.xml'), sitemap);
console.log(`Wrote dist/sitemap.xml with ${ROUTES.length} URLs.`);

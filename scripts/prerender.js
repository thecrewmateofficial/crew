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
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');

/** Keep in step with AppRoutes. dist/sitemap.xml is written from this list. */
import { posts, guides } from '../src/data/blog.js';
import { SITE_URL } from '../src/data/site.js';
import { jobs } from '../src/data/careers.js';
import { markets } from '../src/data/markets.js';
import { solutions } from '../src/data/solutions.js';
import { industries } from '../src/data/industries.js';
import { funnels } from '../src/data/funnels.js';
const ROUTES = [
  '/', '/technology', '/growth', '/ai-automation', '/work', '/products', '/about', '/contact', '/terms',
  '/careers', '/blog', '/campaigns/pookie-couple',
  '/locations', '/solutions', '/industries', '/funnels', '/answers',
  ...posts.map((p) => `/work/${p.slug}`),
  ...guides.map((p) => `/blog/${p.slug}`),
  ...jobs.map((j) => `/careers/${j.slug}`),
  ...markets.map((m) => `/locations/${m.slug}`),
  ...solutions.map((s) => `/solutions/${s.slug}`),
  ...industries.map((i) => `/industries/${i.slug}`),
  ...funnels.map((f) => `/funnels/${f.slug}`),
];

/**
 * Any path that matches no route renders the NotFound page; it is written to
 * dist/404.html, which Netlify serves with a 404 status for unknown URLs. It is
 * deliberately not in the sitemap.
 */
const NOT_FOUND = '/page-not-found';

const rawTemplate = readFileSync(resolve(root, 'dist/index.html'), 'utf-8');

/*
 * The main stylesheet loads without blocking the first paint: the brand loader
 * (inline CSS in index.html) paints at once while it downloads, and main.jsx
 * waits for it before hydrating, so nothing is ever shown unstyled.
 */
const cssTag = rawTemplate.match(/<link rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/);
if (!cssTag) throw new Error('Main stylesheet tag not found in dist/index.html');
const template = rawTemplate.replace(cssTag[0],
  `<link rel="preload" as="style" href="${cssTag[1]}" data-css onload="this.onload=null;this.rel='stylesheet';window.__cssOk=1;dispatchEvent(new Event('cm:css'))" />\n` +
  `  <noscript><link rel="stylesheet" href="${cssTag[1]}" /></noscript>`);

/*
 * Each page is its own chunk (src/lib/lazyPage.js). Preloading the chunks the
 * current page needs lets them download alongside the main bundle instead of
 * after it.
 */
const manifest = JSON.parse(readFileSync(resolve(root, 'dist/.vite/manifest.json'), 'utf-8'));
const PAGE_SRC = [
  [/^\/$/, 'src/components/x/Home.jsx'],
  [/^\/(technology|growth|ai-automation)$/, 'src/components/pages/ServicePage.jsx'],
  [/^\/work$/, 'src/components/client/Clients.jsx'],
  [/^\/products$/, 'src/components/pages/Products.jsx'],
  [/^\/(work|blog)\/.+/, 'src/components/blog/Blog.jsx'],
  [/^\/campaigns\/pookie-couple$/, 'src/components/pages/Pookie.jsx'],
  [/^\/careers/, 'src/components/pages/Careers.jsx'],
  [/^\/blog$/, 'src/components/pages/Insights.jsx'],
  [/^\/(locations|solutions|industries|funnels)$/, 'src/components/pages/HubPage.jsx'],
  [/^\/locations\/.+/, 'src/components/pages/MarketPage.jsx'],
  [/^\/(solutions|industries|funnels)\/.+/, 'src/components/pages/OfferPage.jsx'],
  [/^\/answers$/, 'src/components/pages/AnswersPage.jsx'],
  [/^\/about$/, 'src/components/pages/About.jsx'],
  [/^\/contact$/, 'src/components/contact/Contact.jsx'],
  [/^\/terms$/, 'src/components/footAlt/Terms.jsx'],
];
const entryFile = manifest['index.html']?.file;
const chunksFor = (route) => {
  const src = PAGE_SRC.find(([re]) => re.test(route))?.[1];
  if (!src) return [];
  if (!manifest[src]) throw new Error(`${route}: ${src} is not a chunk in the build manifest`);
  const seen = new Set();
  const walk = (key) => {
    const c = manifest[key];
    if (!c || seen.has(c.file) || c.file === entryFile) return;
    seen.add(c.file);
    (c.imports || []).forEach(walk);
  };
  walk(src);
  return [...seen];
};
const { render, preloadAll } = await import(resolve(root, 'dist-ssr/entry-server.js'));
// Pages are split into chunks: load them all so each renders synchronously.
await preloadAll();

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

  const preloads = chunksFor(route).map((file) => `<link rel="modulepreload" crossorigin href="/${file}" />`).join('\n    ');

  const page = body
    .replace('</head>', `  ${[preloads, head].filter(Boolean).join('\n    ')}\n  </head>`)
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

// The manifest was only needed here; it should not be served.
rmSync(resolve(root, 'dist/.vite'), { recursive: true, force: true });

console.log(`\nPrerendered ${written} routes.`);

// The sitemap comes from the same list, so a new page can never be left out.
const today = new Date().toISOString().slice(0, 10);
/*
 * Sitemap priority is a hint about relative importance within this site, not a
 * ranking lever. The hubs and the pages that bring work (locations, solutions,
 * industries) rank above blog posts and job adverts, because that is the order
 * we would want a crawler to spend its budget in.
 */
const priority = (r) => {
  if (r === '/') return '1.0';
  if (/^\/(technology|growth|ai-automation|work|locations|solutions|industries|funnels|answers|contact)$/.test(r)) return '0.9';
  if (/^\/(locations|solutions|industries|funnels)\//.test(r)) return '0.8';
  if (/^\/work\//.test(r)) return '0.7';
  if (r.split('/').length > 2) return '0.5';
  return '0.6';
};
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

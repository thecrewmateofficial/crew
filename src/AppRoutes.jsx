import { Suspense } from 'react';
import { Routes, Route, useLocation, matchRoutes } from 'react-router-dom';
import Layout from './components/layout/Layout';
import NotFound from './components/common/NotFound';
import PageMeta from './components/seo/PageMeta';
import { useEditorial } from './lib/editorial';
import { lazyPage } from './lib/lazyPage';
import { brand } from './data/brand';

/* Each page is its own chunk (see lib/lazyPage.js). */
const Home = lazyPage(() => import('./components/x/Home'));
const ServicePage = lazyPage(() => import('./components/pages/ServicePage'));
const About = lazyPage(() => import('./components/pages/About'));
const Clients = lazyPage(() => import('./components/client/Clients'));
const Contact = lazyPage(() => import('./components/contact/Contact'));
const Terms = lazyPage(() => import('./components/footAlt/Terms'));
const BlogPost = lazyPage(() => import('./components/blog/Blog'), (m) => m.BlogPost);
const Careers = lazyPage(() => import('./components/pages/Careers'), (m) => m.Careers);
const Job = lazyPage(() => import('./components/pages/Careers'), (m) => m.Job);
const Insights = lazyPage(() => import('./components/pages/Insights'));
const Pookie = lazyPage(() => import('./components/pages/Pookie'));
const Products = lazyPage(() => import('./components/pages/Products'));

function HomePage() {
  useEditorial();
  return (
    <>
      <PageMeta
        path="/"
        title="Crewmate – Outsourced Tech, Growth & AI Automation Team"
        description="Crewmate is your outsourced technology, growth and AI team in Chennai, India: outsourced CTO and CMO, SaaS and custom software, websites, performance marketing, AI agents and automation, run as one connected crew."
        keywords="Crewmate, crewmate.in, outsourced tech team, outsourced CTO, outsourced CMO, CTO as a service, SaaS development company, custom software development, web development company Chennai, digital marketing agency Chennai, AI automation company, AI agents, WhatsApp automation, business automation, outsource software development India"
        socialTitle={`Crewmate | ${brand.tagline}`}
      />
      <Home />
    </>
  );
}

const ROUTES = [
  { path: '/', el: <HomePage />, page: Home },
  { path: '/technology', el: <ServicePage id="technology" />, page: ServicePage },
  { path: '/growth', el: <ServicePage id="growth" />, page: ServicePage },
  { path: '/ai-automation', el: <ServicePage id="intelligence" />, page: ServicePage },
  { path: '/work', el: <Clients />, page: Clients },
  { path: '/products', el: <Products />, page: Products },
  { path: '/work/:slug', el: <BlogPost />, page: BlogPost },
  { path: '/campaigns/pookie-couple', el: <Pookie />, page: Pookie },
  { path: '/careers', el: <Careers />, page: Careers },
  { path: '/careers/:slug', el: <Job />, page: Job },
  { path: '/blog', el: <Insights />, page: Insights },
  { path: '/blog/:slug', el: <BlogPost kind="guide" />, page: BlogPost },
  { path: '/about', el: <About />, page: About },
  { path: '/contact', el: <Contact />, page: Contact },
  { path: '/terms', el: <Terms />, page: Terms },
  { path: '*', el: <NotFound /> },
];

/** Load the chunk for the page at this path (before hydrating it). */
export function preloadRoute(pathname) {
  const hit = matchRoutes(ROUTES.map(({ path }) => ({ path })), pathname);
  const route = hit && ROUTES.find((r) => r.path === hit[0].route.path);
  return route?.page ? route.page.preload() : Promise.resolve();
}

/**
 * The routed tree, with no router of its own.
 *
 * The browser wraps this in a BrowserRouter (see App.jsx); the prerender pass
 * wraps the same component in a StaticRouter, one route at a time, so both
 * render from identical markup.
 */
export default function AppRoutes() {
  // Keyed by path: pages that share a component (the three service pages,
  // case studies, roles) remount on navigation, so their reveal animations
  // set up again instead of leaving the new content hidden.
  const { pathname } = useLocation();
  return (
    <Layout>
      <Suspense fallback={<div className="eroute-wait" aria-busy="true" />}>
        <Routes key={pathname}>
          {ROUTES.map(({ path, el }) => <Route key={path} path={path} element={el} />)}
        </Routes>
      </Suspense>
    </Layout>
  );
}

import { Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Home from './components/x/Home';
import ServicePage from './components/pages/ServicePage';
import About from './components/pages/About';
import Clients from './components/client/Clients';
import Contact from './components/contact/Contact';
import Terms from './components/footAlt/Terms';
import NotFound from './components/common/NotFound';
import PageMeta from './components/seo/PageMeta';
import { BlogPost } from './components/blog/Blog';
import { Careers, Job } from './components/pages/Careers';
import Insights from './components/pages/Insights';
import Pookie from './components/pages/Pookie';
import { useEditorial } from './lib/editorial';
import { brand } from './data/brand';

function HomePage() {
  useEditorial();
  return (
    <>
      <PageMeta
        path="/"
        title="Crewmate | Tech team, marketing and AI automation for your business"
        description="Crewmate is your outsourced tech team, CMO and AI automation partner in Chennai and Trichy. Websites, software, marketing funnels, WhatsApp and email campaigns and automation, built and run by one crew."
        keywords="tech team for business, outsourced tech team India, technology partner Chennai, web development company Chennai, digital marketing agency Trichy, outsourced CTO, outsourced CMO, marketing funnel setup, WhatsApp campaign, email campaign, AI automation, Crewmate"
        socialTitle={`Crewmate | ${brand.tagline}`}
      />
      <Home />
    </>
  );
}

/**
 * The routed tree, with no router of its own.
 *
 * The browser wraps this in a BrowserRouter (see App.jsx); the prerender pass
 * wraps the same component in a StaticRouter, one route at a time, so both
 * render from identical markup.
 */
export default function AppRoutes() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/technology" element={<ServicePage id="technology" />} />
        <Route path="/growth" element={<ServicePage id="growth" />} />
        <Route path="/ai-automation" element={<ServicePage id="intelligence" />} />
        <Route path="/work" element={<Clients />} />
        <Route path="/work/:slug" element={<BlogPost />} />
        <Route path="/campaigns/pookie-couple" element={<Pookie />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/careers/:slug" element={<Job />} />
        <Route path="/blog" element={<Insights />} />
        <Route path="/blog/:slug" element={<BlogPost kind="guide" />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Layout>
  );
}

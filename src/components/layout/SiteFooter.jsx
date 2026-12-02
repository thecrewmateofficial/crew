import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FaWhatsapp } from 'react-icons/fa6';
import { contact, policies } from '../../data/site';
import { brand } from '../../data/brand';
import { posts } from '../../data/blog';
import { scrollToTop } from '../../lib/smooth';
import BrandMark from './BrandMark';

const CREWS = [
  { to: '/technology', label: 'Technology' },
  { to: '/growth', label: 'Growth' },
  { to: '/ai-automation', label: 'AI & Automation' },
  { to: '/#ecosystem', label: 'The ecosystem' },
];

const COMPANY = [
  { to: '/about', label: 'About' },
  { to: '/work', label: 'Our Work' },
  { to: '/campaigns/pookie-couple', label: 'Campaigns' },
  { to: '/careers', label: 'Careers' },
  { to: '/blog', label: 'Insights' },
  { to: '/contact', label: 'Contact' },
];

/* Every client's case study, linked by name from every page. */
const CLIENTS = posts.map((p) => ({ to: `/work/${p.slug}`, label: p.clientName }));

export default function SiteFooter() {
  // Build-time year in the prerendered HTML; refreshed after hydration so the
  // server and client markup always match on first render.
  const [year, setYear] = useState(2026);
  useEffect(() => setYear(new Date().getFullYear()), []);

  return (
    <footer className="efoot">
      <div className="ewrap">
        <p className="efoot__big" aria-hidden="true">
          <span>Your business.</span> <em>Our crew.</em>
        </p>

        <div className="efoot__grid">
          <div className="efoot__brand">
            <Link to="/" aria-label="Crewmate home"><BrandMark /></Link>
            <p>{brand.positioning}. {brand.promise}</p>
            <div className="efoot__social">
              <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><FaWhatsapp /></a>
            </div>
          </div>
          <nav aria-label="The crews"><p>( The crews )</p>{CREWS.map((l) => <Link key={l.label} to={l.to}>{l.label}</Link>)}</nav>
          <nav aria-label="Company"><p>( Company )</p>{COMPANY.map((l) => <Link key={l.to} to={l.to}>{l.label}</Link>)}</nav>
          <nav aria-label="Clients" className="efoot__clients"><p>( Clients )</p>{CLIENTS.map((l) => <Link key={l.to} to={l.to}>{l.label}</Link>)}</nav>
          <div className="efoot__contact"><p>( Contact )</p><a href={`mailto:${contact.email}`}>{contact.email}</a><a href={contact.phoneHref}>{contact.phone}</a><span>{contact.location}</span></div>
        </div>

        <div className="efoot__base">
          <span>© {year} Crewmate</span>
          <nav aria-label="Legal">{policies.map((p) => <Link key={p.id} to={`/terms?policy=${p.id}`}>{p.label}</Link>)}</nav>
          <button type="button" onClick={scrollToTop}>Back to top ↑</button>
        </div>
      </div>
    </footer>
  );
}

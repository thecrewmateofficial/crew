import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { contact } from '../../data/site';
import { brand } from '../../data/brand';
import { posts } from '../../data/blog';
import { scrollToTop } from '../../lib/smooth';
import BrandMark from './BrandMark';

const EXPLORE = [
  { to: '/technology', label: 'Technology' },
  { to: '/growth', label: 'Growth' },
  { to: '/ai-automation', label: 'AI & Automation' },
  { to: '/work', label: 'Our Work' },
  { to: '/products', label: 'Products' },
  { to: '/about', label: 'About Us' },
  { to: '/blog', label: 'Insights' },
  { to: '/careers', label: 'Careers' },
];

/* The two the copy deck asks for; the refund policy stays on /terms. */
const LEGAL = [
  { to: '/terms?policy=privacy', label: 'Privacy Policy' },
  { to: '/terms?policy=terms', label: 'Terms & Conditions' },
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
            <p><b>{brand.short}</b> {brand.footer}</p>
          </div>
          <nav aria-label="Explore"><p>( Explore )</p>{EXPLORE.map((l) => <Link key={l.to} to={l.to}>{l.label}</Link>)}</nav>
          <nav aria-label="Clients" className="efoot__clients"><p>( Clients )</p>{CLIENTS.map((l) => <Link key={l.to} to={l.to}>{l.label}</Link>)}</nav>
          <div className="efoot__contact"><p>( Connect )</p><a href={`mailto:${contact.email}`}>Email: {contact.email}</a><a href={contact.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp: {contact.phone}</a><span>{contact.location}</span></div>
          <nav aria-label="Legal"><p>( Legal )</p>{LEGAL.map((l) => <Link key={l.to} to={l.to}>{l.label}</Link>)}</nav>
        </div>

        <div className="efoot__base">
          <span>© {year} Crewmate. All rights reserved.</span>
          <span className="efoot__sign">Built for businesses that want to move forward.</span>
          <button type="button" onClick={scrollToTop}>Back to top ↑</button>
        </div>
      </div>
    </footer>
  );
}

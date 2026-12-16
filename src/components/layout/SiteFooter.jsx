import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { contact } from '../../data/site';
import { brand } from '../../data/brand';
import { posts } from '../../data/blog';
import { markets, marketLabel, tiers } from '../../data/markets';
import { scrollToTop } from '../../lib/smooth';
import BrandMark from './BrandMark';

const EXPLORE = [
  { to: '/technology', label: 'Technology' },
  { to: '/growth', label: 'Growth' },
  { to: '/ai-automation', label: 'AI & Automation' },
  { to: '/work', label: 'Our Work' },
  { to: '/solutions', label: 'How We Work' },
  { to: '/funnels', label: 'Sales Funnels' },
  { to: '/answers', label: 'Ask Us Anything' },
  { to: '/industries', label: 'Industries' },
  { to: '/locations', label: 'Where We Work' },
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

/*
 * Every market, linked from the foot of every page, grouped by region.
 *
 * This is the one piece of plumbing the location pages genuinely need. A page
 * that nothing links to is a page a crawler reaches late and treats as
 * peripheral, and 22 of them buried behind a hub would be exactly that. Here
 * each one is a single hop from anywhere on the site.
 *
 * The heading above the list is not decoration. A bare grid of twenty-two
 * place names in a footer reads as a list of offices, which would be a claim
 * we cannot make; the line says plainly that this is where clients can be,
 * not where we are.
 */
const PLACES = tiers.map((t) => ({ ...t, items: markets.filter((m) => m.tier === t.key) }));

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
          <div className="efoot__contact"><p>( Connect )</p>{contact.email && <a href={`mailto:${contact.email}`}>Email: {contact.email}</a>}<a href={contact.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp: {contact.phone}</a><span>{contact.location}</span></div>
          <nav aria-label="Legal"><p>( Legal )</p>{LEGAL.map((l) => <Link key={l.to} to={l.to}>{l.label}</Link>)}</nav>
        </div>

        <div className="efoot__places-head">
          <p className="efoot__places-lead"><b>For clients, you can be anywhere.</b></p>
          <p className="efoot__places-sub">
            We’re one crew in Chennai, not a chain of offices. These are the markets we work in — and
            wherever you are on this list, the work runs the same way.
          </p>
        </div>
        <nav className="efoot__places" aria-label="Markets we work in">
          {PLACES.map((t) => (
            <div key={t.key}>
              <p>( {t.label} )</p>
              <ul>
                {t.items.map((m) => (
                  <li key={m.slug}><Link to={`/locations/${m.slug}`}>{marketLabel(m)}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div className="efoot__base">
          <span>© {year} Crewmate. All rights reserved.</span>
          <span className="efoot__sign">Built for businesses that want to move forward.</span>
          <button type="button" onClick={scrollToTop}>Back to top ↑</button>
        </div>
      </div>
    </footer>
  );
}

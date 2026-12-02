import { Helmet } from 'react-helmet-async';
import { contact, SITE_URL } from '../../data/site';
import { brand, crews } from '../../data/brand';

/**
 * ProfessionalService structured data, with the service catalogue built from
 * the same list the pages render. Mounted once at app level so every route
 * carries it.
 */
export default function OrganizationSchema() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': `${SITE_URL}/#crewmate`,
    name: brand.name,
    url: `${SITE_URL}/`,
    description:
      'Crewmate is an extended technology and growth team for businesses: custom software and platforms, marketing and growth, and AI agents and automation, built and run as one connected system.',
    slogan: brand.tagline,
    knowsAbout: ['Custom software development', 'Business platforms', 'CRM and ERP', 'SEO and performance marketing', 'AI agent development', 'WhatsApp and email automation', 'Workflow automation'],
    email: contact.email,
    telephone: contact.phone,
    address: { '@type': 'PostalAddress', addressRegion: 'Tamil Nadu', addressCountry: 'IN' },
    sameAs: [contact.instagram, contact.linkedin],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Services',
      itemListElement: crews.map((c) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: `${c.name}: ${c.role}`, description: c.body, serviceType: c.points.join(', ') },
      })),
    },
  };

  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(schema)}</script>
    </Helmet>
  );
}

import { Helmet } from 'react-helmet-async';
import { contact, SITE_URL } from '../../data/site';
import { brand, crews } from '../../data/brand';

/* What Crewmate does, in the words people search with. */
const SERVICES = [
  ['Outsourced CTO', 'Technology leadership, architecture and delivery as a service.'],
  ['SaaS development', 'SaaS products designed, built and run from idea to launch.'],
  ['Custom software development', 'Web apps, CRM, ERP, portals and integrations built around the business.'],
  ['Website development', 'Fast, search-ready websites and landing pages.'],
  ['Mobile app development', 'iOS and Android apps for customers and teams.'],
  ['Outsourced CMO', 'Marketing strategy and execution as a service.'],
  ['SEO services', 'Technical SEO, content and local search.'],
  ['Performance marketing', 'Meta Ads, Google Ads and lead generation funnels.'],
  ['AI automation', 'AI agents, chatbots and workflow automation for business.'],
  ['WhatsApp automation', 'WhatsApp and email automation connected to the CRM.'],
];

/**
 * Site-wide structured data: who Crewmate is (Organization), the site itself
 * (WebSite, which gives Google the site name "Crewmate") and the services it
 * sells (ProfessionalService). Mounted once at app level so every route
 * carries it.
 */
export default function OrganizationSchema() {
  const org = `${SITE_URL}/#organization`;
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': org,
        name: brand.name,
        alternateName: ['Crewmate India', 'crewmate.in', 'Crewmate Chennai'],
        url: `${SITE_URL}/`,
        logo: { '@type': 'ImageObject', url: `${SITE_URL}/logo.png`, width: 512, height: 512 },
        image: `${SITE_URL}/og-card.jpg`,
        slogan: brand.tagline,
        description: 'Crewmate is an outsourced technology, growth and AI team: outsourced CTO and CMO, SaaS and custom software, websites, marketing, AI agents and automation, run as one connected crew.',
        email: contact.email,
        telephone: contact.phoneHref.replace('tel:', ''),
        address: { '@type': 'PostalAddress', addressLocality: 'Chennai', addressRegion: 'Tamil Nadu', addressCountry: 'IN' },
        areaServed: { '@type': 'Country', name: 'India' },
        contactPoint: { '@type': 'ContactPoint', contactType: 'sales', email: contact.email, telephone: contact.phoneHref.replace('tel:', ''), areaServed: 'IN', availableLanguage: ['English'] },
        knowsAbout: SERVICES.map(([n]) => n),
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        name: 'Crewmate',
        alternateName: ['Crewmate India', 'crewmate.in'],
        url: `${SITE_URL}/`,
        inLanguage: 'en-IN',
        publisher: { '@id': org },
      },
      {
        '@type': 'ProfessionalService',
        '@id': `${SITE_URL}/#service`,
        name: brand.name,
        url: `${SITE_URL}/`,
        image: `${SITE_URL}/og-card.jpg`,
        parentOrganization: { '@id': org },
        email: contact.email,
        telephone: contact.phoneHref.replace('tel:', ''),
        address: { '@type': 'PostalAddress', addressLocality: 'Chennai', addressRegion: 'Tamil Nadu', addressCountry: 'IN' },
        areaServed: { '@type': 'Country', name: 'India' },
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Services',
          itemListElement: [
            ...crews.map((c) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: `${c.name}: ${c.role}`, description: c.body } })),
            ...SERVICES.map(([name, description]) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name, description, provider: { '@id': org } } })),
          ],
        },
      },
    ],
  };

  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(schema)}</script>
    </Helmet>
  );
}

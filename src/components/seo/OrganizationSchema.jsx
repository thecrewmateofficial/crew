import { Helmet } from 'react-helmet-async';
import { contact, SITE_URL } from '../../data/site';
import { brand, crews } from '../../data/brand';

/*
 * Where Crewmate sells. The company is in Chennai and that stays in the
 * address, but areaServed is a different claim: it says who we will take work
 * from. We already have clients in Singapore and the UAE, so a bare
 * "Country: India" was understating it and telling Google to treat us as a
 * local-only supplier.
 */
const AREA_SERVED = [
  { '@type': 'Country', name: 'India' },
  { '@type': 'Country', name: 'United Arab Emirates' },
  { '@type': 'Country', name: 'Singapore' },
  { '@type': 'Country', name: 'Saudi Arabia' },
  { '@type': 'Country', name: 'Qatar' },
  { '@type': 'Country', name: 'Malaysia' },
  { '@type': 'Country', name: 'Australia' },
  { '@type': 'Country', name: 'United Kingdom' },
  { '@type': 'Country', name: 'United States' },
  { '@type': 'Country', name: 'Canada' },
  { '@type': 'Country', name: 'Oman' },
  { '@type': 'Country', name: 'Kuwait' },
  { '@type': 'Country', name: 'Bahrain' },
  { '@type': 'Country', name: 'New Zealand' },
  { '@type': 'Country', name: 'Ireland' },
  { '@type': 'Place', name: 'Europe' },
];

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
  ['Software development outsourcing', 'Offshore delivery for businesses and agencies worldwide.'],
  ['Dedicated development teams', 'Named engineers working only on your roadmap, for a monthly fee.'],
  ['White-label development', 'Builds delivered under an agency’s own brand.'],
  ['MVP development', 'A first version real users can use, scoped to prove one thing.'],
  ['Outsourced digital marketing', 'SEO, ads, content, social and email from one team, reported against sales.'],
  ['Fractional CMO', 'Part-time senior marketing leadership with a crew to execute.'],
  ['Sales funnel setup', 'One-time, done-for-you funnels from ad to payment, shaped by business type.'],
  ['Generative engine optimisation', 'Optimisation for Google AI Overviews, ChatGPT and other AI search.'],
  ['Market research', 'Demand, keyword, competitor and buyer research before marketing spend.'],
  ['Guerrilla marketing', 'Unconventional, shareable campaigns: microsites, stunts and creator collaborations.'],
  ['Freelance developers', 'Developers hired like freelancers, by the task or month, with a full crew behind them.'],
  ['Freelance marketers', 'Marketers hired like freelancers, with strategy, design and copy included.'],
  ['White-label digital marketing', 'SEO, PPC and social media delivered under an agency’s brand.'],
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
        alternateName: ['Crewmate India', 'crewmate.in', 'Crewmate Chennai', 'Crewmate Technologies', 'Crewmate AI', 'Crewmate Digital'],
        url: `${SITE_URL}/`,
        logo: { '@type': 'ImageObject', url: `${SITE_URL}/logo.png`, width: 512, height: 512 },
        image: `${SITE_URL}/og-card.jpg`,
        slogan: brand.tagline,
        description: 'Crewmate is an outsourced technology, growth and AI team: outsourced CTO and CMO, SaaS and custom software, websites, marketing, AI agents and automation, run as one connected crew.',
        // The name reads like ship crewing, and Chennai is a port city: say plainly what Crewmate is not.
        disambiguatingDescription: 'Crewmate is an IT services, software development and digital marketing company in Chennai, India. It is not a shipping, logistics, maritime, ship crewing, seafarer recruitment or manpower agency.',
        naics: '541511',
        isicV4: '6201',
        ...(contact.email ? { email: contact.email } : {}),
        telephone: contact.phoneHref.replace('tel:', ''),
        address: { '@type': 'PostalAddress', addressLocality: 'Chennai', addressRegion: 'Tamil Nadu', addressCountry: 'IN' },
        areaServed: AREA_SERVED,
        contactPoint: { '@type': 'ContactPoint', contactType: 'sales', ...(contact.email ? { email: contact.email } : {}), telephone: contact.phoneHref.replace('tel:', ''), areaServed: AREA_SERVED, availableLanguage: ['English', 'Tamil'] },
        knowsAbout: SERVICES.map(([n]) => n),
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        name: 'Crewmate',
        alternateName: ['Crewmate India', 'crewmate.in', 'Crewmate AI'],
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
        ...(contact.email ? { email: contact.email } : {}),
        telephone: contact.phoneHref.replace('tel:', ''),
        address: { '@type': 'PostalAddress', addressLocality: 'Chennai', addressRegion: 'Tamil Nadu', addressCountry: 'IN' },
        areaServed: AREA_SERVED,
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

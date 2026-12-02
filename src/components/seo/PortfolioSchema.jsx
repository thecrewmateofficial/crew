import { Helmet } from 'react-helmet-async';
import { projects, pagesOf } from '../../data/portfolio';
import { SITE_URL } from '../../data/site';

/** The client work as a CollectionPage / ItemList, so the portfolio is crawlable data too. */
export default function PortfolioSchema() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${SITE_URL}/work#portfolio`,
    name: 'Crewmate: our work',
    url: `${SITE_URL}/work`,
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: projects.map((p, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: {
          '@type': 'CreativeWork',
          name: p.name,
          url: p.url,
          description: p.tagline,
          image: `${SITE_URL}/shots/${pagesOf(p)[0].shot}-card.webp`,
          creator: { '@type': 'Organization', name: 'Crewmate', url: `${SITE_URL}/` },
        },
      })),
    },
  };
  return <Helmet><script type="application/ld+json">{JSON.stringify(schema)}</script></Helmet>;
}

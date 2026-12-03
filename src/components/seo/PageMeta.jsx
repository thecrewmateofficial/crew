import { Helmet } from 'react-helmet-async';
import SocialMeta from './SocialMeta';
import { SITE_URL } from '../../data/site';

/** The page's own name for its breadcrumb: the title up to its first separator. */
const nameOf = (title) => title.split(/\s[|–—:]\s/)[0].trim();

/** Title, description, canonical, breadcrumb and social tags for one page. */
export default function PageMeta({ path, title, description, keywords, socialTitle, crumb }) {
  const url = `${SITE_URL}${path === '/' ? '/' : path}`;
  const crumbs = path === '/' ? null : {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Crewmate', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: crumb || nameOf(title), item: url },
    ],
  };
  return (
    <>
      <Helmet>
        <link rel="canonical" href={url} />
        <title>{title}</title>
        <meta name="description" content={description} />
        {keywords && <meta name="keywords" content={keywords} />}
        {crumbs && <script type="application/ld+json">{JSON.stringify(crumbs)}</script>}
      </Helmet>
      <SocialMeta path={path} title={socialTitle || title} description={description} />
    </>
  );
}

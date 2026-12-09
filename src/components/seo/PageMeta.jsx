import { Helmet } from 'react-helmet-async';
import SocialMeta from './SocialMeta';
import { SITE_URL } from '../../data/site';

/** The page's own name for its breadcrumb: the title up to its first separator. */
const nameOf = (title) => title.split(/\s[|–—:]\s/)[0].trim();

/**
 * Title, description, canonical, breadcrumb and social tags for one page.
 *
 * `parent` inserts a middle step in the breadcrumb, so a page two levels down
 * reads Crewmate › Where we work › Dubai rather than skipping the hub. Google
 * prints that trail in place of the URL, and it is also how it works out that
 * the hub is the parent of twenty-two pages rather than a sibling of them.
 */
export default function PageMeta({ path, title, description, keywords, socialTitle, crumb, parent }) {
  const url = `${SITE_URL}${path === '/' ? '/' : path}`;
  const trail = [
    { name: 'Crewmate', item: `${SITE_URL}/` },
    ...(parent ? [{ name: parent.name, item: `${SITE_URL}${parent.path}` }] : []),
    { name: crumb || nameOf(title), item: url },
  ];
  const crumbs = path === '/' ? null : {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((c, i) => ({ '@type': 'ListItem', position: i + 1, ...c })),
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

import { Helmet } from 'react-helmet-async';
import { SITE_URL } from '../../data/site';

/**
 * Open Graph + Twitter card tags, kept in their own Helmet block so a page's
 * title, description and canonical stay untouched; react-helmet merges them.
 *
 * The 1200x630 preview card lives at /public/og-card.jpg.
 */
const CARD = '/og-card.jpg';

export default function SocialMeta({ title, description, path }) {
  const url = `${SITE_URL}${path}`;
  const img = CARD ? `${SITE_URL}${CARD}` : null;

  return (
    <Helmet>
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Crewmate" />
      <meta property="og:locale" content="en_IN" />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      {img && <meta property="og:image" content={img} />}
      {img && <meta property="og:image:width" content="1200" />}
      {img && <meta property="og:image:height" content="630" />}
      {img && <meta property="og:image:alt" content="Crewmate: your technology, growth and AI team" />}
      <meta name="twitter:card" content={img ? 'summary_large_image' : 'summary'} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      {img && <meta name="twitter:image" content={img} />}
    </Helmet>
  );
}

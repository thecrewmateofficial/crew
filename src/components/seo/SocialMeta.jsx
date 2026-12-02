import { Helmet } from 'react-helmet-async';
import { SITE_URL } from '../../data/site';

/**
 * Open Graph + Twitter card tags, kept in their own Helmet block so a page's
 * title, description and canonical stay untouched; react-helmet merges them.
 *
 * No preview image is declared yet. Add a 1200x630 card to /public and set
 * `CARD` below to turn on large image previews.
 */
const CARD = null; // e.g. '/og-card.jpg'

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
      <meta name="twitter:card" content={img ? 'summary_large_image' : 'summary'} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      {img && <meta name="twitter:image" content={img} />}
    </Helmet>
  );
}

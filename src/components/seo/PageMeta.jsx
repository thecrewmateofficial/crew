import { Helmet } from 'react-helmet-async';
import SocialMeta from './SocialMeta';
import { SITE_URL } from '../../data/site';

/** Title, description, canonical and social tags for one page. */
export default function PageMeta({ path, title, description, keywords, socialTitle }) {
  return (
    <>
      <Helmet>
        <link rel="canonical" href={`${SITE_URL}${path === '/' ? '/' : path}`} />
        <title>{title}</title>
        <meta name="description" content={description} />
        {keywords && <meta name="keywords" content={keywords} />}
      </Helmet>
      <SocialMeta path={path} title={socialTitle || title} description={description} />
    </>
  );
}

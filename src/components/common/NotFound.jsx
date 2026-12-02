import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import PageHero from '../layout/PageHero';
import { usePageMotion } from '../../lib/usePageMotion';

/**
 * Shown for any path that is not a real route. The prerender writes this to
 * dist/404.html, which Netlify serves with a genuine 404 status for unknown
 * URLs (see netlify.toml) instead of answering them with the home page.
 */
export default function NotFound() {
  usePageMotion();

  return (
    <div>
      <Helmet>
        <title>Page not found | Crewmate</title>
        <meta name="robots" content="noindex, follow" />
      </Helmet>
      <PageHero
        eyebrow="404"
        title="That page"
        emphasis="does not exist."
        lede="The link may be old or mistyped. Here is where you can go next."
      >
        <Link to="/" className="btn btn--primary" data-cursor="enter" data-magnetic>
          <span>Back to the home page</span>
        </Link>
        <Link to="/contact" className="btn btn--ghost" data-cursor="hover" data-magnetic>
          <span>Tell us what you need</span>
        </Link>
      </PageHero>
    </div>
  );
}

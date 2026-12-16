import { Link, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { PiCheckCircleFill } from 'react-icons/pi';
import { projects } from '../../data/portfolio';
import { solutionBySlug } from '../../data/solutions';
import { industryBySlug } from '../../data/industries';
import { funnelBySlug } from '../../data/funnels';
import { marketBySlug, marketLabel } from '../../data/markets';
import { posts } from '../../data/blog';
import { Label, Display, StartButton, Faq, FinalCta, Arrow } from '../x/Blocks';
import PageMeta from '../seo/PageMeta';
import { SITE_URL } from '../../data/site';
import { useEditorial } from '../../lib/editorial';
import NotFound from '../common/NotFound';

/* related entries can point at a solution, an industry or a funnel. Solutions
   win a slug clash ("real-estate" is both an industry and a funnel). */
const hrefKind = (s) => (solutionBySlug[s] ? 'solutions' : industryBySlug[s] ? 'industries' : 'funnels');

const caseLink = (id) => { const c = posts.find((x) => x.client === id); return c ? `/work/${c.slug}` : '/work'; };

/**
 * One layout for the solution pages and the industry pages.
 *
 * Both answer the same shape of question — what is this, is it for me, what do
 * I get, how does it run, who else have you done it for — so they share a
 * component and differ only in `kind`, which decides the URL prefix, the
 * breadcrumb and the wording of two headings.
 */
export default function OfferPage({ kind }) {
  useEditorial();
  const { slug } = useParams();
  const isIndustry = kind === 'industries';
  const isFunnel = kind === 'funnels';
  const page = (isFunnel ? funnelBySlug : isIndustry ? industryBySlug : solutionBySlug)[slug];
  if (!page) return <NotFound />;
  const path = `/${kind}/${slug}`;
  const work = page.proof.map((id) => projects.find((p) => p.id === id)).filter(Boolean);
  const related = (page.related || []).map((s) => solutionBySlug[s] || industryBySlug[s] || funnelBySlug[s]).filter(Boolean);
  const places = (page.markets || []).map((s) => marketBySlug[s]).filter(Boolean);

  /* A Service with an explicit worldwide areaServed: these offers are not
     tied to Chennai, and the site-wide Organization schema alone would imply
     they are. */
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${SITE_URL}${path}#service`,
    name: page.name,
    serviceType: page.name,
    description: page.description,
    url: `${SITE_URL}${path}`,
    provider: { '@id': `${SITE_URL}/#organization` },
    areaServed: { '@type': 'Place', name: 'Worldwide' },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: `${page.name}: what's included`,
      itemListElement: page.included.map((c) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: c.title, description: c.body } })),
    },
  };

  return (
    <div className={`e cm-offer cm-offer--${kind}`}>
      <PageMeta path={path} title={page.seoTitle} description={page.description} keywords={page.keywords} crumb={page.name} parent={{ name: isFunnel ? 'Sales funnels' : isIndustry ? 'Industries' : 'How we work', path: `/${kind}` }} />
      <Helmet><script type="application/ld+json">{JSON.stringify(schema)}</script></Helmet>

      <section className="epage" data-chapter={page.name} aria-labelledby="cm-offer-title">
        <div className="ewrap ecenter epage__in">
          <Display as="h1" id="cm-offer-title" boot className="edisplay--page" lines={page.hero} />
          <p className="elede epage__lede" data-split>{page.lede}</p>
          <nav className="ejump" aria-label="On this page" data-rise>
            <a href="#included">{isFunnel ? 'The funnel' : 'What you get'}</a>
            <a href="#how">How it works</a>
            {work.length > 0 && <a href="#work">Work</a>}
            <a href="#questions">Questions</a>
          </nav>
        </div>
      </section>

      <section className="esec" data-chapter="The problem" aria-labelledby="cm-offer-intro">
        <div className="ewrap ewrap--narrow ecenter">
          <Label n="01">{isIndustry || isFunnel ? 'The pattern' : 'The problem'}</Label>
          <h2 className="esr" id="cm-offer-intro">{page.name}</h2>
          <p className="elede" data-split>{page.intro}</p>
        </div>
      </section>

      <section className="esec xfor" data-chapter="Who it’s for" aria-labelledby="cm-offer-who">
        <div className="ewrap xfor__in">
          <div>
            <Label n="02">Who it’s for</Label>
            <h2 className="etitle etitle--xl" id="cm-offer-who" data-split>Built for teams <em>like these.</em></h2>
          </div>
          <ul className="xfor__list">
            {page.who.map((t) => <li key={t} data-rise><PiCheckCircleFill aria-hidden="true" />{t}</li>)}
          </ul>
        </div>
      </section>

      <section className="esec esec--paper2 ecaps" id="included" data-chapter="What you get" aria-labelledby="cm-offer-inc">
        <div className="ewrap ewrap--narrow ecenter">
          <Label n="03">{isFunnel ? 'The funnel' : 'What you get'}</Label>
          <h2 className="etitle etitle--xl" id="cm-offer-inc" data-split>{isFunnel ? <>Stage by stage, <em>first click to sale.</em></> : isIndustry ? <>What we build <em>for this sector.</em></> : <>Everything that <em>comes with it.</em></>}</h2>
        </div>
        <div className="ewrap ecaps__list">
          {page.included.map((c, i) => (
            <article key={c.title} className="ecap" data-rise>
              <span className="ecap__top"><span className="ecap__n">{String(i + 1).padStart(2, '0')}</span></span>
              <h3>{c.title}</h3>
              <p>{c.body}</p>
            </article>
          ))}
        </div>
        <div className="ecenter" data-rise style={{ marginTop: '3.5rem' }}>
          <StartButton source={`${page.name} page`} requirement={page.name}>{isFunnel ? 'Get this funnel built' : 'Talk to our crew'}</StartButton>
        </div>
      </section>

      <section className="esec eprocess" id="how" data-chapter="How it works" aria-labelledby="cm-offer-how">
        <div className="ewrap ewrap--narrow ecenter">
          <Label n="04">How it works</Label>
          <h2 className="etitle etitle--xl" id="cm-offer-how" data-split>{isIndustry ? <>How a project <em>usually runs.</em></> : <>From first call <em>to handover.</em></>}</h2>
        </div>
        <div className="ewrap eprinciples">
          {page.how.map((p) => (
            <div key={p.title} data-rise>
              <h3>{p.title}</h3>
              <p>{p.body}</p>
            </div>
          ))}
        </div>
      </section>

      {work.length > 0 && (
        <section className="esec esec--paper2 xsvcwork" id="work" data-chapter="Work" aria-labelledby="cm-offer-work">
          <div className="ewrap">
            <header className="ehead ehead--split">
              <div>
                <Label n="05">Selected work</Label>
                <h2 className="etitle etitle--xl" id="cm-offer-work" data-split>We have done <em>this before.</em></h2>
              </div>
              <Link to="/work" className="elink" data-cursor="hover" data-rise>Explore all projects <Arrow /></Link>
            </header>
            <div className="xsvcwork__grid">
              {work.map((p) => (
                <Link to={caseLink(p.id)} className="xsvcwork__card" key={p.id} data-rise data-cursor="hover">
                  <span className="xsvcwork__img"><img src={`/shots/${p.id}-card.webp`} alt="" loading="lazy" decoding="async" /></span>
                  <b>{p.name}</b>
                  <small>{p.category}</small>
                  <span className="xsvcwork__go">Read the case study <Arrow /></span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {(related.length > 0 || places.length > 0) && (
        <section className="esec cm-connects" data-chapter="Related" aria-labelledby="cm-offer-rel">
          <div className="ewrap ewrap--narrow ecenter">
            <Label n="06">Keep reading</Label>
            <h2 className="etitle etitle--xl" id="cm-offer-rel" data-split>Where this <em>goes next.</em></h2>
          </div>
          {related.length > 0 && (
            <div className={`ewrap cm-others${related.length === 3 ? ' cm-others--three' : ''}`}>
              {related.map((r) => (
                <Link to={`/${hrefKind(r.slug)}/${r.slug}`} className="cm-other" key={r.slug} data-cursor="hover" data-rise>
                  <span className="cm-other__n">( {r.n} )</span>
                  <b>{r.name}</b>
                  <small>{r.lede}</small>
                  <span className="cm-other__go">Explore <Arrow /></span>
                </Link>
              ))}
            </div>
          )}
          {places.length > 0 && (
            <div className="ewrap ecenter cm-places" data-rise>
              <p className="cm-places__lead">Where we deliver it</p>
              <ul className="cm-places__list">
                {places.map((m) => <li key={m.slug}><Link to={`/locations/${m.slug}`} data-cursor="hover">{marketLabel(m)}</Link></li>)}
                <li><Link to="/locations" data-cursor="hover">All locations</Link></li>
              </ul>
            </div>
          )}
        </section>
      )}

      <div id="questions"><Faq items={page.faqs} n="07" title={<>Before <em>you ask.</em></>} /></div>
      <FinalCta source={`${page.name} closing section`} n="08" />
    </div>
  );
}

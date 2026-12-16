import { Link, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { PiCheckCircleFill } from 'react-icons/pi';
import { projects } from '../../data/portfolio';
import { marketBySlug, marketLabel, marketsIn, tiers } from '../../data/markets';
import { solutionBySlug } from '../../data/solutions';
import { posts } from '../../data/blog';
import { Label, Display, StartButton, Faq, FinalCta, Arrow } from '../x/Blocks';
import PageMeta from '../seo/PageMeta';
import { SITE_URL, contact } from '../../data/site';
import { useEditorial } from '../../lib/editorial';
import NotFound from '../common/NotFound';

const caseLink = (id) => { const c = posts.find((x) => x.client === id); return c ? `/work/${c.slug}` : '/work'; };

/** What the page says about our footing in this market, in its own words. */
const PRESENCE = {
  home: 'Our home city',
  clients: 'We already work here',
  remote: 'Served remotely from Chennai',
};

/*
 * What we offer here: three ways to build and three ways to grow, so every
 * market page links into both halves of /solutions. A market can name its own
 * with `services`; otherwise it gets the defaults for its tier. The Gulf and
 * APAC lean on outsourced marketing; the far markets on white label, where
 * agencies are the buyers.
 */
const DEFAULT_OFFER = {
  tamilnadu: ['software-development-outsourcing', 'crm-and-erp-development', 'whatsapp-business-automation', 'digital-marketing-outsourcing', 'seo-services', 'sales-funnel-setup'],
  india: ['software-development-outsourcing', 'saas-development', 'whatsapp-business-automation', 'digital-marketing-outsourcing', 'performance-marketing', 'sales-funnel-setup'],
  middleeast: ['software-development-outsourcing', 'dedicated-development-team', 'whatsapp-business-automation', 'digital-marketing-outsourcing', 'outsourced-cmo', 'performance-marketing'],
  apac: ['software-development-outsourcing', 'dedicated-development-team', 'white-label-development', 'digital-marketing-outsourcing', 'outsourced-cmo', 'white-label-digital-marketing'],
  global: ['software-development-outsourcing', 'dedicated-development-team', 'white-label-development', 'white-label-digital-marketing', 'outsourced-cmo', 'seo-services'],
};
const offered = (m) => (m.services || DEFAULT_OFFER[m.tier] || []).map((s) => solutionBySlug[s]).filter(Boolean);

/** One page for one market. See src/data/markets.js for the rules. */
export default function MarketPage() {
  useEditorial();
  const { slug } = useParams();
  const m = marketBySlug[slug];
  // An unknown slug is a 404, not a crash: /locations/atlantis renders the
  // not-found page and the prerender writes nothing for it.
  if (!m) return <NotFound />;
  const path = `/locations/${slug}`;
  const label = marketLabel(m);
  const work = m.proof.map((id) => projects.find((p) => p.id === id)).filter(Boolean);
  const siblings = marketsIn(m.tier).filter((x) => x.slug !== m.slug).slice(0, 5);
  const tier = tiers.find((t) => t.key === m.tier);

  /*
   * A Service whose areaServed is this market. The site-wide schema says
   * Crewmate is in Chennai, which is true and not the whole story; this says
   * who each page is for. `provider` points back at the one Organization
   * node rather than describing the company again.
   */
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${SITE_URL}${path}#service`,
    name: `Software development and digital services in ${label}`,
    description: m.description,
    url: `${SITE_URL}${path}`,
    provider: { '@id': `${SITE_URL}/#organization` },
    areaServed: m.countryCode === 'EU'
      ? { '@type': 'Place', name: 'Europe' }
      : {
          '@type': m.region && m.name !== m.country ? 'City' : 'Country',
          name: m.name === m.country ? m.country : m.name,
          ...(m.name !== m.country ? { containedInPlace: { '@type': 'Country', name: m.country } } : {}),
        },
    availableChannel: {
      '@type': 'ServiceChannel',
      serviceUrl: `${SITE_URL}/contact`,
      servicePhone: { '@type': 'ContactPoint', telephone: contact.phoneHref.replace('tel:', ''), contactType: 'sales' },
    },
  };

  return (
    <div className="e cm-market">
      <PageMeta path={path} title={m.seoTitle} description={m.description} keywords={m.keywords} crumb={label} parent={{ name: 'Where we work', path: '/locations' }} />
      <Helmet><script type="application/ld+json">{JSON.stringify(schema)}</script></Helmet>

      <section className="epage" data-chapter={label} aria-labelledby="cm-mkt-title">
        <div className="ewrap ecenter epage__in">
          <p className="cm-market__flag" data-rise>{PRESENCE[m.presence]}</p>
          <Display as="h1" id="cm-mkt-title" boot className="edisplay--page" lines={m.hero} />
          <p className="elede epage__lede" data-split>{m.lede}</p>
          <nav className="ejump" aria-label="On this page" data-rise>
            <a href="#why">Why us</a>
            <a href="#working">Working together</a>
            <a href="#services">Services</a>
            <a href="#questions">Questions</a>
          </nav>
        </div>
      </section>

      <section className="esec" data-chapter="The market" aria-labelledby="cm-mkt-intro">
        <div className="ewrap ewrap--narrow ecenter">
          <Label n="01">{label}</Label>
          <h2 className="esr" id="cm-mkt-intro">Crewmate in {label}</h2>
          <p className="elede" data-split>{m.intro}</p>
        </div>
      </section>

      <section className="esec xfor" data-chapter="Who we serve" aria-labelledby="cm-mkt-sectors">
        <div className="ewrap xfor__in">
          <div>
            <Label n="02">Who we serve</Label>
            <h2 className="etitle etitle--xl" id="cm-mkt-sectors" data-split>The businesses <em>we build for here.</em></h2>
          </div>
          <ul className="xfor__list">
            {m.sectors.map((t) => <li key={t} data-rise><PiCheckCircleFill aria-hidden="true" />{t}</li>)}
          </ul>
        </div>
      </section>

      <section className="esec esec--paper2 ecaps" id="why" data-chapter="Why us" aria-labelledby="cm-mkt-edge">
        <div className="ewrap ewrap--narrow ecenter">
          <Label n="03">Why Crewmate</Label>
          <h2 className="etitle etitle--xl" id="cm-mkt-edge" data-split>What this means <em>for you.</em></h2>
        </div>
        <div className="ewrap ecaps__list ecaps__list--three">
          {m.edge.map((c, i) => (
            <article key={c.title} className="ecap" data-rise>
              <span className="ecap__top"><span className="ecap__n">{String(i + 1).padStart(2, '0')}</span></span>
              <h3>{c.title}</h3>
              <p>{c.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="esec eprocess" id="working" data-chapter="Working together" aria-labelledby="cm-mkt-work">
        <div className="ewrap ewrap--narrow ecenter">
          <Label n="04">Working together</Label>
          <h2 className="etitle etitle--xl" id="cm-mkt-work" data-split>The practical <em>details.</em></h2>
        </div>
        <div className="ewrap eprinciples">
          {m.working.map(([title, body]) => (
            <div key={title} data-rise>
              <h3>{title}</h3>
              <p>{body}</p>
            </div>
          ))}
        </div>
        <div className="ecenter" data-rise style={{ marginTop: '3.5rem' }}>
          <StartButton source={`${label} location page`} requirement={`Project in ${label}`}>Talk to our crew</StartButton>
        </div>
      </section>

      <section className="esec cm-connects" id="services" data-chapter="What we build" aria-labelledby="cm-mkt-svc">
        <div className="ewrap ewrap--narrow ecenter">
          <Label n="05">Build and grow</Label>
          <h2 className="etitle etitle--xl" id="cm-mkt-svc" data-split>However you <em>want to work.</em></h2>
        </div>
        <div className="ewrap cm-others cm-others--three">
          {offered(m).map((s) => (
            <Link to={`/solutions/${s.slug}`} className="cm-other" key={s.slug} data-cursor="hover" data-rise>
              <span className="cm-other__n">( {s.n} )</span>
              <b>{s.name}</b>
              <small>{s.lede}</small>
              <span className="cm-other__go">Explore <Arrow /></span>
            </Link>
          ))}
        </div>
      </section>

      {work.length > 0 && (
        <section className="esec esec--paper2 xsvcwork" data-chapter="Work" aria-labelledby="cm-mkt-proof">
          <div className="ewrap">
            <header className="ehead ehead--split">
              <div>
                <Label n="06">Selected work</Label>
                <h2 className="etitle etitle--xl" id="cm-mkt-proof" data-split>Work of <em>this kind.</em></h2>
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

      {siblings.length > 0 && (
        <section className="esec" data-chapter="Nearby" aria-labelledby="cm-mkt-near">
          <div className="ewrap ewrap--narrow ecenter">
            <Label n="07">{tier?.label}</Label>
            <h2 className="etitle etitle--xl" id="cm-mkt-near" data-split>We also work <em>across {tier?.inPhrase}.</em></h2>
            <div className="cm-places" data-rise>
              <ul className="cm-places__list">
                {siblings.map((s) => <li key={s.slug}><Link to={`/locations/${s.slug}`} data-cursor="hover">{marketLabel(s)}</Link></li>)}
                <li><Link to="/locations" data-cursor="hover">All locations</Link></li>
              </ul>
            </div>
          </div>
        </section>
      )}

      <div id="questions"><Faq items={m.faqs} n="08" title={<>Before <em>you ask.</em></>} /></div>
      <FinalCta source={`${label} closing section`} n="09" />
    </div>
  );
}

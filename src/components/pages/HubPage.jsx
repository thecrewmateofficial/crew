import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { markets, marketLabel, marketsIn, tiers } from '../../data/markets';
import { solutions } from '../../data/solutions';
import { industries } from '../../data/industries';
import { Label, Display, Faq, FinalCta, Arrow } from '../x/Blocks';
import PageMeta from '../seo/PageMeta';
import { SITE_URL } from '../../data/site';
import { useEditorial } from '../../lib/editorial';

/**
 * The three index pages: /locations, /solutions, /industries.
 *
 * These are the hubs that make the rest of it an ecosystem rather than a pile
 * of orphan pages. Every child page is one click from here, and this page is
 * one click from the footer, so nothing in the set is more than two hops from
 * the home page.
 */
const HUBS = {
  locations: {
    path: '/locations',
    seoTitle: 'Where We Work: India, the Gulf & Beyond | Crewmate',
    description:
      'Crewmate works with businesses across Tamil Nadu, India and internationally, with clients in Singapore and Dubai. One crew, wherever you are.',
    keywords:
      'software development company India, offshore development team, outsource software development, software company Tamil Nadu, development partner Dubai, development partner Singapore, global software development partner',
    hero: ['Wherever', { t: 'you are', i: true }],
    lede: 'We started in Chennai and we work with clients from Tamil Nadu to Singapore and Dubai. Geography has never decided who we can help.',
    intro:
      'Crewmate is based in Chennai, and that is where our oldest relationships are. But the work has not stayed there: we already have clients in Singapore and Dubai, and most of what we build is delivered the same way whether the client is twenty minutes away or seven time zones out. These pages say exactly what working with us looks like from each market: the hours, the currency, the overlap and the things that are genuinely different.',
    faqs: [
      { q: 'Do you have offices in these places?', a: 'No, and we do not pretend to. Crewmate is one team in Chennai. These pages describe how we serve each market, including the time-zone overlap and billing, rather than implying a local office that does not exist.' },
      { q: 'Which markets do you actually have clients in today?', a: 'India, Singapore and the UAE. Everywhere else is a market we serve and are open about serving remotely.' },
      { q: 'Does working remotely cost us anything?', a: 'For markets within a few hours of India, almost nothing. For the US and Canada the answer is honest process: a fixed overlap window and written handovers at the end of each day.' },
      { q: 'How do international clients pay?', a: 'By international bank transfer, against the written scope and payment schedule agreed for the project, invoiced in your currency or in USD.' },
    ],
  },
  solutions: {
    path: '/solutions',
    seoTitle: 'How to Work With Us: Teams, Builds & White Label | Crewmate',
    description:
      'Seven ways to work with Crewmate: outsourcing, dedicated teams, white-label builds, SaaS and MVP development, CRM and ERP, and WhatsApp automation.',
    keywords:
      'software development outsourcing, dedicated development team, white label development, SaaS development company, MVP development, custom CRM development, WhatsApp business automation',
    hero: ['Ways to', { t: 'work with us', i: true }],
    lede: 'Seven ways in, depending on what you need: a team, a build, a product, or a partner your clients never see.',
    intro:
      'Our three crews describe what we do. These pages describe how the arrangement works, because that is usually the real question. Whether you need a team you can direct, a fixed-scope build, a product taken from idea to paying customers, or a partner who stays invisible behind your agency, the engagement is shaped differently and should be explained differently.',
    faqs: [
      { q: 'Which of these do most clients start with?', a: 'A fixed-scope project, usually a small one. It is the cheapest way for both sides to find out whether this works before anyone commits to a retainer.' },
      { q: 'Can we move between them?', a: 'Routinely. Many clients start with one project and move onto a dedicated team once the roadmap is longer than a single build.' },
      { q: 'Do you work with agencies as well as end clients?', a: 'Yes. White-label work for agencies is a significant part of what we do, and your client never learns we exist.' },
    ],
  },
  industries: {
    path: '/industries',
    seoTitle: 'Industries We Build For | Crewmate',
    description:
      'Edtech and training, real estate, hospitality and professional services. Four sectors, each with live client work we can name and show you.',
    keywords:
      'edtech website development, real estate website development, hospitality booking system, consultancy website development, industry specific software development',
    hero: ['Sectors we', { t: 'actually know', i: true }],
    lede: 'Four industries where we have live client work, and no pages for the ones where we would be guessing.',
    intro:
      'Most agencies list fifteen industries. We list four, because those are the four where we can name the client, show the site and tell you what we learnt. Pretending to sector expertise is easy to do and expensive to get caught at, so if a sector is not here it means we have not earned the page yet.',
    faqs: [
      { q: 'Our industry is not listed. Can you still help?', a: 'Almost certainly. The absence means we have no case study to show you, not that we cannot do the work. Most of what we build — a site, a CRM, an automation layer — is not sector-specific.' },
      { q: 'Why so few industries?', a: 'Because a page claiming experience we do not have would rank for a while and then lose us a client in the first meeting. We would rather have four honest pages.' },
      { q: 'Can we speak to one of these clients?', a: 'In many cases, yes. Ask us and we will arrange it where the client is willing.' },
    ],
  },
};

export default function HubPage({ kind }) {
  useEditorial();
  const hub = HUBS[kind];
  const items = kind === 'solutions' ? solutions : kind === 'industries' ? industries : markets;

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${SITE_URL}${hub.path}#page`,
    name: hub.seoTitle,
    description: hub.description,
    url: `${SITE_URL}${hub.path}`,
    isPartOf: { '@id': `${SITE_URL}/#website` },
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: items.map((it, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: kind === 'locations' ? marketLabel(it) : it.name,
        url: `${SITE_URL}${hub.path}/${it.slug}`,
      })),
    },
  };

  return (
    <div className={`e cm-hub cm-hub--${kind}`}>
      <PageMeta path={hub.path} title={hub.seoTitle} description={hub.description} keywords={hub.keywords} crumb={kind[0].toUpperCase() + kind.slice(1)} />
      <Helmet><script type="application/ld+json">{JSON.stringify(schema)}</script></Helmet>

      <section className="epage" data-chapter={kind[0].toUpperCase() + kind.slice(1)} aria-labelledby="cm-hub-title">
        <div className="ewrap ecenter epage__in">
          <Display as="h1" id="cm-hub-title" boot className="edisplay--page" lines={hub.hero} />
          <p className="elede epage__lede" data-split>{hub.lede}</p>
        </div>
      </section>

      <section className="esec" data-chapter="Why" aria-labelledby="cm-hub-intro">
        <div className="ewrap ewrap--narrow ecenter">
          <Label n="01">The short version</Label>
          <h2 className="esr" id="cm-hub-intro">{hub.seoTitle}</h2>
          <p className="elede" data-split>{hub.intro}</p>
        </div>
      </section>

      {kind === 'locations' ? (
        tiers.map((t, ti) => (
          <section className={`esec${ti % 2 === 0 ? ' esec--paper2' : ''} cm-hub__band`} key={t.key} data-chapter={t.label} aria-labelledby={`cm-hub-${t.key}`}>
            <div className="ewrap ewrap--narrow ecenter">
              <Label n={String(ti + 2).padStart(2, '0')}>{t.label}</Label>
              <h2 className="etitle etitle--xl" id={`cm-hub-${t.key}`} data-split>{t.label}</h2>
              <p className="elede" data-split data-delay="0.1">{t.blurb}</p>
            </div>
            <div className="ewrap cm-hub__grid">
              {marketsIn(t.key).map((m) => (
                <Link to={`/locations/${m.slug}`} className="cm-hub__card" key={m.slug} data-rise data-cursor="hover">
                  <b>{marketLabel(m)}</b>
                  <small>{m.region}{m.name !== m.country ? `, ${m.country}` : ''}</small>
                  <span className="cm-hub__go">Explore <Arrow /></span>
                </Link>
              ))}
            </div>
          </section>
        ))
      ) : (
        <section className="esec esec--paper2 cm-hub__band" data-chapter="All" aria-labelledby="cm-hub-all">
          <div className="ewrap ewrap--narrow ecenter">
            <Label n="02">All {kind}</Label>
            <h2 className="etitle etitle--xl" id="cm-hub-all" data-split>{kind === 'solutions' ? <>Pick the one that <em>fits.</em></> : <>Where we have <em>real work.</em></>}</h2>
          </div>
          <div className="ewrap cm-hub__grid cm-hub__grid--wide">
            {items.map((it) => (
              <Link to={`/${kind}/${it.slug}`} className="cm-hub__card cm-hub__card--wide" key={it.slug} data-rise data-cursor="hover">
                <span className="cm-hub__n">( {it.n} )</span>
                <b>{it.name}</b>
                <small>{it.lede}</small>
                <span className="cm-hub__go">Explore <Arrow /></span>
              </Link>
            ))}
          </div>
        </section>
      )}

      <Faq items={hub.faqs} n="09" title={<>Before <em>you ask.</em></>} />
      <FinalCta source={`${kind} hub closing section`} n="10" />
    </div>
  );
}

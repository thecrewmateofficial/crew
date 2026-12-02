import { Link } from 'react-router-dom';
import { brand, hero, intro, crews, builtAround, audiences, proof, homeFaqs, featuredWork, logoWall } from '../../data/brand';
import { projects } from '../../data/portfolio';
import { Ring } from './Visuals';
import LoopVideo from '../home/LoopVideo';
import LeadForm from '../lead/LeadForm';
import { Label, StartButton, Arrow, Faq, FinalCta, Trail, Connector } from './Blocks';
import { SiInstagram, SiWhatsapp, SiGmail } from 'react-icons/si';
import { PiAddressBookFill, PiCheckBold } from 'react-icons/pi';
import FragmentStory from './FragmentStory';
import Ecosystem from './Ecosystem';
import CrewScene from './CrewScenes';
import Testimonials from './Testimonials';

/*
 * The hero follows the reference composition: four full-width lines of
 * compressed serif and real pictures of our work on a centred artboard as
 * wide as min(100vw, 153.448svh). fx / fy / fw are fractions of that width
 * (left edge, bottom edge above the artboard's bottom, width). `m` is the
 * phone layout: left %, bottom % of the screen and width in vw.
 *
 * Each picture sits in a frame that says what it is (a browser for websites,
 * a phone for mobile), and three carry a crew tag so the pictures read as the
 * headline: the CTO's builds, the CMO's campaigns, the AI team's agents.
 * Every picture is a live client project or campaign; nothing is stock.
 */
const CREW_TAG = { cto: 'CTO', cmo: 'CMO', ai: 'AI team' };

const FRONTS = [
  { kind: 'flow', fx: 0.025, fy: 0.43, fw: 0.18, r: '1.3 / 1', tag: ['ai', 'Lead automation'], m: [0, 0, 0] },
  { kind: 'web', back: true, src: '/shots/sarancastle-card.webp', url: 'sarancastle.com', fx: 0.005, fy: 0.215, fw: 0.2, r: '16 / 11', m: [60, 80, 36] },
  { kind: 'phone', video: 'vistatech', vkind: 'm', src: '/real/vistatech-m.webp', fx: 0.055, fy: 0.03, fw: 0.072, r: '9 / 19.5', m: [5, 5, 24] },
  { kind: 'web', back: true, video: 'errormakesclever', src: '/real/errormakesclever-d.webp', url: 'errormakesclever.com', fx: 0.73, fy: 0.2, fw: 0.26, r: '16 / 10.8', m: [33, 4, 62] },
  { kind: 'phone', src: '/campaigns/pookie/mobile.jpg', fx: 0.86, fy: 0.42, fw: 0.07, r: '9 / 19.5', tag: ['cmo', 'Valentine’s campaign'], m: [76, 64, 19] },
  { kind: 'web', src: '/shots/narpaviproperties-card.webp', url: 'narpaviproperties.com', fx: 0.79, fy: 0.025, fw: 0.19, r: '16 / 11', tag: ['cto', 'Real estate website'], m: [3, 79, 38] },
];

/* Back pictures, in trail order along the curve (top right to bottom left). */
const BACKS = [
  { src: '/shots/insightconsulting-mobile.webp', l: 82, t: -6, w: 6, r: '9 / 16', pos: 'center top' },
  { src: '/shots/insightconsulting-card.webp', l: 66, t: -4, w: 13, r: '16 / 10.5' },
  { src: '/shots/agneljohn-card.webp', l: 46, t: 6, w: 17, r: '16 / 10.5' },
  { src: '/shots/townscholar-card.webp', l: 33, t: 30, w: 12, r: '16 / 10.5' },
  { src: '/shots/sarancastle-mobile.webp', l: 22, t: 44, w: 6.5, r: '9 / 16', pos: 'center top' },
  { src: '/shots/hrlearnershub-card.webp', l: 6, t: 58, w: 13, r: '16 / 10.5' },
];

/*
 * After the intro: the work, big. Two rows of real sites and phones that
 * drift in opposite directions as you scroll, each labelled with the client
 * and what the crew built.
 */
const RIVER = [
  [
    { src: '/shots/vistatech-placement-card.webp', client: 'Vista Tech', what: 'Edtech · Analytics training', kind: 'web' },
    { src: '/campaigns/pookie/mobile.jpg', client: 'Pookie Couple', what: 'Valentine’s campaign', kind: 'phone' },
    { src: '/shots/emc-fullstack-card.webp', client: 'Error Makes Clever', what: 'Edtech', kind: 'web' },
    { src: '/shots/sarancastle-mobile.webp', client: 'Saran Castle', what: 'Handcraft commerce', kind: 'phone' },
    { src: '/shots/narpaviproperties-card.webp', client: 'Narpavi Properties', what: 'Real estate', kind: 'web' },
  ],
  [
    { src: '/shots/insightconsulting-card.webp', client: 'Insight Consulting', what: 'Professional services', kind: 'web' },
    { src: '/shots/vistatech-mobile.webp', client: 'Vista Tech', what: 'Mobile site', kind: 'phone' },
    { src: '/shots/cutscoffeestudio-card.webp', client: 'CutsCoffeeStudio', what: 'Creator studio · Courses', kind: 'web' },
    { src: '/shots/emc-fullstack-mobile.webp', client: 'Error Makes Clever', what: 'Mobile site', kind: 'phone' },
    { src: '/shots/sarancastle-card.webp', client: 'Saran Castle', what: 'Handcraft commerce', kind: 'web' },
    { src: '/shots/agneljohn-card.webp', client: 'Agnel John', what: 'Personal brand · Course', kind: 'web' },
  ],
];

/* Around the "( 03 )" introduction. */
const TRAIL_TWO = [
  { src: '/shots/agneljohn-card.webp', l: 30, t: 0, w: 9, r: '16 / 10.5' },
  { src: '/shots/townscholar-card.webp', l: 47, t: 4, w: 11, r: '16 / 10.5' },
  { src: '/shots/cutscoffeestudio-card.webp', l: 72, t: 2, w: 13, r: '16 / 10.5' },
  { src: '/shots/agneljohn-mobile.webp', l: 89, t: 22, w: 6.5, r: '9 / 16', pos: 'center top' },
  { src: '/shots/insightconsulting-card.webp', l: 82, t: 50, w: 14, r: '16 / 10.5' },
  { src: '/shots/hrlearnershub-card.webp', l: 1, t: 56, w: 13, r: '16 / 10.5' },
  { src: '/shots/emc-uiux-card.webp', l: 2, t: 22, w: 11, r: '16 / 10.5' },
  { src: '/shots/errormakesclever-mobile.webp', l: 16, t: 4, w: 6, r: '9 / 16', pos: 'center top' },
];

/* The AI team's frame: a lead automation running, one step after another. */
const FLOW_STEPS = [
  { icon: SiInstagram, c: '#E1306C', t: 'Lead from an Instagram ad' },
  { icon: SiWhatsapp, c: '#25D366', t: 'WhatsApp welcome sent' },
  { icon: SiGmail, c: '#EA4335', t: 'Added to the email campaign' },
  { icon: PiAddressBookFill, c: '#3B82F6', t: 'Saved to CRM, sales notified' },
];

function HeroFlow() {
  return (
    <span className="ehf__flow">
      <span className="ehf__flowhead"><b>Lead follow-up</b><em><i />Running</em></span>
      {FLOW_STEPS.map((st, k) => (
        <span key={st.t} className="ehf__step" style={{ '--k': k, '--c': st.c }}>
          <span className="ehf__stepico"><st.icon /></span>
          <span className="ehf__steptxt">{st.t}</span>
          <span className="ehf__stepok"><PiCheckBold /></span>
        </span>
      ))}
    </span>
  );
}

function HeroFrame({ f, i }) {
  const media = f.video
    ? <LoopVideo name={f.video} kind={f.vkind || 'd'} eager />
    : <img src={f.src} alt="" decoding="async" {...(i === 1 ? { fetchpriority: 'high' } : {})} />;
  return (
    <span className="ehf__win">
      {f.kind === 'web' && <span className="ehf__bar"><em>{f.url}</em></span>}
      {f.kind === 'flow' ? <HeroFlow /> : <span className="ehf__media">{media}</span>}
    </span>
  );
}

function Hero() {
  return (
    <section className="ehero" data-hero data-chapter="Intro" aria-labelledby="ehero-title">
      <div className="ehero__pin">
        <div className="ehero__words">
          <span className="ehero__mark" aria-hidden="true">
            <span className="ehero__eyebrow">Technology <i /> Marketing <i /> AI automation</span>
          </span>
          <h1 className="edisplay edisplay--hero" id="ehero-title" data-hero-title>
            <span className="emask"><span className="eline">Your CTO.</span></span>{' '}
            <span className="emask"><span className="eline is-i">Your CMO.</span></span>{' '}
            <span className="emask"><span className="eline">Your AI team.</span></span>{' '}
            <span className="emask"><span className="eline">One crew.</span></span>
          </h1>
        </div>

        {FRONTS.map((f, i) => (
          <span
            key={i}
            className={`ehf ehf--${f.kind}${f.back ? ' ehf--back' : ''}${f.m[2] ? '' : ' ehf--wide'}`}
            aria-hidden="true"
            style={{ '--fx': f.fx, '--fy': f.fy, '--fw': f.fw, '--r': f.r, '--mx': `${f.m[0]}%`, '--my': `${f.m[1]}%`, '--mw': `${f.m[2]}vw` }}
          >
            <span className="ehf__i">
              <HeroFrame f={f} i={i} />
              {f.tag && <span className={`ehf__tag ehf__tag--${f.tag[0]}`}><i />{CREW_TAG[f.tag[0]]}<em>{f.tag[1]}</em></span>}
            </span>
          </span>
        ))}

        <Trail items={BACKS} className="etrail--hero" mode="hero" />
        <span className="ehero__cue" aria-hidden="true"><i /></span>
      </div>
    </section>
  );
}

/** The work, big: two rows drifting in opposite directions on scroll. */
function WorkRiver() {
  return (
    <div className="eriver" data-river aria-label="Some of the work our crew has built">
      {RIVER.map((row, r) => (
        <div className="eriver__row" data-river-row={r % 2 ? -1 : 1} key={r}>
          {row.map((it) => (
            <figure className={`eriver__card eriver__card--${it.kind}`} key={it.src}>
              <span className="eriver__frame">
                <img src={it.src} alt={`${it.client}: ${it.what}`} loading="lazy" decoding="async" />
              </span>
              <figcaption><b>{it.client}</b><small>{it.what}</small></figcaption>
            </figure>
          ))}
        </div>
      ))}
    </div>
  );
}

function Intro() {
  return (
    <section className="esec eintro" aria-label="About Crewmate">
      <Connector />
      <div className="ewrap ewrap--narrow ecenter">
        <p className="estatement" data-split>
          We are crew for every business. <em>Your CTO, your CMO and your automation team,</em> under one roof.
        </p>
        <p className="elede" data-split data-delay="0.15">{brand.promise}</p>
        <div className="ectas" data-rise>
          <StartButton source="Intro" requirement="Complete business ecosystem" />
          <Link to="/work" className="elink" data-cursor="hover">See our work <Arrow /></Link>
        </div>
        <p className="ekeywords" data-rise>{hero.eyebrow}</p>
      </div>
      <WorkRiver />
      <div className="elogos" aria-label="Businesses we have built for" data-rise>
        <div className="elogos__row">
          {[...logoWall, ...logoWall].map((l, i) => (
            <img key={`${l.id}-${i}`} src={`/logos/${l.id}.webp`} alt={i < logoWall.length ? l.name : ''} aria-hidden={i >= logoWall.length || undefined} loading="lazy" decoding="async" />
          ))}
        </div>
      </div>
    </section>
  );
}

/** Chapter 03: introducing Crewmate. */
function Meet() {
  return (
    <section className="esec eidea cm-meet" data-chapter="Meet the crew" aria-labelledby="cm-meet-title">
      <div className="eidea__stage">
        <Trail items={TRAIL_TWO} className="etrail--around" />
        <div className="ewrap ewrap--narrow ecenter eidea__head">
          <Label n="03">Introducing Crewmate</Label>
          <h2 className="etitle etitle--xl" id="cm-meet-title" data-split>{intro.title}</h2>
          <p className="elede" data-split data-delay="0.1">{intro.body}</p>
        </div>
      </div>
      <div className="ewrap cm-philo">
        {intro.philosophy.map((p, i) => (
          <div className="cm-philo__item" key={p.title} data-rise>
            <span>( {String(i + 1).padStart(2, '0')} )</span>
            <h3>{p.title}</h3>
            <p>{p.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/** Chapter 04: three crews, one mission. A pinned story that switches slides on scroll. */
const SLIDES = [
  ...crews.map((c) => ({ key: c.key, word: c.name, head: c.name, lead: `${c.role}. ${c.verb}`, body: c.body, points: c.points, to: c.to })),
  { key: 'connected', word: 'One mission', head: 'One mission', lead: 'Three crews, working as one.', body: 'Technology gives the business its foundation, Growth brings the demand and Intelligence removes the effort. Planned together, they become a single system that runs your whole business.', points: [], to: null },
];

function Crews() {
  return (
    <section className="estory" data-story={SLIDES.length} data-chapter="Three crews" style={{ '--n': SLIDES.length }} aria-labelledby="estory-title" id="crews">
      <div className="estory__pin">
        {SLIDES.map((s, i) => (
          <p key={s.key} className={`estory__word${i === 0 ? ' is-active' : ''}`} data-slide={i} aria-hidden="true">{s.word}</p>
        ))}
        <div className="estory__glow" aria-hidden="true" />

        <header className="estory__top">
          <p className="elabel elabel--light"><span className="elabel__n">[&thinsp;04&thinsp;]</span><span className="elabel__t">Three crews. One mission.</span></p>
          <h2 id="estory-title" className="esr">Three crews, one mission: Technology builds the foundation, Growth builds the demand and Intelligence builds the efficiency.</h2>
          <p className="estory__count" aria-hidden="true"><span data-story-count>01</span><i>/</i>{String(SLIDES.length).padStart(2, '0')}</p>
        </header>

        {SLIDES.map((s, i) => (
          <article key={s.key} className={`estory__slide estory__slide--${s.key}${i === 0 ? ' is-active' : ''}`} data-slide={i}>
            <div className="estory__visual">
              <CrewScene kind={s.key} />
            </div>
            <div className="estory__text">
              <h3 className="estory__h"><span className="emask"><span className="eline">{s.head}</span></span></h3>
              <p className="estory__lead">{s.lead}</p>
              <p className="estory__p">{s.body}</p>
              {s.points.length > 0 && <ul className="estory__pts">{s.points.map((t) => <li key={t}>{t}</li>)}</ul>}
              {s.to && <Link to={s.to} className="estory__more" tabIndex={i === 0 ? 0 : -1} data-cursor="hover">Explore {s.head} <Arrow /></Link>}
            </div>
          </article>
        ))}

        <div className="estory__bar" aria-hidden="true"><i /></div>
      </div>
    </section>
  );
}

/** Chapter 06: built around your business. */
function BuiltAround() {
  return (
    <section className="esec esec--paper2 cm-built" data-chapter="Built around you" aria-labelledby="cm-built-title">
      <div className="ewrap ewrap--narrow ecenter">
        <Label n="06">Built around your business</Label>
        <h2 className="etitle etitle--xl" id="cm-built-title" data-split>{builtAround.title}</h2>
        <p className="elede" data-split data-delay="0.1">{builtAround.body}</p>
      </div>
      <div className="ewrap ecompare">
        <div className="ecompare__col" data-rise>
          <p className="ecompare__h">One-size-fits-all</p>
          <ul>{builtAround.generic.map((t) => <li key={t}><span className="eno" aria-hidden="true" />{t}</li>)}</ul>
        </div>
        <div className="ecompare__col is-own" data-rise>
          <p className="ecompare__h"><em>Built around</em> your business</p>
          <ul>{builtAround.custom.map((t) => <li key={t}><span className="eyes" aria-hidden="true" />{t}</li>)}</ul>
        </div>
      </div>
      <div className="ewrap cm-steps">
        {builtAround.steps.map((s, i) => (
          <article className="estep" key={s.n} data-rise>
            <Ring value={(i + 1) * 20}><b>{s.n}</b><small>of 05</small></Ring>
            <h3>{s.name}</h3>
            <p>{s.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

/** Chapter 07: who we work with. */
function Who() {
  return (
    <section className="esec cm-who" id="who-we-work-with" data-chapter="Who we work with" aria-labelledby="cm-who-title">
      <div className="ewrap">
        <header className="ehead ehead--split">
          <div>
            <Label n="07">Who we work with</Label>
            <h2 className="etitle etitle--xl" id="cm-who-title" data-split>Businesses at every stage, <em>one crew.</em></h2>
          </div>
        </header>
        <ol className="cm-who__list">
          {audiences.map((a, i) => (
            <li className="cm-who__row" key={a.key} data-rise>
              <span className="cm-who__n">( {String(i + 1).padStart(2, '0')} )</span>
              <h3>{a.name}</h3>
              <p>{a.body}</p>
              <ul className="cm-who__needs">{a.needs.map((n) => <li key={n}>{n}</li>)}</ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** Chapter 08: proof of work. Real recordings of the live sites, staggered like a reel. */
const PHONES = ['vistatech', 'errormakesclever', 'sarancastle', 'insightconsulting', 'cutscoffeestudio'];

function Work() {
  const list = featuredWork.map((id) => projects.find((p) => p.id === id)).filter(Boolean);
  return (
    <section className="esec ework" data-chapter="Proof of work" aria-labelledby="ework-title">
      <div className="ewrap">
        <header className="ehead ehead--split">
          <div>
            <Label n="08">Proof of work</Label>
            <h2 className="etitle etitle--xl" id="ework-title" data-split>{proof.title}</h2>
            <p className="elede" data-rise>{proof.body}</p>
          </div>
          <Link to="/work" className="elink" data-cursor="hover" data-rise>All work <Arrow /></Link>
        </header>
        <div className="cm-reel">
          {list.map((p, i) => (
            <a className={`cm-reel__item cm-reel__item--${i + 1}`} key={p.id} href={p.url} target="_blank" rel="noopener noreferrer" data-cursor="hover" data-rise aria-label={`${p.name}, ${p.category} (opens the live site)`}>
              <span className="cm-reel__stage">
                <span className="cm-reel__frame">
                  <span className="cm-reel__chrome" aria-hidden="true"><em>{p.domain}</em></span>
                  <LoopVideo name={p.id} />
                </span>
                {PHONES.includes(p.id) && (
                  <span className="cm-reel__phone" aria-hidden="true"><LoopVideo name={p.id} kind="m" /></span>
                )}
              </span>
              <span className="cm-reel__meta">
                <span className="ecard__n">( {String(i + 1).padStart(2, '0')} )</span>
                <b>{p.name}</b>
                <small>{p.category}</small>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/** The lead form, in the page rather than behind a button. */
const LEAD_POINTS = [
  ['A minute', 'Four fields. No long brief, no sales call to book.'],
  ['A real reply', 'WhatsApp opens with your message written; our crew replies there.'],
  ['A written plan', 'Scope, timeline and cost in writing before any work starts.'],
];

function LeadBand() {
  return (
    <section className="esec cm-leadband" id="start" data-chapter="Start here" aria-labelledby="cm-lead-title">
      <div className="ewrap cm-leadband__in">
        <div className="cm-leadband__copy">
          <Label>Start here</Label>
          <h2 className="etitle etitle--xl" id="cm-lead-title" data-split>Tell us where your business is going. <em>We will show you the crew it needs.</em></h2>
          <ol className="cm-leadband__list">
            {LEAD_POINTS.map(([t, b], i) => (
              <li key={t} data-rise><span>{String(i + 1).padStart(2, '0')}</span><div><b>{t}</b><p>{b}</p></div></li>
            ))}
          </ol>
        </div>
        <div className="cm-leadband__form" data-rise>
          <p className="cm-apply__eyebrow">Build my business ecosystem</p>
          <LeadForm source="Home page form" />
        </div>
      </div>
    </section>
  );
}

/** Campaign spotlight: the Pookie Couple Valentine's campaign. */
function Campaign() {
  return (
    <section className="esec cm-spot" data-chapter="Campaign" aria-labelledby="cm-spot-title">
      <div className="ewrap cm-spot__in">
        <div className="cm-spot__media" aria-hidden="true">
          <img className="cm-spot__phone" src="/campaigns/pookie/mobile.jpg" alt="" width="686" height="1484" loading="lazy" decoding="async" data-depth="-0.4" />
          <img className="cm-spot__love" src="/campaigns/pookie/love-message.png" alt="" width="652" height="652" loading="lazy" decoding="async" data-depth="0.8" />
        </div>
        <div className="cm-spot__copy">
          <Label>Campaign spotlight</Label>
          <h2 className="etitle etitle--xl" id="cm-spot-title" data-split>Valentine’s Day, <em>turned into demand.</em></h2>
          <p className="elede" data-rise>For Error Makes Clever, our crew built Pookie Couple, a love-quiz website made to be shared, and paired it with a ₹14 workshop and an influencer push. Marketing and product, planned and shipped by one crew.</p>
          <div className="ectas" data-rise>
            <Link to="/campaigns/pookie-couple" className="ebtn" data-cursor="hover"><span>Read the campaign</span><i className="ebtn__dot" aria-hidden="true"><Arrow /></i></Link>
            <a href="https://pookiecouple.com/" target="_blank" rel="noopener noreferrer" className="elink" data-cursor="hover">pookiecouple.com <Arrow /></a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div className="e e--home">
      <Hero />
      <Intro />
      <LeadBand />
      <FragmentStory />
      <Meet />
      <Crews />
      <Ecosystem />
      <BuiltAround />
      <Who />
      <Work />
      <Campaign />
      <Testimonials />
      <Faq items={homeFaqs} n="" title={<>Straight answers, <em>before you ask.</em></>} />
      <FinalCta source="Home closing section" n="09" />
    </div>
  );
}

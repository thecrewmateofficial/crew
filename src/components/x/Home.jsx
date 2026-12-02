import { Link } from 'react-router-dom';
import { brand, hero, intro, crews, builtAround, audiences, proof, homeFaqs, featuredWork, logoWall } from '../../data/brand';
import { projects } from '../../data/portfolio';
import { Ring } from './Visuals';
import LoopVideo from '../home/LoopVideo';
import LeadForm from '../lead/LeadForm';
import { Label, StartButton, Arrow, Faq, FinalCta, Trail, Connector } from './Blocks';
import { SiInstagram, SiWhatsapp, SiGmail } from 'react-icons/si';
import { PiAddressBookFill, PiCheckBold, PiCheckCircleFill, PiXCircleFill } from 'react-icons/pi';
import FragmentStory from './FragmentStory';
import Ecosystem from './Ecosystem';
import CrewScene from './CrewScenes';
import { Ico } from './icons';
import Testimonials from './Testimonials';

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

/* Real client founders, shown in the hero's trust row and floating cards. */
const FOUNDERS = [
  { img: '/people/agnel.webp', name: 'Agnel John', brand: 'Error Makes Clever', did: 'Course funnels · Website' },
  { img: '/people/saranya.webp', name: 'Saranya Durairajan', brand: 'Saran Castle', did: 'E-commerce · Bookings' },
  { img: '/people/shyam.webp', name: 'Shyam', brand: 'CutsCoffeeStudio', did: 'Brand site · Courses' },
  { img: '/people/epaphra.webp', name: 'Epaphra T', brand: 'Town Scholar', did: 'Creator course page' },
  { img: '/people/navin.webp', name: 'Navin', brand: 'HR Learners Hub', did: 'Programme site' },
];

function Founder({ f, className = '' }) {
  return (
    <span className={`xprof ${className}`.trim()}>
      <img src={f.img} alt="" width="96" height="96" decoding="async" />
      <span className="xprof__t"><b>{f.name}</b><small>{f.brand}</small></span>
      <span className="xprof__did">{f.did}</span>
    </span>
  );
}

function Hero() {
  return (
    <section className="xhero" data-chapter="Intro" aria-labelledby="xhero-title">
      <div className="xhero__glow" aria-hidden="true" />
      <div className="xhero__in">
        <p className="xhero__eyebrow xin" style={{ '--d': 0 }}>
          <span className="xhero__live" aria-hidden="true" />
          Technology <i aria-hidden="true">·</i> Marketing <i aria-hidden="true">·</i> AI automation
        </p>
        <h1 className="xhero__title" id="xhero-title">
          <span className="xhero__line xin" style={{ '--d': 1 }}>Build it. Market it.</span>
          <span className="xhero__line xin" style={{ '--d': 2 }}>Automate it. <em>One crew.</em></span>
        </h1>
        <p className="xhero__lede xin" style={{ '--d': 3 }}>
          Crewmate is the CTO, CMO and AI team your business never had to hire. We build your website and software, run the
          campaigns that bring customers in and automate the follow-up, so growth stops depending on you doing everything.
        </p>
        <div className="xhero__ctas xin" style={{ '--d': 4 }}>
          <StartButton source="Hero" requirement="Complete business ecosystem" title={<>Get your free <em>growth plan.</em></>}>Get my free growth plan</StartButton>
          <Link to="/work" className="xhero__ghost" data-cursor="hover">See the work <Arrow /></Link>
        </div>
        <div className="xhero__trust xin" style={{ '--d': 5 }}>
          <span className="xhero__faces" aria-hidden="true">
            {FOUNDERS.map((f) => <img key={f.name} src={f.img} alt="" width="64" height="64" decoding="async" />)}
          </span>
          <span>Trusted by founders at <b>Error Makes Clever</b>, <b>Vista Tech</b>, <b>Saran Castle</b> and more</span>
        </div>
      </div>

      {/* Real work and real clients, drifting around the headline (wide screens). */}
      <div className="xhero__float" aria-hidden="true">
        <span className="xfl xfl--web xfl--a">
          <span className="xfl__bar"><em>errormakesclever.com</em></span>
          <span className="xfl__media"><LoopVideo name="errormakesclever" eager /></span>
          <span className="xfl__tag xfl__tag--cto"><i />CTO<em>Edtech platform</em></span>
        </span>
        <Founder f={FOUNDERS[0]} className="xfl xfl--b" />
        <span className="xfl xfl--phone xfl--c">
          <span className="xfl__media"><LoopVideo name="vistatech" kind="m" eager /></span>
        </span>
        <span className="xfl xfl--flow xfl--d"><HeroFlow /><span className="xfl__tag xfl__tag--ai"><i />AI team<em>Lead follow-up</em></span></span>
        <Founder f={FOUNDERS[1]} className="xfl xfl--e" />
        <span className="xfl xfl--phone xfl--f">
          <span className="xfl__media"><img src="/campaigns/pookie/mobile.jpg" alt="" decoding="async" /></span>
          <span className="xfl__tag xfl__tag--cmo"><i />CMO<em>Valentine’s campaign</em></span>
        </span>
      </div>

      {/* Phones: the same clients as a gentle moving strip. */}
      <div className="xhero__strip" aria-hidden="true">
        <div className="xhero__striprow">
          {[...FOUNDERS, ...FOUNDERS].map((f, i) => <Founder key={i} f={f} />)}
        </div>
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
          Most owners juggle a developer, an agency and a freelancer. <em>We replace all three with one crew</em> that answers for the result.
        </p>
        <p className="elede" data-split data-delay="0.15">{brand.promise}</p>
        <div className="ectas" data-rise>
          <StartButton source="Intro" requirement="Complete business ecosystem" />
          <Link to="/work" className="elink" data-cursor="hover">See the work <Arrow /></Link>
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
            <span className="cm-philo__top"><Ico name={p.title} /><span>{String(i + 1).padStart(2, '0')}</span></span>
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
  ...crews.map((c) => ({ key: c.key, step: c.name, role: c.role, head: c.verb.replace(/\.$/, ''), body: c.body, points: c.points, to: c.to, name: c.name })),
  { key: 'connected', step: 'One mission', role: 'All three, together', head: 'Run as one system', body: 'Technology gives the business its foundation, Growth brings the demand and Intelligence removes the effort. Planned together by one crew, they stop being three vendors and become one system that grows your business.', points: [], to: null },
];

function Crews() {
  return (
    <section className="estory xstory" data-story={SLIDES.length} data-chapter="Three crews" style={{ '--n': SLIDES.length }} aria-labelledby="estory-title" id="crews">
      <div className="estory__pin">
        <div className="estory__glow" aria-hidden="true" />

        <header className="xstory__top">
          <p className="xstory__kicker"><span>04</span>Three crews. One mission.</p>
          <h2 id="estory-title" className="esr">Three crews, one mission: Technology builds the foundation, Growth builds the demand and Intelligence builds the efficiency.</h2>
          <ol className="xstory__steps" aria-hidden="true">
            {SLIDES.map((s, i) => (
              <li key={s.key} className={i === 0 ? 'is-active' : undefined} data-slide={i} style={{ '--i': i }}>
                <span className="xstory__n">{String(i + 1).padStart(2, '0')}</span>
                <span className="xstory__s">{s.step}</span>
                <i className="xstory__bar" />
              </li>
            ))}
          </ol>
        </header>

        {SLIDES.map((s, i) => (
          <article key={s.key} className={`estory__slide estory__slide--${s.key}${i === 0 ? ' is-active' : ''}`} data-slide={i}>
            <div className="estory__visual">
              <CrewScene kind={s.key} />
            </div>
            <div className="estory__text">
              <p className="xstory__role">{s.role}</p>
              <h3 className="estory__h"><span className="emask"><span className="eline">{s.head}<em>.</em></span></span></h3>
              <p className="estory__p">{s.body}</p>
              {s.points.length > 0 && <ul className="estory__pts xstory__pts">{s.points.map((t) => <li key={t}><PiCheckBold aria-hidden="true" />{t}</li>)}</ul>}
              {s.to && <Link to={s.to} className="estory__more" tabIndex={i === 0 ? 0 : -1} data-cursor="hover">Explore {s.name} <Arrow /></Link>}
            </div>
          </article>
        ))}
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
          <ul>{builtAround.generic.map((t) => <li key={t}><PiXCircleFill className="xno" aria-hidden="true" />{t}</li>)}</ul>
        </div>
        <div className="ecompare__col is-own" data-rise>
          <p className="ecompare__h"><em>Built around</em> your business</p>
          <ul>{builtAround.custom.map((t) => <li key={t}><PiCheckCircleFill className="xyes" aria-hidden="true" />{t}</li>)}</ul>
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
          {audiences.map((a) => (
            <li className="cm-who__row" key={a.key} data-rise>
              <span className="cm-who__n"><Ico name={a.key} /></span>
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
  ['A free growth plan', 'Tell us where the business is going. We map the website, marketing and automation it needs to get there.'],
  ['A call within one working day', 'A crew lead calls you, someone who will actually work on it, not a salesperson with a script.'],
  ['Fixed scope, in writing', 'What we build, the timeline and the cost, agreed before any work starts. No surprises later.'],
];

function LeadBand() {
  return (
    <section className="esec cm-leadband" id="start" data-chapter="Start here" aria-labelledby="cm-lead-title">
      <div className="ewrap cm-leadband__in">
        <div className="cm-leadband__copy">
          <Label>Start here</Label>
          <h2 className="etitle etitle--xl" id="cm-lead-title" data-split>Tell us where your business is going. <em>We will map the fastest way there.</em></h2>
          <ol className="cm-leadband__list">
            {LEAD_POINTS.map(([t, b]) => (
              <li key={t} data-rise><Ico name={t} /><div><b>{t}</b><p>{b}</p></div></li>
            ))}
          </ol>
        </div>
        <div className="cm-leadband__form" data-rise>
          <p className="cm-apply__eyebrow">Get your free growth plan</p>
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

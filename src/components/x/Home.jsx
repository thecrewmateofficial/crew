import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { hero, intro, crews, builtAround, why, proof, workNotes, homeFaqs, logoWall } from '../../data/brand';
import { projects } from '../../data/portfolio';
import { posts } from '../../data/blog';
import { Ring } from './Visuals';
import LoopVideo from '../home/LoopVideo';
import LeadForm from '../lead/LeadForm';
import { Label, StartButton, Arrow, Faq, FinalCta, Trail, Connector } from './Blocks';
import { PiCheckBold, PiCodeBold, PiMegaphoneBold, PiRobotBold } from 'react-icons/pi';
import FragmentStory from './FragmentStory';
import OneCrew from './OneCrew';
import CrewScene from './CrewScenes';
import { Ico } from './icons';
import TrustedBy from './TrustedBy';
import { ScreenDrift } from './Products';
import HeroDash, { DashPhone } from './HeroDash';
import HeroAgent, { AgentPhone } from './HeroAgent';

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

/* Real client founders, shown in the hero's trust row and floating cards. */
const FOUNDERS = [
  { img: '/people/thumb/agnel.jpg', name: 'Agnel John', brand: 'Error Makes Clever', did: 'Course funnels · Website' },
  { img: '/people/thumb/saranya.jpg', name: 'Saranya Durairajan', brand: 'Saran Castle', did: 'E-commerce · Bookings' },
  { img: '/people/thumb/shyam.jpg', name: 'Shyam', brand: 'CutsCoffeeStudio', did: 'Brand site · Courses' },
  { img: '/people/thumb/epaphra.jpg', name: 'Epaphra T', brand: 'Town Scholar', did: 'Creator course page' },
  { img: '/people/thumb/navin.jpg', name: 'Navin', brand: 'HR Learners Hub', did: 'Programme site' },
];

/* The hero showcase: a live client site, a sales dashboard and the AI Agent app. */
const CREW_TAG = { CTO: ['#3B82F6', PiCodeBold], CMO: ['#E8467C', PiMegaphoneBold], AI: ['#A3A814', PiRobotBold] };
const HERO_SLIDES = [
  { key: 'site-a', video: 'agneljohn', phone: 'agneljohn', tint: '#D9C7A0' },
  { key: 'dash', url: 'Sales dashboard', dash: true, ms: 8000, tint: '#9EA3AD' },
  { key: 'agent', url: 'AI Agent', agent: true, ms: 9000, tint: '#7FD9A6' },
];
const SLIDE_MS = 5600;
const POS = ['c', 'r', 'l'];

/**
 * A live client site, a sales dashboard and the AI Agent on a glossy 3D carousel: the
 * current one large in the middle with its phone view in front, the other
 * two angled behind. It turns every few seconds, pauses on hover and off
 * screen, and clicking a side screen brings it to the front.
 */
function Showcase() {
  const ref = useRef(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [seen, setSeen] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (paused || !seen || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const t = setTimeout(() => setActive((a) => (a + 1) % HERO_SLIDES.length), HERO_SLIDES[active].ms || SLIDE_MS);
    return () => clearTimeout(t);
  }, [active, paused, seen]);

  return (
    <div
      className={`xcar${paused ? ' is-paused' : ''}`}
      ref={ref}
      role="group"
      aria-roledescription="carousel"
      aria-label="Live projects by Crewmate"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="xcar__glows" aria-hidden="true">
        {HERO_SLIDES.map((s, i) => <span key={s.key} className={i === active ? 'is-on' : ''} style={{ '--tint': s.tint }} />)}
      </div>

      <div className="xcar__stage">
        {HERO_SLIDES.map((s, i) => {
          const pos = POS[(i - active + HERO_SLIDES.length) % HERO_SLIDES.length];
          return (
            <figure key={s.key} className="xcar__slide" data-pos={pos} aria-hidden={pos !== 'c'} onClick={() => setActive(i)}>
              <span className="xcar__win">
                <span className="xcar__bar"><i /><i /><i /><em className={s.url ? '' : 'is-blank'}>{s.url || <span className="xcar__lock" />}</em></span>
                <span className={`xcar__screen${s.video ? '' : ' xcar__screen--dash'}`}>
                  {s.dash && <HeroDash on={pos === 'c' && seen} />}
                  {s.agent && <HeroAgent on={pos === 'c' && seen} />}
                  {s.video && <LoopVideo name={s.video} eager={i === 0} lite />}
                </span>
                <span className="xcar__gloss" />
                <span className="xcar__shade" />
              </span>
            </figure>
          );
        })}
      </div>

      {/* Flat overlay, outside the 3D stage, so it always draws cleanly over the videos. */}
      <div className="xcar__over">
        {HERO_SLIDES.map((s, i) => (
          <span key={s.key} className={`xcar__phone${s.dash ? ' xcar__phone--dash' : ''}${s.agent ? ' xcar__phone--agent' : ''}${i === active ? ' is-on' : ''}`} aria-hidden="true">
            <span className="xcar__island" />
            {s.dash && <DashPhone on={i === active && seen} />}
            {s.agent && <AgentPhone on={i === active && seen} />}
            {s.video && <LoopVideo name={s.phone} kind="m" lite />}
            <span className="xcar__gloss" />
          </span>
        ))}
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section className="xhero xhero--show" data-chapter="Intro" aria-labelledby="xhero-title">
      <div className="xhero__glow" aria-hidden="true" />
      <div className="xhero__grid" aria-hidden="true" />
      <div className="xhero__in">
        <p className="xhero__eyebrow xin" style={{ '--d': 0 }}>{hero.eyebrow}</p>
        <h1 className="xhero__title" id="xhero-title">
          <span className="xhero__line xhero__line--pre xin" style={{ '--d': 1 }}>{hero.lines[0]}</span>{' '}
          <span className="xhero__line xin" style={{ '--d': 2 }}>{hero.lines[1]} <em>{hero.lines[2]}</em></span>
        </h1>
        <p className="xhero__lede xin" style={{ '--d': 3 }}>{hero.lede}</p>
        <div className="xhero__ctas xin" style={{ '--d': 4 }}>
          <StartButton source="Hero" requirement="Complete business ecosystem" title={<>Let’s build <em>together.</em></>}>{hero.primary}</StartButton>
          <a href="#meet" className="xhero__ghost" data-cursor="hover">{hero.secondary} <Arrow /></a>
        </div>
        <div className="xhero__trust xin" style={{ '--d': 5 }}>
          <span className="xhero__faces" aria-hidden="true">
            {FOUNDERS.map((f) => <img key={f.name} src={f.img} alt="" width="64" height="64" decoding="async" />)}
          </span>
          <span>Trusted by founders at <b>Error Makes Clever</b>, <b>Vista Tech</b>, <b>Saran Castle</b> and more</span>
        </div>
      </div>
      <Showcase />
    </section>
  );
}

function Intro() {
  return (
    <section className="esec eintro" aria-label="About Crewmate">
      <Connector />
      <div className="ewrap ewrap--narrow ecenter">
        <p className="estatement" data-split>
          {hero.sign[0]} <em>{hero.sign[1]}</em>
        </p>
        <div className="ectas" data-rise>
          <StartButton source="Intro" requirement="Complete business ecosystem">{hero.primary}</StartButton>
          <Link to="/work" className="elink" data-cursor="hover">Explore our work <Arrow /></Link>
        </div>
      </div>
      <div className="elogos" aria-label="Businesses we have built for" data-rise>
        <div className="elogos__row">
          {[...logoWall, ...logoWall].map((l, i) => (
            <span key={`${l.id}-${i}`} className={`elogos__tile${l.dark ? ' elogos__tile--dark' : ''}`} aria-hidden={i >= logoWall.length || undefined}>
              <img src={`/logos/${l.id}.webp`} alt={i < logoWall.length ? l.name : ''} loading="lazy" decoding="async" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Chapter 03: introducing Crewmate. */
function Meet() {
  return (
    <section className="esec eidea cm-meet" id="meet" data-chapter="Meet the crew" aria-labelledby="cm-meet-title">
      <div className="eidea__stage">
        <Trail items={TRAIL_TWO} className="etrail--around" />
        <div className="ewrap ewrap--narrow ecenter eidea__head">
          <Label n="03">{intro.label}</Label>
          <h2 className="etitle etitle--xl" id="cm-meet-title" data-split>{intro.title}</h2>
          {intro.body.map((t, i) => <p className="elede" key={i} data-split data-delay={0.1 * (i + 1)}>{t}</p>)}
        </div>
      </div>
      <div className="ewrap cm-philo">
        {intro.capabilities.map((c) => (
          <Link to={c.to} className="cm-philo__item" key={c.key} data-rise data-cursor="hover">
            <span className="cm-philo__top"><Ico name={c.title} /><span>{c.n}</span></span>
            <h3>{c.title}</h3>
            <p>{c.body}</p>
          </Link>
        ))}
      </div>
      <div className="ecenter" data-rise style={{ marginTop: '2.5rem' }}>
        <a href="#crews" className="elink" data-cursor="hover">{intro.cta} <Arrow /></a>
      </div>
    </section>
  );
}

/** Chapter 04: three crews, one mission. A pinned story that switches slides on scroll. */
const SLIDES = [
  ...crews.map((c) => ({ key: c.key, step: c.name, role: `${c.n} / ${c.name}`, head: c.title.replace(/\.$/, ''), lead: c.lead, body: c.body, points: c.points, to: c.to, cta: c.cta })),
  { key: 'connected', step: 'One crew', role: 'All three, together', head: 'One crew. Everything connected', lead: null, body: 'Technology gives the business its foundation, Growth brings the demand and Intelligence removes the effort. Planned together by one crew, they stop being three vendors and become one system that grows your business.', points: [], to: null },
];

function Crews() {
  return (
    <section className="estory xstory" data-story={SLIDES.length} data-chapter="Three crews" style={{ '--n': SLIDES.length }} aria-labelledby="estory-title" id="crews">
      <div className="estory__pin">
        <div className="estory__glow" aria-hidden="true" />

        <header className="xstory__top">
          <p className="xstory__kicker"><span>04</span>What we do</p>
          <h2 id="estory-title" className="esr">What we do: Technology builds the foundation, Growth turns attention into customers and Intelligence makes everyday operations smarter.</h2>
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
              {s.lead && <p className="estory__p xstory__lead">{s.lead}</p>}
              <p className="estory__p">{s.body}</p>
              {s.points.length > 0 && <ul className="estory__pts xstory__pts">{s.points.map((t) => <li key={t}><PiCheckBold aria-hidden="true" />{t}</li>)}</ul>}
              {s.to && <Link to={s.to} className="estory__more" tabIndex={i === 0 ? 0 : -1} data-cursor="hover">{s.cta} <Arrow /></Link>}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

/** Chapter 06: how we work. */
function Process() {
  return (
    <section className="esec esec--paper2 cm-built" data-chapter="How we work" aria-labelledby="cm-built-title">
      <div className="ewrap ewrap--narrow ecenter">
        <Label n="06">{builtAround.label}</Label>
        <h2 className="etitle etitle--xl" id="cm-built-title" data-split>{builtAround.title}</h2>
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
      <div className="ecenter" data-rise style={{ marginTop: '3rem' }}>
        <StartButton source="How we work" requirement="Not sure yet, need guidance">{builtAround.cta}</StartButton>
      </div>
    </section>
  );
}

/** Chapter 08: why Crewmate. */
function Why() {
  return (
    <section className="esec xwhy" data-chapter="Why Crewmate" aria-labelledby="xwhy-title">
      <div className="ewrap">
        <header className="ehead">
          <Label n="08">{why.label}</Label>
          <h2 className="etitle etitle--xl" id="xwhy-title" data-split>{why.title}</h2>
        </header>
        <ol className="xwhy__list">
          {why.points.map((p) => (
            <li className="xwhy__item" key={p.title} data-rise>
              <Ico name={p.title} />
              <h3>{p.title}</h3>
              <p>{p.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** Chapter 07: selected work. Three projects, one from each kind of work we do. */
const caseLink = (p) => { const c = posts.find((x) => x.client === p.id); return c ? `/work/${c.slug}` : '/work'; };

function selectedWork() {
  const aj = projects.find((p) => p.id === 'agneljohn');
  return [
    {
      key: 'agneljohn', to: aj ? caseLink(aj) : '/work', name: 'Agnel John', domain: 'agneljohn.in', video: 'agneljohn', phone: 'agneljohn', tint: '#E4DED2', crews: ['CTO', 'CMO'],
      industry: aj?.category || 'Personal brand · Course', services: workNotes.agneljohn?.services, challenge: workNotes.agneljohn?.challenge, built: workNotes.agneljohn?.built,
    },
    {
      key: 'logicqr', to: '/products', name: 'LogicQR', domain: 'logicqr.com', video: 'logicqr', phone: 'logicqr', tint: '#DCE2FA', crews: ['CTO', 'CMO'],
      industry: 'SaaS · Customer feedback', services: 'Technology · Growth',
      challenge: 'Restaurants, hotels and shops lose the feedback customers never bother to write down.',
      built: 'A QR code and review link for every business, a feedback page with nothing to install and one dashboard for every response.',
    },
    {
      key: 'pookie', to: '/campaigns/pookie-couple', name: 'Pookie Couple', domain: 'pookiecouple.com', img: '/campaigns/pookie/desktop-1000.jpg', phoneImg: '/campaigns/pookie/mobile-480.jpg', tint: '#F8DCE6', crews: ['CMO', 'CTO'],
      industry: 'Campaign · Error Makes Clever', services: 'Growth · Technology',
      challenge: 'Course marketing chases the same people every competitor is already bidding for.',
      built: 'A shareable love-quiz website, a ₹14 Valentine’s workshop and an influencer push, planned and shipped by one crew.',
    },
  ];
}

function Work() {
  const list = selectedWork();
  return (
    <section className="esec ework" data-chapter="Proof of work" aria-labelledby="ework-title">
      <div className="ewrap">
        <header className="ehead ehead--split">
          <div>
            <Label n="07">{proof.label}</Label>
            <h2 className="etitle etitle--xl" id="ework-title" data-split>{proof.title}</h2>
            <p className="elede" data-rise>{proof.body}</p>
          </div>
          <Link to="/work" className="elink" data-cursor="hover" data-rise>{proof.cta} <Arrow /></Link>
        </header>
        <div className="xwork">
          {list.map((p, i) => (
            <Link className={`xwork__item${i === 0 ? ' xwork__item--lead' : ''}`} key={p.key} to={p.to} data-cursor="hover" data-rise style={{ '--tint': p.tint }}>
              <span className="xwork__stage">
                <span className="xwork__frame">
                  <span className="xwork__chrome" aria-hidden="true"><i /><i /><i /><em>{p.domain}</em></span>
                  <span className="xwork__screen">{p.video ? <LoopVideo name={p.video} /> : <img src={p.img} alt="" width="1000" height="625" loading="lazy" decoding="async" />}</span>
                </span>
                <span className="xwork__phone" aria-hidden="true">
                  <span className="xwork__island" />
                  {p.phone ? <LoopVideo name={p.phone} kind="m" /> : <img src={p.phoneImg} alt="" width="686" height="1484" loading="lazy" decoding="async" />}
                </span>
                <span className="xwork__crews">
                  {p.crews.map((c) => { const [col, I] = CREW_TAG[c]; return <i key={c} style={{ '--c': col }}><I />{c}</i>; })}
                </span>
              </span>
              <span className="xwork__info">
                <span className="xwork__top">
                  <span className="ecard__n">( {String(i + 1).padStart(2, '0')} )</span>
                  <b>{p.name}</b>
                  <span className="xwork__go" aria-hidden="true"><Arrow /></span>
                </span>
                <span className="xwork__facts">
                  <span><em>Industry</em>{p.industry}</span>
                  {p.services && <span><em>Services</em>{p.services}</span>}
                </span>
                {p.challenge && <span className="xwork__row"><em>The challenge</em>{p.challenge}</span>}
                {p.built && <span className="xwork__row"><em>What we built</em>{p.built}</span>}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/** The lead form, in the page rather than behind a button. */
const LEAD_POINTS = [
  ['A clear growth plan', 'Tell us where the business is going. We map the website, marketing and automation it needs to get there.'],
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
          <p className="cm-apply__eyebrow">Tell us about your project</p>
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
      <ScreenDrift />
      <LeadBand />
      <FragmentStory />
      <Meet />
      <Crews />
      <OneCrew />
      <Process />
      <Work />
      <Campaign />
      <Why />
      <TrustedBy />
      <Faq items={homeFaqs} n="" label="Good questions" title={<>Before we get to work, <em>here’s what you should know.</em></>} />
      <FinalCta source="Home closing section" n="09" />
    </div>
  );
}

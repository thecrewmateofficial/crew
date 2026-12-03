import { Link } from 'react-router-dom';
import LoopVideo from '../home/LoopVideo';
import { projects } from '../../data/portfolio';
import { posts } from '../../data/blog';
import { logoWall } from '../../data/brand';
import { Label, Display, Arrow, FinalCta, Trail } from '../x/Blocks';
import PageMeta from '../seo/PageMeta';
import PortfolioSchema from '../seo/PortfolioSchema';
import { useEditorial } from '../../lib/editorial';

const caseFor = (id) => posts.find((p) => p.client === id);
const byId = (id) => projects.find((p) => p.id === id);

/** Every project gets a chapter of its own. */
const FEATURED = [
  { id: 'agneljohn', mobile: 'agneljohn', problem: 'A founder who scaled to ₹10 crore, selling his playbook on one page to people who already teach for a living.' },
  { id: 'errormakesclever', mobile: 'errormakesclever', problem: 'Several bootcamps, each with its own student and goal, under one brand.' },
  { id: 'vistatech', mobile: 'vistatech', problem: 'An unusual promise (pay half only after you are placed) that has to feel believable in seconds.' },
  { id: 'narpaviproperties', mobile: 'narpaviproperties', problem: 'Land buyers who need to trust the title before they will even call.' },
  { id: 'insightconsulting', mobile: 'insightconsulting', problem: 'A dry, technical service that stressed business owners must choose quickly.' },
  { id: 'cutscoffeestudio', mobile: 'cutscoffeestudio', problem: 'An editing studio and a course business that had to live under one creator brand.' },
  { id: 'hrlearnershub', mobile: 'hrlearnershub', problem: 'Convincing HR aspirants that a 60-day programme leads to a real job.' },
  { id: 'townscholar', mobile: 'townscholar', problem: 'A creator programme that had to turn a podcast audience into enrolments.' },
  { id: 'sarancastle', mobile: 'sarancastle', problem: 'Custom handmade products, bulk orders and class bookings in one place.' },
];

/* Pictures that write themselves around the page title on load. */
const HERO_TRAIL = [
  { src: '/shots/vistatech-card.webp', l: 4, t: 14, w: 12 },
  { src: '/shots/emc-uiux-mobile.webp', l: 9, t: 46, w: 6, r: '1 / 1', pos: 'center top' },
  { src: '/shots/sarancastle-mobile.webp', l: 3, t: 66, w: 5, r: '402 / 874' },
  { src: '/shots/errormakesclever-card.webp', l: 78, t: 10, w: 13 },
  { src: '/campaigns/pookie/mobile.jpg', l: 90, t: 38, w: 5.5, r: '1 / 1', pos: 'center top' },
  { src: '/shots/narpaviproperties-card.webp', l: 80, t: 62, w: 15 },
  { src: '/shots/agneljohn-card.webp', l: 14, t: 78, w: 11 },
];

function Feature({ f, i }) {
  const p = byId(f.id);
  const cs = caseFor(f.id);
  return (
    <article className={`ewf${i % 2 ? ' is-flip' : ''}`} aria-labelledby={`ewf-${p.id}`}>
      <div className="ewf__media" data-depth={i % 2 ? -0.4 : 0.4}>
        <figure className="ewf__frame">
          <div className="ewf__chrome" aria-hidden="true"><span>{p.domain}</span></div>
          <LoopVideo name={f.id} />
        </figure>
        {f.mobile && <figure className="ewf__phone"><LoopVideo name={f.mobile} kind="m" /></figure>}
      </div>
      <div className="ewf__text">
        <p className="ewf__meta" data-rise><span>( {String(i + 1).padStart(2, '0')} )</span>{p.category} · {p.year}</p>
        <h2 className="ewf__name" id={`ewf-${p.id}`} data-split>{p.name}</h2>
        <p className="ewf__tag" data-rise>{p.tagline}</p>
        <dl className="ewf__rows" data-rise>
          <div><dt>The problem</dt><dd>{f.problem}</dd></div>
          <div><dt>What we built</dt><dd>{p.details[0][1]}</dd></div>
        </dl>
        {p.metrics?.length > 0 && (
          <ul className="ewf__nums" data-rise>
            {p.metrics.slice(0, 3).map(([n, l]) => <li key={l}><b>{n}</b><em>{l}</em></li>)}
          </ul>
        )}
        <p className="ewf__src" data-rise>Figures are published by {p.name} on their own site.</p>
        <div className="ewf__links" data-rise>
          {cs && <Link to={`/work/${cs.slug}`} className="ebtn"><span>Read the case study</span><i className="ebtn__dot" aria-hidden="true"><Arrow /></i></Link>}
          <a href={p.url} target="_blank" rel="noopener noreferrer" className="elink">Visit {p.domain} <Arrow /></a>
        </div>
      </div>
    </article>
  );
}

function Clients() {
  useEditorial();
  return (
    <div id="work" className="e">
      <PageMeta
        path="/work"
        title="Our Projects & Case Studies – Crewmate"
        description="Websites, e-commerce, course platforms and lead-generation sites built for real businesses. Every project is live, with a short case study and a link to the working site."
        socialTitle="Our Work | Crewmate"
      />
      <PortfolioSchema />
      <section className="epage epage--work" data-chapter="Work" aria-labelledby="ework-page-title">
        <Trail items={HERO_TRAIL} className="etrail--page" mode="load" />
        <div className="ewrap ecenter epage__in">
          <Display as="h1" id="ework-page-title" boot className="edisplay--page" lines={['Proof', { t: 'of work.', i: true }]} />
          <p className="elede epage__lede" data-split>
            Real projects for real businesses: edtech, real estate, handmade commerce, consulting and creators. Here is who
            they are, what was in their way and what we built. Every project is live, so you can open it and judge for yourself.
          </p>
        </div>
      </section>

      <div className="elogos elogos--flush" aria-label="Some of our clients" data-rise>
        <div className="elogos__row">
          {[...logoWall, ...logoWall].map((l, i) => (
            <img key={`${l.id}-${i}`} src={`/logos/${l.id}.webp`} alt={i < logoWall.length ? l.name : ''} aria-hidden={i >= logoWall.length || undefined} loading="lazy" decoding="async" />
          ))}
        </div>
      </div>

      <section className="esec ewfs" data-chapter="Projects" aria-label="Our projects">
        <div className="ewrap ewrap--narrow ecenter">
          <Label n="01">Our projects</Label>
          <p className="etitle etitle--xl" data-split>A few of our projects, <em>each a different problem.</em></p>
        </div>
        <div className="ewrap ewfs__list">
          {FEATURED.map((f, i) => <Feature f={f} i={i} key={f.id} />)}
        </div>
      </section>

      <FinalCta source="Work page closing section" n="02" />
    </div>
  );
}

export default Clients;

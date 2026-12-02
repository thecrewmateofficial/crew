import { Link } from 'react-router-dom';
import { Ico } from '../x/icons';
import { servicePages } from '../../data/brand';
import { PillarArt } from '../x/Visuals';
import { Label, Display, StartButton, Faq, FinalCta, Arrow } from '../x/Blocks';
import PageMeta from '../seo/PageMeta';
import { useEditorial } from '../../lib/editorial';

const FIELD = {
  technology: [
    { src: '/shots/emc-fullstack-card.webp', cls: 'a', depth: 1.4 },
    { src: '/shots/vistatech-card.webp', cls: 'b', depth: -1.2 },
    { src: '/shots/errormakesclever-mobile.webp', cls: 'c', depth: 2 },
  ],
  growth: [
    { src: '/shots/insightconsulting-card.webp', cls: 'a', depth: 1.4 },
    { src: '/shots/cutscoffeestudio-card.webp', cls: 'b', depth: -1.2 },
    { src: '/campaigns/pookie/mobile.jpg', cls: 'c', depth: 2 },
  ],
  intelligence: [
    { src: '/shots/sarancastle-card.webp', cls: 'a', depth: 1.4 },
    { src: '/shots/narpaviproperties-card.webp', cls: 'b', depth: -1.2 },
    { src: '/shots/agneljohn-mobile.webp', cls: 'c', depth: 2 },
  ],
};

const ORDER = ['technology', 'growth', 'intelligence'];

/** Shared layout of the three service pages: one page per crew. */
export default function ServicePage({ id }) {
  useEditorial();
  const page = servicePages[id];
  const others = ORDER.filter((k) => k !== id).map((k) => servicePages[k]);

  return (
    <div className={`e cm-svc cm-svc--${id}`}>
      <PageMeta path={page.path} title={`${page.title} | Crewmate`} description={page.description} />

      <section className="epage" data-chapter={page.name} aria-labelledby="cm-svc-title">
        <div className="efield efield--page" aria-hidden="true">
          {FIELD[id].map((m, i) => (
            <span key={i} className={`efield__img efield__img--${m.cls}${m.tile ? ` etile etile--${m.tile}` : ''}`} data-depth={m.depth}>
              {m.src && <img src={m.src} alt="" decoding="async" style={{ objectPosition: 'center top' }} />}
            </span>
          ))}
        </div>
        <div className="ewrap ecenter epage__in">
          <Display as="h1" id="cm-svc-title" boot className="edisplay--page" lines={page.hero} />
          <p className="elede epage__lede" data-split>{page.lede}</p>
          <nav className="ejump" aria-label="On this page" data-rise>
            <a href="#what">What we do</a>
            <a href="#connects">How it connects</a>
            <a href="#questions">Questions</a>
          </nav>
        </div>
      </section>

      <section className="esec" data-chapter="The problem" aria-labelledby="cm-svc-problem">
        <div className="ewrap ewrap--narrow ecenter">
          <Label n="01">The problem</Label>
          <h2 className="etitle etitle--xl" id="cm-svc-problem" data-split>{page.problemTitle}</h2>
          <p className="elede" data-split data-delay="0.1">{page.problemBody}</p>
        </div>
        <div className="cm-showcase" data-inview>
          <div className={`estory__card estory__card--${id}`}><PillarArt kind={id} /></div>
        </div>
      </section>

      <section className="esec esec--paper2 ecaps" id="what" data-chapter="What we do" aria-labelledby="cm-svc-what">
        <div className="ewrap ewrap--narrow ecenter">
          <Label n="02">What we do</Label>
          <h2 className="etitle etitle--xl" id="cm-svc-what" data-split>{page.name === 'Technology' ? 'Everything the foundation needs.' : page.name === 'Growth' ? 'Everything the engine needs.' : 'Everything that should run itself.'}</h2>
        </div>
        <div className="ewrap ecaps__list">
          {page.capabilities.map((c, i) => (
            <article key={c.name} className="ecap" data-rise>
              <span className="ecap__top"><Ico name={c.name} /><span className="ecap__n">{String(i + 1).padStart(2, '0')}</span></span>
              <h3>{c.name}</h3>
              <p>{c.body}</p>
            </article>
          ))}
        </div>
        <div className="ecenter" data-rise style={{ marginTop: '3.5rem' }}>
          <StartButton source={`${page.name} page`} requirement={page.requirement}>Start with {page.name === 'AI & Automation' ? 'AI & automation' : page.name.toLowerCase()}</StartButton>
        </div>
      </section>

      <section className="esec cm-connects" id="connects" data-chapter="How it connects" aria-labelledby="cm-svc-connects">
        <div className="ewrap ewrap--narrow ecenter">
          <Label n="03">How it connects</Label>
          <h2 className="etitle etitle--xl" id="cm-svc-connects" data-split>One of three crews, <em>one system.</em></h2>
          <p className="elede" data-split data-delay="0.1">{page.connects}</p>
        </div>
        <div className="ewrap cm-others">
          {others.map((o) => (
            <Link to={o.path} className="cm-other" key={o.key} data-cursor="hover" data-rise>
              <span className="cm-other__n">( {o.n} )</span>
              <b>{o.name}</b>
              <small>{o.role}</small>
              <span className="cm-other__go">Explore <Arrow /></span>
            </Link>
          ))}
        </div>
      </section>

      <div id="questions"><Faq items={page.faqs} n="04" title={<>Before <em>you ask.</em></>} /></div>
      <FinalCta source={`${page.name} closing section`} n="05" />
    </div>
  );
}

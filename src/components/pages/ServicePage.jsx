import { Link } from 'react-router-dom';
import { Ico } from '../x/icons';
import { servicePages, workNotes } from '../../data/brand';
import { projects } from '../../data/portfolio';
import { posts } from '../../data/blog';
import { PiCheckCircleFill } from 'react-icons/pi';
import { ProductWall, TechBento, Stack } from '../x/TechShowcase';
import { PillarArt } from '../x/Visuals';
import { Label, Display, StartButton, Faq, FinalCta, Arrow } from '../x/Blocks';
import PageMeta from '../seo/PageMeta';
import { useEditorial } from '../../lib/editorial';

const ORDER = ['technology', 'growth', 'intelligence'];
const caseLink = (id) => { const c = posts.find((x) => x.client === id); return c ? `/work/${c.slug}` : '/work'; };

/** Shared layout of the three service pages: one page per crew. */
export default function ServicePage({ id }) {
  useEditorial();
  const page = servicePages[id];
  const others = ORDER.filter((k) => k !== id).map((k) => servicePages[k]);

  return (
    <div className={`e cm-svc cm-svc--${id}`}>
      <PageMeta path={page.path} title={page.seoTitle} description={page.description} keywords={page.seoKeywords} crumb={page.name} />

      <section className="epage" data-chapter={page.name} aria-labelledby="cm-svc-title">
        <div className="ewrap ecenter epage__in">
          <Display as="h1" id="cm-svc-title" boot className="edisplay--page" lines={page.hero} />
          <p className="elede epage__lede" data-split>{page.lede}</p>
          <nav className="ejump" aria-label="On this page" data-rise>
            <a href="#what">What we do</a>
            <a href="#for">Who it’s for</a>
            {page.work.length > 0 && <a href="#work">Work</a>}
            <a href="#questions">Questions</a>
          </nav>
        </div>
      </section>

      <ProductWall kind={id} />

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
          <h2 className="etitle etitle--xl" id="cm-svc-what" data-split>{page.headline}</h2>
        </div>
        {id === 'technology' ? (
          <>
            <TechBento capabilities={page.capabilities} />
            <Stack />
          </>
        ) : (
          <div className="ewrap ecaps__list">
            {page.capabilities.map((c, i) => (
              <article key={c.name} className="ecap" data-rise>
                <span className="ecap__top"><Ico name={c.name} /><span className="ecap__n">{String(i + 1).padStart(2, '0')}</span></span>
                <h3>{c.name}</h3>
                <p>{c.body}</p>
              </article>
            ))}
          </div>
        )}
        <div className="ecenter" data-rise style={{ marginTop: '3.5rem' }}>
          <StartButton source={`${page.name} page`} requirement={page.requirement}>Let’s talk about {page.name === 'AI & Automation' ? 'AI & automation' : page.name.toLowerCase()}</StartButton>
        </div>
      </section>

      <section className="esec xfor" id="for" data-chapter="Who it’s for" aria-labelledby="xfor-title">
        <div className="ewrap xfor__in">
          <div>
            <Label>Who it’s for</Label>
            <h2 className="etitle etitle--xl" id="xfor-title" data-split>Made for businesses <em>like these.</em></h2>
          </div>
          <ul className="xfor__list">
            {page.forWho.map((t) => <li key={t} data-rise><PiCheckCircleFill aria-hidden="true" />{t}</li>)}
          </ul>
        </div>
      </section>

      {page.work.length > 0 && (
        <section className="esec esec--paper2 xsvcwork" id="work" data-chapter="Work" aria-labelledby="xsvcwork-title">
          <div className="ewrap">
            <header className="ehead ehead--split">
              <div>
                <Label>Selected work</Label>
                <h2 className="etitle etitle--xl" id="xsvcwork-title" data-split>Good work speaks. <em>Here’s some of ours.</em></h2>
              </div>
              <Link to="/work" className="elink" data-cursor="hover" data-rise>Explore all projects <Arrow /></Link>
            </header>
            <div className="xsvcwork__grid">
              {page.work.map((id) => projects.find((p) => p.id === id)).filter(Boolean).map((p) => (
                <Link to={caseLink(p.id)} className="xsvcwork__card" key={p.id} data-rise data-cursor="hover">
                  <span className="xsvcwork__img"><img src={`/shots/${p.id}-card.webp`} alt="" loading="lazy" decoding="async" /></span>
                  <b>{p.name}</b>
                  <small>{p.category}</small>
                  {workNotes[p.id] && <span className="xsvcwork__c"><em>The challenge</em>{workNotes[p.id].challenge}</span>}
                  <span className="xsvcwork__go">Read the case study <Arrow /></span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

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

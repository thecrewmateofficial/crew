import { Link } from 'react-router-dom';
import { about, brand, crews, audiences } from '../../data/brand';
import { Label, Display, Arrow, FinalCta, StartButton } from '../x/Blocks';
import PageMeta from '../seo/PageMeta';
import { useEditorial } from '../../lib/editorial';

/** About Crewmate: why it exists, how it thinks, who it is for. */
export default function About() {
  useEditorial();
  return (
    <div className="e cm-about">
      <PageMeta
        path="/about"
        title="About Crewmate | Your CTO, CMO and AI team, one crew"
        description="Crewmate is the CTO, CMO and AI and automation team for businesses across India, working as one crew from Chennai and Trichy. Why we exist, how we work and who we work with."
      />

      <section className="epage" data-chapter="About" aria-labelledby="cm-about-title">
        <div className="ewrap ecenter epage__in">
          <Display as="h1" id="cm-about-title" boot className="edisplay--page" lines={['Your business.', { t: 'Our crew.', i: true }]} />
          <p className="elede epage__lede" data-split>{brand.positioning}. {brand.promise}</p>
        </div>
      </section>

      <section className="esec" data-chapter="Why we exist" aria-labelledby="cm-why">
        <div className="ewrap ewrap--narrow">
          <Label n="01">{about.title}</Label>
          <h2 className="esr" id="cm-why">{about.title}</h2>
          <div className="cm-prose">
            {about.body.map((t, i) => <p key={i} data-split>{t}</p>)}
          </div>
        </div>
      </section>

      <section className="esec esec--paper2" data-chapter="Three crews" aria-labelledby="cm-about-crews">
        <div className="ewrap ewrap--narrow ecenter">
          <Label n="02">Three crews, one mission</Label>
          <h2 className="etitle etitle--xl" id="cm-about-crews" data-split>The people behind <em>the system.</em></h2>
        </div>
        <div className="ewrap cm-others cm-others--three">
          {crews.map((c) => (
            <Link to={c.to} className="cm-other" key={c.key} data-cursor="hover" data-rise>
              <span className="cm-other__n">( {c.n} )</span>
              <b>{c.name}</b>
              <small>{c.role}</small>
              <span className="cm-other__verb">{c.verb}</span>
              <span className="cm-other__go">Explore <Arrow /></span>
            </Link>
          ))}
        </div>
      </section>

      <section className="esec eprocess" data-chapter="How we work" aria-labelledby="cm-about-how">
        <div className="ewrap ewrap--narrow ecenter">
          <Label n="03">How we work</Label>
          <h2 className="etitle etitle--xl" id="cm-about-how" data-split>Four promises <em>we keep.</em></h2>
        </div>
        <div className="ewrap eprinciples">
          {about.principles.map((p) => (
            <div key={p.title} data-rise>
              <h3>{p.title}</h3>
              <p>{p.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="esec cm-who" data-chapter="Who we work with" aria-labelledby="cm-about-who">
        <div className="ewrap">
          <header className="ehead ehead--split">
            <div>
              <Label n="04">Who we work with</Label>
              <h2 className="etitle etitle--xl" id="cm-about-who" data-split>Businesses at every stage, <em>one crew.</em></h2>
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
          <div className="ecenter" data-rise style={{ marginTop: '3.5rem' }}>
            <StartButton source="About page" requirement="Not sure yet, need guidance">Talk to our crew</StartButton>
          </div>
        </div>
      </section>

      <FinalCta source="About closing section" n="05" />
    </div>
  );
}

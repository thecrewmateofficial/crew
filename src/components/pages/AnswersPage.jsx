import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { answerGroups, allAnswers } from '../../data/answers';
import { Label, Display, FinalCta, Arrow } from '../x/Blocks';
import PageMeta from '../seo/PageMeta';
import { SITE_URL } from '../../data/site';
import { useEditorial } from '../../lib/editorial';

/**
 * /answers: the questions people ask search engines and AI assistants, each
 * answered in its first sentence and linked to the page that goes deeper.
 *
 * Every answer is visible on the page (not hidden in an accordion) and the
 * whole set is one FAQPage, so both crawlers and AI engines can lift any
 * passage whole. See src/data/answers.js for the writing rules.
 */
export default function AnswersPage() {
  useEditorial();
  const path = '/answers';
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${SITE_URL}${path}#faq`,
    mainEntity: allAnswers.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a, url: `${SITE_URL}${f.link[0]}` },
    })),
  };

  return (
    <div className="e cm-hub cm-answers">
      <PageMeta
        path={path}
        title="Ask Crewmate: Tech, Marketing & Automation Answers | Crewmate"
        description="Straight answers to what businesses ask Google and AI assistants about websites, software, marketing, funnels, AI automation and outsourcing to India."
        keywords="who can build my website and do marketing, outsource software development India, hire freelance developer, fractional CMO, sales funnel setup, guerrilla marketing Chennai, WhatsApp automation, AI agent for business, Indian agency for Dubai business, what is Crewmate, Crewmate AI"
        crumb="Answers"
      />
      <Helmet><script type="application/ld+json">{JSON.stringify(schema)}</script></Helmet>

      <section className="epage" data-chapter="Answers" aria-labelledby="cm-ans-title">
        <div className="ewrap ecenter epage__in">
          <Display as="h1" id="cm-ans-title" boot className="edisplay--page" lines={['Ask us', { t: 'anything', i: true }]} />
          <p className="elede epage__lede" data-split>The questions businesses ask Google and ChatGPT before they hire anyone, answered straight.</p>
          <nav className="ejump" aria-label="On this page" data-rise>
            {answerGroups.map((g) => <a key={g.key} href={`#${g.key}`}>{g.label}</a>)}
          </nav>
        </div>
      </section>

      {answerGroups.map((g, gi) => (
        <section className={`esec${gi % 2 === 0 ? ' esec--paper2' : ''} ecaps`} id={g.key} key={g.key} data-chapter={g.label} aria-labelledby={`cm-ans-${g.key}`}>
          <div className="ewrap ewrap--narrow ecenter">
            <Label n={String(gi + 1).padStart(2, '0')}>{g.label}</Label>
            <h2 className="etitle etitle--xl" id={`cm-ans-${g.key}`} data-split>{g.title}</h2>
          </div>
          <div className="ewrap ecaps__list">
            {g.items.map((f, i) => (
              <article key={f.q} className="ecap" data-rise>
                <span className="ecap__top"><span className="ecap__n">{String(i + 1).padStart(2, '0')}</span></span>
                <h3>{f.q}</h3>
                <p>{f.a}</p>
                <p><Link to={f.link[0]} className="elink" data-cursor="hover">{f.link[1]} <Arrow /></Link></p>
              </article>
            ))}
          </div>
        </section>
      ))}

      <FinalCta source="Answers closing section" n={String(answerGroups.length + 1).padStart(2, '0')} />
    </div>
  );
}

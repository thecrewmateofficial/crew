import { useRef, useState } from 'react';
import { useIsomorphicLayoutEffect } from '../../lib/useIsomorphicLayoutEffect';
import { useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import gsap from 'gsap';
import PageHero from '../layout/PageHero';
import SocialMeta from '../seo/SocialMeta';
import { policies, contact, SITE_URL } from '../../data/site';
import { usePageMotion } from '../../lib/usePageMotion';

/** Terms, privacy and refund policy — one rail, three panels. */
const Terms = () => {
  const [params, setParams] = useSearchParams();
  const requested = params.get('policy');
  const initial = policies.some((p) => p.id === requested) ? requested : policies[0].id;
  const [active, setActive] = useState(initial);
  const panelRef = useRef(null);

  usePageMotion();

  const policy = policies.find((p) => p.id === active) ?? policies[0];

  useIsomorphicLayoutEffect(() => {
    const el = panelRef.current;
    if (!el) return;
    const anim = gsap.fromTo(
      el.children,
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out', stagger: 0.05, overwrite: true }
    );
    return () => anim.kill();
  }, [active]);

  const select = (id) => {
    setActive(id);
    setParams({ policy: id }, { replace: true });
  };

  return (
    <div>
      <Helmet>
        <link rel="canonical" href={`${SITE_URL}/terms`} />
        <title>Terms, Privacy &amp; Refund Policy | Crewmate</title>
        <meta name="description" content="Crewmate's terms, privacy policy and refund policy: how we work together, what we do with your data, and what happens if a project is called off." />
        <meta name="robots" content="index, follow" />
      </Helmet>
      <SocialMeta
        path="/terms"
        title="Terms, Privacy & Refund Policy | Crewmate"
        description="How we work together, what we do with your information, and what happens if a project is called off."
      />
      <PageHero
        eyebrow="Legal"
        title="The fine print,"
        emphasis="in plain words."
        lede="How we work together, what we do with your information, and what happens if a project is called off."
      />

      <section className="policy">
        <nav className="policy__rail" aria-label="Policies">
          {policies.map((p) => (
            <button
              key={p.id}
              className={`policy__tab${p.id === active ? ' is-active' : ''}`}
              onClick={() => select(p.id)}
              aria-current={p.id === active}
              data-cursor="hover"
            >
              {p.label}
            </button>
          ))}
          <p className="policy__help">
            Questions about any of this?{' '}
            {contact.email
              ? <>Write to <a href={`mailto:${contact.email}`} data-cursor="hover">{contact.email}</a>.</>
              : <><a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" data-cursor="hover">Message us on WhatsApp</a> or call {contact.phone}.</>}
          </p>
        </nav>

        <article className="policy__panel" ref={panelRef} key={policy.id}>
          <h2 className="policy__title">{policy.label}</h2>
          <p className="policy__intro">{policy.intro}</p>
          {policy.blocks.map((b) => (
            <div className="policy__block" key={b.title}>
              <h3>{b.title}</h3>
              <p>{b.body}</p>
            </div>
          ))}
        </article>
      </section>
    </div>
  );
};

export default Terms;

import { Fragment, useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { useLead, leadClick } from '../lead/useLead';
import { contact } from '../../data/site';

export const Arrow = () => (
  <svg className="earrow" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

/** "[ 03 ]  WHAT WE BUILD" chapter label. */
export function Label({ n, children, className = '' }) {
  return (
    <p className={`elabel ${className}`.trim()} data-rise>
      {n && <span className="elabel__n">[&thinsp;{n}&thinsp;]</span>}
      {children && <span className="elabel__t">{children}</span>}
    </p>
  );
}

/**
 * Giant compressed serif, one masked line per entry. `lines` items are
 * strings, or `{ t, i: true }` for an italic line. Spaces between lines keep
 * the text readable as one sentence to crawlers and screen readers.
 */
export function Display({ lines, as: Tag = 'h2', boot = false, className = '', id }) {
  return (
    <Tag className={`edisplay ${className}`.trim()} id={id} data-lines-in={boot ? 'boot' : ''}>
      {lines.map((l, i) => {
        const line = typeof l === 'string' ? { t: l } : l;
        return (
          <Fragment key={i}>
            {i > 0 && ' '}
            <span className="emask"><span className={`eline${line.i ? ' is-i' : ''}`}>{line.t}</span></span>
          </Fragment>
        );
      })}
    </Tag>
  );
}

/** Primary "Start your project" button: opens the enquiry sheet. */
export function StartButton({ source, requirement, title, children = 'Build my business ecosystem', className = '' }) {
  const { openLead } = useLead();
  return (
    <Link
      to="/contact"
      className={`ebtn ${className}`.trim()}
      data-cursor="hover"
      onClick={leadClick(openLead, { source, requirement, title })}
    >
      <span>{children}</span>
      <i className="ebtn__dot" aria-hidden="true"><Arrow /></i>
    </Link>
  );
}

/** One question. The answer slides open (height animates via grid rows). */
function FaqItem({ f, i, open, onToggle }) {
  const id = `efaq-a-${i}`;
  return (
    <div className={`efaq__item${open ? ' is-open' : ''}`} data-rise>
      <h3 className="efaq__h">
        <button type="button" className="efaq__sum" aria-expanded={open} aria-controls={id} onClick={onToggle} data-cursor="hover">
          <span className="efaq__n">{String(i + 1).padStart(2, '0')}</span>
          <span className="efaq__q">{f.q}</span>
          <i aria-hidden="true" />
        </button>
      </h3>
      <div className="efaq__panel" id={id} role="region" aria-hidden={!open}>
        <div><p>{f.a}</p></div>
      </div>
    </div>
  );
}

/** Accordion FAQ that also emits FAQPage structured data. */
export function Faq({ items, n, title, label = 'Questions' }) {
  const [open, setOpen] = useState(-1);
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
  return (
    <section className="esec efaq" data-chapter="Questions" aria-labelledby="efaq-title">
      <Helmet><script type="application/ld+json">{JSON.stringify(schema)}</script></Helmet>
      <div className="ewrap ewrap--narrow">
        <header className="ehead">
          <Label n={n}>{label}</Label>
          <h2 className="etitle" id="efaq-title" data-split>{title}</h2>
        </header>
        <div className="efaq__list">
          {items.map((f, i) => (
            <FaqItem key={f.q} f={f} i={i} open={open === i} onToggle={() => setOpen((o) => (o === i ? -1 : i))} />
          ))}
        </div>
      </div>
    </section>
  );
}

const FINAL_IMAGES = [
  { src: '/shots/vistatech-card.webp', cls: 'a', depth: 1.4 },
  { src: '/shots/sarancastle-card.webp', cls: 'b', depth: -1 },
  { src: '/campaigns/pookie/mobile.jpg', cls: 'c', depth: 2 },
  { src: '/shots/insightconsulting-card.webp', cls: 'd', depth: -1.6 },
];

/** Chapter 09, the invitation: the closing night band on every page. */
export function FinalCta({ source = 'Closing section', n }) {
  return (
    <section className="esec efinal" data-chapter="The invitation" aria-labelledby="efinal-title">
      <div className="efinal__field" aria-hidden="true">
        {FINAL_IMAGES.map((m, i) => (
          <span key={i} className={`efinal__img efinal__img--${m.cls}${m.tile ? ` etile etile--${m.tile}` : ''}`} data-depth={m.depth}>
            {m.src && <img src={m.src} alt="" loading="lazy" decoding="async" />}
          </span>
        ))}
      </div>
      <div className="ewrap efinal__in">
        <Label n={n}>Let’s build something better</Label>
        <Display
          id="efinal-title"
          className="edisplay--final"
          lines={['Your next stage', { t: 'of growth starts', i: true }, 'with the', { t: 'right crew.', i: true }]}
        />
        <p className="elede efinal__lede" data-rise>
          Whether you need better technology, a stronger growth engine or smarter business operations, we’re ready to help
          you make it happen. Let’s talk about what your business needs.
        </p>
        <div className="efinal__ctas" data-rise>
          <StartButton source={source} requirement="Complete business ecosystem" className="ebtn--light" title={<>Tell us about <em>your project.</em></>}>Tell us about your project</StartButton>
          <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" className="elink elink--light" data-cursor="hover">WhatsApp us <Arrow /></a>
        </div>
        <p className="efinal__sign" data-rise>One conversation could change how your business works.</p>
      </div>
    </section>
  );
}

/**
 * Image trail: pictures and colour squares laid along an invisible curve
 * (left / top in %, width in vw). Scrolling reveals them one after another,
 * each arriving from the direction of the one before, as on the reference
 * site. `data-trail` is read by src/lib/editorial.js; "hero" means the home
 * hero's own timeline drives it.
 */
export function Trail({ items, className = '', mode = 'scroll' }) {
  return (
    <div className={`etrail ${className}`.trim()} data-trail={mode} aria-hidden="true">
      {items.map((it, i) => (
        <span
          key={i}
          className={`etrail__item${it.tile ? ` etile etile--${it.tile}` : ''}`}
          style={{ '--l': `${it.l}%`, '--t': `${it.t}%`, '--w': it.w, '--r': it.r || (it.tile ? '4 / 3' : '16 / 10') }}
        >
          {it.src && <img src={it.src} alt="" loading={mode === 'scroll' ? 'lazy' : 'eager'} decoding="async" style={it.pos ? { objectPosition: it.pos } : undefined} />}
        </span>
      ))}
    </div>
  );
}

/** Dot, a line that draws itself as you scroll, dot: the hand-off between chapters. */
export function Connector() {
  return (
    <div className="econnect" data-connector aria-hidden="true">
      <i className="econnect__dot" />
      <span className="econnect__line"><b /></span>
      <i className="econnect__dot" />
    </div>
  );
}

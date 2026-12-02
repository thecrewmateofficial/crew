import { testimonials } from '../../data/testimonials';
import { Label } from './Blocks';

const initials = (name) => name.split(/\s+/).slice(0, 2).map((w) => w[0]).join('').toUpperCase();

/**
 * What clients said, in their own words. Quotes come word for word from
 * src/data/testimonials.js and are never edited here.
 */
export default function Testimonials({ n = '', className = '' }) {
  if (!testimonials.length) return null;
  return (
    <section className={`esec cm-quotes ${className}`.trim()} data-chapter="Client words" aria-labelledby="cm-quotes-title">
      <div className="ewrap">
        <header className="ehead">
          <Label n={n}>In their words</Label>
          <h2 className="etitle etitle--xl" id="cm-quotes-title" data-split>What clients <em>say about the work.</em></h2>
        </header>
        <div className="cm-quotes__grid">
          {testimonials.map((t) => (
            <figure className="cm-quote" key={t.name} data-rise>
              <p className="cm-quote__hl">{t.highlight}</p>
              <blockquote>
                <p>“{t.quote}”</p>
              </blockquote>
              <figcaption>
                <span className="cm-quote__av">
                  {t.image ? <img src={t.image} alt="" width="56" height="56" loading="lazy" decoding="async" /> : <span>{initials(t.name)}</span>}
                </span>
                <span className="cm-quote__who">
                  <b>{t.name}</b>
                  <span>{t.role}</span>
                  {t.context && <small>{t.context}</small>}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

import { useEffect, useRef, useState } from 'react';
import { typewriter } from '../../lib/typewriter';

/**
 * The opening block on every interior page: eyebrow, kinetic headline, lede
 * and an optional actions row. Shares the hero's type scale one step down.
 *
 * The emphasis line types itself out once and then stays put — the home page
 * rotates between endings, but an interior headline is a statement, not a
 * carousel, so the caret retires as soon as the line is written.
 */
export default function PageHero({ eyebrow, title, emphasis, lede, children }) {
  const typeRef = useRef(null);
  const [typed, setTyped] = useState(false);

  useEffect(() => {
    if (!emphasis) return undefined;
    setTyped(false);
    return typewriter(typeRef.current, [emphasis], {
      startDelay: 420,
      onDone: () => setTyped(true),
    });
  }, [emphasis]);

  return (
    <section className="phero">
      <p className="sec-label" data-fade><i />{eyebrow}</p>

      {/* The typed line sits outside `data-split`: SplitType rewrites its
          target into per-character spans and the typewriter rewrites text
          content, so they cannot share a node. The full sentence lives on
          aria-label so screen readers get it in one piece. */}
      <h1 className="phero__title" aria-label={emphasis ? `${title} ${emphasis}` : title}>
        <span className="line" data-split aria-hidden="true">{title}</span>
        {emphasis ? (
          <span className="line" aria-hidden="true">
            <em className={`phero__type${typed ? ' is-typed' : ''}`}>
              {/* present for the prerender, typed in the browser */}
              <span ref={typeRef}>{emphasis}</span>
              <i className="hero__caret" />
            </em>
          </span>
        ) : null}
      </h1>

      {lede ? <p className="phero__lede">{lede}</p> : null}
      {children ? <div className="phero__actions" data-fade>{children}</div> : null}
    </section>
  );
}

import { projects } from '../../data/portfolio';

/**
 * A plain, always-present index of the client work.
 *
 * The rail above it is built by JS into `innerHTML`, and while Google renders
 * JS, a real list of named projects — client, sector, year, what it is, and a
 * link to the live site — is what actually gives the page something to rank for
 * beyond our own brand name. It pairs with the ItemList in PortfolioSchema, and
 * it is genuinely useful to a reader who does not want to open eight previews.
 */
export default function WorkIndex() {
  return (
    <section className="windex" id="work-index">
      <div className="windex__head">
        <p className="sec-label" data-fade><i />Recent work</p>
        <h2 className="windex__title" data-split-words>A few recent projects.</h2>
        <p className="windex__lede" data-fade>
          Each one is live. Open any of them in a new tab.
        </p>
      </div>

      <ol className="windex__list">
        {projects.map((p) => (
          <li className="windex__row" key={p.id} style={{ '--wc': p.accent }}>
            <span className="windex__n">{p.index}</span>

            <div className="windex__main">
              <h3>
                <a href={p.url} target="_blank" rel="noopener noreferrer" data-cursor="enter">{p.name}</a>
              </h3>
              <p className="windex__desc">{p.tagline}</p>
            </div>

            <p className="windex__meta">{p.category}</p>
            <p className="windex__meta windex__meta--year">{p.year}</p>

            <a
              className="windex__visit"
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="live"
              aria-label={`Visit ${p.name} at ${p.domain}`}
            >
              {p.domain}
              <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M5.5 10.5 10.5 5.5M6.2 5.5h4.3v4.3" stroke="currentColor" strokeWidth="1.5"
                      strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </li>
        ))}
      </ol>
    </section>
  );
}

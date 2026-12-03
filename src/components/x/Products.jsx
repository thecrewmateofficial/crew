/**
 * Crewmate's own products, LogicQR and buildfree, and the drifting wall of
 * screens the crew has designed.
 *
 * The product rows use real recordings of each product's live site. The small
 * screens beside them (the QR standee, the forms inbox, the collection table)
 * are drawn in code from each product's own copy and carry sample data only.
 */
import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { PiArrowUpRightBold, PiStarFill, PiCheckCircleFill, PiCopySimpleBold } from 'react-icons/pi';
import LoopVideo from '../home/LoopVideo';
import { Window } from './Mocks';
import { Label, Arrow } from './Blocks';
import { products } from '../../data/products';

/* ---------- Product screens, drawn in code ---------- */

const BF_ROWS = [
  ['Linen shirt', '₹2,400', true, '/product-media/shirt.webp'],
  ['Denim jeans', '₹3,200', true, '/product-media/jeans.webp'],
  ['Houndstooth tote', '₹1,200', false, '/product-media/tote.webp'],
];

/** buildfree: a collection of products and the one link that serves it. */
export function BuildFreeMock() {
  return (
    <div className="mk xbf">
      <header className="mk-head"><b>products</b><span className="mk-chip">Published</span><span className="mk-chip mk-chip--ghost">Sample data</span></header>
      <div className="xbf__table">
        <p className="xbf__th"><span>Photo</span><span>name</span><span>price</span><span>in_stock</span></p>
        {BF_ROWS.map(([n, p, s, img], i) => (
          <p key={n} className="mk-tr xbf__tr" style={{ '--i': i }}>
            <img src={img} alt="" loading="lazy" decoding="async" />
            <b>{n}</b>
            <span>{p}</span>
            <em className={`mk-st mk-st--${s ? 'ok' : 'wait'}`}>{s ? 'Yes' : 'No'}</em>
          </p>
        ))}
      </div>
      <p className="xbf__link"><code>api.buildfree.dev/<b>my-shop</b>/products</code><span><PiCopySimpleBold />Copy</span></p>
    </div>
  );
}

const BF_INBOX = [
  ['E', 'Emma S.', 'Do you ship to Bengaluru?', '2m', true],
  ['D', 'Daniel K.', 'Bulk order for our café, 40 mugs', '1h', true],
  ['A', 'Aiko T.', 'Loved the tote. Restock date?', '3h', false],
];

/** buildfree: form replies landing in one inbox. */
export function BfInbox() {
  return (
    <div className="mk xbfin">
      <header className="mk-head"><b>Inbox</b><span className="mk-chip">contact-form</span></header>
      {BF_INBOX.map(([av, n, m, t, unread], i) => (
        <p key={n} className={`mk-tr xbfin__row${unread ? ' is-new' : ''}`} style={{ '--i': i }}>
          <span className="mk-av">{av}</span>
          <span><b>{n}</b><small>{m}</small></span>
          <em>{t}</em>
        </p>
      ))}
    </div>
  );
}

/* A fixed QR-like pattern: three finder squares and a seeded scatter. */
const QR_N = 21;
const QR_CELLS = (() => {
  const cells = [];
  let s = 7;
  const rnd = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
  const finder = (x, y) => (x < 8 && y < 8) || (x > QR_N - 9 && y < 8) || (x < 8 && y > QR_N - 9);
  for (let y = 0; y < QR_N; y++) for (let x = 0; x < QR_N; x++) if (!finder(x, y) && rnd() > 0.52) cells.push([x, y]);
  return cells;
})();

function QrCode() {
  const F = [[0, 0], [QR_N - 7, 0], [0, QR_N - 7]];
  return (
    <svg viewBox={`-1 -1 ${QR_N + 2} ${QR_N + 2}`} className="xqr__code" aria-hidden="true">
      <rect x="-1" y="-1" width={QR_N + 2} height={QR_N + 2} fill="#fff" />
      {F.map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <rect x={x} y={y} width="7" height="7" fill="#1E1B4B" />
          <rect x={x + 1} y={y + 1} width="5" height="5" fill="#fff" />
          <rect x={x + 2} y={y + 2} width="3" height="3" fill="#4F46E5" />
        </g>
      ))}
      {QR_CELLS.map(([x, y]) => <rect key={`${x}.${y}`} x={x} y={y} width="1" height="1" fill="#1E1B4B" />)}
    </svg>
  );
}

/** LogicQR: the printed standee a café puts on each table. */
export function QrCard() {
  return (
    <div className="mk xqr">
      <p className="xqr__brand"><span>Q</span>Your café</p>
      <QrCode />
      <p className="xqr__ask">Scan to share your feedback</p>
      <p className="xqr__stars">{[0, 1, 2, 3, 4].map((i) => <PiStarFill key={i} />)}</p>
    </div>
  );
}

/** LogicQR: the feedback page a customer sees after scanning. */
export function LqPhone() {
  return (
    <div className="mk xlqp">
      <p className="xlqp__top"><span>Q</span>Your café</p>
      <b className="xlqp__q">How was your visit today?</b>
      <p className="xlqp__stars">{[0, 1, 2, 3, 4].map((i) => <PiStarFill key={i} className={i < 4 ? 'is-on' : undefined} />)}</p>
      <p className="xlqp__tags">{['Food', 'Service', 'Ambience', 'Price'].map((t, i) => <span key={t} className={i < 2 ? 'is-on' : undefined}>{t}</span>)}</p>
      <span className="xlqp__box">The filter coffee was perfect…</span>
      <span className="xlqp__send">Submit feedback</span>
    </div>
  );
}

/** LogicQR: the owner's view of what customers said. */
export function LqDash() {
  const bars = [[5, 64], [4, 22], [3, 8], [2, 4], [1, 2]];
  return (
    <div className="mk xlqd">
      <header className="mk-head"><b>Feedback</b><span className="mk-chip">This week</span><span className="mk-chip mk-chip--ghost">Sample data</span></header>
      <div className="xlqd__grid">
        <div className="xlqd__avg"><b>4.6</b><span>{[0, 1, 2, 3, 4].map((i) => <PiStarFill key={i} />)}</span><small>average rating</small></div>
        <div className="xlqd__bars">
          {bars.map(([s, w], i) => <p key={s} style={{ '--w': `${w}%`, '--i': i }}><small>{s}</small><i /></p>)}
        </div>
      </div>
      <p className="mk-tr xlqd__row" style={{ '--i': 0 }}><span className="xlqd__av">A</span><span><b>Table 4</b><small>Great coffee, quick service</small></span><em className="mk-st mk-st--ok">5 ★</em></p>
      <p className="mk-tr xlqd__row" style={{ '--i': 1 }}><span className="xlqd__av xlqd__av--b">R</span><span><b>Bill #2291</b><small>Music a bit loud in the evening</small></span><em className="mk-st mk-st--wait">3 ★</em></p>
    </div>
  );
}

const SIDE = { logicqr: QrCard, buildfree: BfInbox };

/** One product: its live site playing, its phone view and one small screen. */
export function ProductRow({ p, i, more = false }) {
  const Small = SIDE[p.key];
  return (
    <article className={`xprod__row${i % 2 ? ' is-flip' : ''}`} id={p.key} aria-labelledby={`xprod-${p.key}`}>
      <div className={`xprod__stage xprod__stage--${p.key}`} aria-hidden="true">
        <div className="xprod__win" data-depth="0.25"><Window url={p.host}><LoopVideo name={p.key} /></Window></div>
        <div className="xprod__phone" data-depth="0.9"><LoopVideo name={p.key} kind="m" /></div>
        <div className="xprod__small" data-depth="-0.7"><Small /></div>
      </div>
      <div className="xprod__txt">
        <p className="xprod__kind" data-rise>{String(i + 1).padStart(2, '0')} / {p.kind}</p>
        <h3 className="xprod__name" id={`xprod-${p.key}`} data-rise>{p.name}</h3>
        <p className="xprod__line" data-rise>{p.line}</p>
        <p className="xprod__body" data-rise>{p.body}</p>
        <ul className="xprod__pts" data-rise>{p.points.map((t) => <li key={t}><PiCheckCircleFill aria-hidden="true" />{t}</li>)}</ul>
        <p className="xprod__links" data-rise>
          <a href={p.url} target="_blank" rel="noopener noreferrer" className="xprod__visit" data-cursor="hover">Visit {p.host} <PiArrowUpRightBold aria-hidden="true" /></a>
          {more && <Link to={`/products#${p.key}`} className="elink" data-cursor="hover">How it works <Arrow /></Link>}
        </p>
      </div>
    </article>
  );
}

/** Home: the products the crew builds and runs for itself. */
export function ProductsBand({ n }) {
  return (
    <section className="esec xprod" data-chapter="Our products" aria-labelledby="xprod-title">
      <div className="ewrap ewrap--narrow ecenter">
        <Label n={n}>Our own products</Label>
        <h2 className="etitle etitle--xl" id="xprod-title" data-split>We build for clients. <em>We also run our own.</em></h2>
        <p className="elede" data-split data-delay="0.1">Two products, designed, built and marketed by the same crew that works on your business.</p>
      </div>
      <div className="ewrap xprod__list">
        {products.map((p, i) => <ProductRow key={p.key} p={p} i={i} more />)}
      </div>
    </section>
  );
}

/* ---------- Screens in motion ---------- */

/* Every tile is a short, light recording of a live site (public/drift). */
const ROWS = [
  { dir: 1, kind: 'd', items: ['agneljohn', 'bfsaas', 'errormakesclever', 'vistatech', 'narpaviproperties', 'logicqr'] },
  { dir: -1, kind: 'm', items: ['agneljohn', 'bfsaas', 'vistatech', 'cutscoffeestudio', 'hrlearnershub', 'errormakesclever', 'insightconsulting', 'narpaviproperties', 'townscholar', 'logicqr', 'sarancastle'] },
  { dir: 1, kind: 'd', items: ['insightconsulting', 'cutscoffeestudio', 'bfsaas', 'townscholar', 'hrlearnershub', 'sarancastle'] },
];

function Tile({ name, kind }) {
  return (
    <span className={`xdrift__tile xdrift__tile--${kind}`}>
      {kind === 'd' && <span className="xdrift__bar"><i /><i /><i /></span>}
      <video data-src={`/drift/${name}-${kind}.mp4`} data-poster={`/drift/${name}-${kind}.jpg`} muted loop playsInline preload="none" />
    </span>
  );
}

/**
 * Recordings of live sites, tilted in space and flying past in rows. Each
 * row loops on its own and also slides with the page, so scrolling speeds the
 * wall up in alternate directions. A clip loads the first time its tile comes
 * into view and pauses whenever it leaves, so only what is seen is decoded.
 */
export function ScreenDrift() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const vids = [...el.querySelectorAll('video[data-src]')];
    const io = new IntersectionObserver((entries) => {
      entries.forEach(({ target: v, isIntersecting }) => {
        if (isIntersecting) {
          if (!v.src) { v.src = v.dataset.src; v.playbackRate = 0.6; v.defaultPlaybackRate = 0.6; }
          if (!reduced) v.play().catch(() => {});
        } else if (!v.paused) v.pause();
      });
    }, { rootMargin: '100px' });
    vids.forEach((v) => io.observe(v));
    // Posters load as the section nears the screen, not with the first paint.
    const near = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      vids.forEach((v) => { v.poster = v.dataset.poster; });
      near.disconnect();
    }, { rootMargin: '1400px 0px' });
    near.observe(el);
    if (reduced) return () => { io.disconnect(); near.disconnect(); };
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const p = (window.innerHeight - r.top) / (window.innerHeight + r.height);
      el.style.setProperty('--sx', Math.min(1.2, Math.max(-0.2, p)).toFixed(4));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { io.disconnect(); near.disconnect(); window.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf); };
  }, []);
  return (
    <section className="xdrift" ref={ref} data-chapter="Screens in motion" aria-labelledby="xdrift-title">
      <div className="ewrap ewrap--narrow ecenter xdrift__head">
        <Label>Screens we have shipped</Label>
        <h2 className="etitle etitle--xl" id="xdrift-title" data-split>Websites, platforms, products. <em>All in motion.</em></h2>
      </div>
      <div className="xdrift__space" aria-hidden="true">
        <div className="xdrift__plane">
          {ROWS.map((row, r) => (
            <div key={r} className={`xdrift__row xdrift__row--${r}${row.dir < 0 ? ' is-rev' : ''}`}>
              <div className="xdrift__track" style={{ '--dur': `${160 + r * 30}s` }}>
                {[...row.items, ...row.items].map((name, i) => <Tile key={i} name={name} kind={row.kind} />)}
              </div>
            </div>
          ))}
        </div>
      </div>
      <p className="xdrift__note"><Link to="/work" className="elink" data-cursor="hover">See a few of our projects <Arrow /></Link></p>
    </section>
  );
}

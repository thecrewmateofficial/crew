import { Fragment, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import SocialMeta from '../seo/SocialMeta';
import LoopVideo from '../home/LoopVideo';
import { projects } from '../../data/portfolio';
import { logoSrc } from '../../data/brand';
import { SITE_URL } from '../../data/site';
import { usePageMotion } from '../../lib/usePageMotion';
import { posts, guides, postBySlug, guideBySlug, postPath } from '../../data/blog';

const ORIGIN = SITE_URL;

/** Where the links inside a case study's text point on this site. */
const localTo = (to) => {
  if (to === '/client') return '/work';
  if (to === '/service') return '/technology';
  const m = to.match(/^\/blog\/(.+)$/);
  if (m) return postBySlug(m[1]) ? `/work/${m[1]}` : guideBySlug(m[1]) ? `/blog/${m[1]}` : null;
  return to;
};

/** Turns "[label](/path)" inside post text into router links. */
function Rich({ text }) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g);
  return parts.map((part, i) => {
    const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (!m) return <Fragment key={i}>{part}</Fragment>;
    if (/^https?:/.test(m[2])) return <a key={i} href={m[2]} target="_blank" rel="noopener noreferrer">{m[1]}</a>;
    const to = localTo(m[2]);
    return to ? <Link key={i} to={to}>{m[1]}</Link> : <Fragment key={i}>{m[1]}</Fragment>;
  });
}

const HERO_VIDEO = ['vistatech', 'cutscoffeestudio', 'errormakesclever', 'insightconsulting', 'narpaviproperties', 'sarancastle'];
const kindOf = (p) => (p.clientUrl ? 'case' : 'guide');
const fmtDate = (d) => {
  const [y, m, day] = d.split('-').map(Number);
  return `${day} ${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][m - 1]} ${y}`;
};
const slugify = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

export function PostCard({ p, big = false, i = 0 }) {
  return (
    <Link to={postPath(p)} className={`v7card${big ? ' v7card--big' : ''}`} style={{ '--i': i }} data-cursor="enter">
      <span className="v7card__media">
        <img src={`/shots/${p.shot}-card.webp`} alt="" width="1280" height="800" loading="lazy" decoding="async" />
        <span className="v7card__kind">{kindOf(p) === 'case' ? 'Case study' : 'Guide'}</span>
      </span>
      <span className="v7card__meta">{p.clientName ? <b>{p.clientName}</b> : <b>Crewmate guide</b>}<span>{p.read} read</span></span>
      <span className="v7card__title">{p.title}</span>
      {big && <span className="v7card__desc">{p.description}</span>}
      <span className="v7card__more" aria-hidden="true">Read <i>→</i></span>
    </Link>
  );
}

function useReading(ids) {
  const bar = useRef(null);
  const [active, setActive] = useState(null);
  useEffect(() => {
    let raf = 0;
    const tick = () => {
      raf = 0;
      const body = document.querySelector('.v7post__body');
      if (!body || !bar.current) return;
      const r = body.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - window.innerHeight * 0.6)));
      bar.current.style.transform = `scaleX(${p})`;
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(tick); };
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    tick();
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); });
    }, { rootMargin: '-20% 0px -70% 0px' });
    ids.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => { window.removeEventListener('scroll', on); window.removeEventListener('resize', on); cancelAnimationFrame(raf); io.disconnect(); };
  }, [ids]);
  return { bar, active };
}

export function BlogPost({ kind = 'case' }) {
  const { slug } = useParams();
  const post = kind === 'guide' ? guideBySlug(slug) : postBySlug(slug);
  usePageMotion(undefined, [slug]);
  const toc = useMemo(() => (post ? post.blocks.filter((b) => b[0] === 'h2').map((b) => [slugify(b[1]), b[1]]) : []), [post]);
  const ids = useMemo(() => toc.map(([id]) => id), [toc]);
  const { bar, active } = useReading(ids);

  if (!post) {
    return (
      <section className="v3sec"><div className="v2wrap"><h1 className="v3title">Post not found.</h1><p className="v3lede"><Link to="/work">Back to our work</Link></p></div></section>
    );
  }
  const isCase = Boolean(post.clientUrl);
  const project = isCase ? projects.find((p) => p.id === post.client) : null;
  const pool = isCase ? posts : guides;
  const related = [
    ...pool.filter((p) => p.slug !== post.slug && p.category === post.category),
    ...pool.filter((p) => p.slug !== post.slug && p.category !== post.category),
  ].slice(0, 3);
  const url = `${ORIGIN}${postPath(post)}`;
  const schema = [
    {
      '@context': 'https://schema.org', '@type': 'Article', headline: post.title, description: post.description,
      datePublished: post.date, dateModified: post.date, image: `${ORIGIN}/shots/${post.shot}-card.webp`, mainEntityOfPage: url,
      keywords: post.keyword,
      author: { '@type': 'Organization', name: 'Crewmate', url: ORIGIN },
      publisher: { '@type': 'Organization', name: 'Crewmate', url: ORIGIN, logo: { '@type': 'ImageObject', url: `${ORIGIN}/favicon.svg` } },
      ...(isCase ? {
        about: {
          '@type': 'Organization', name: post.clientName, url: post.clientUrl, sameAs: [post.clientUrl],
          ...(project?.founder?.name && project.founder.name !== post.clientName ? { founder: { '@type': 'Person', name: project.founder.name } } : {}),
        },
        mentions: project?.founder?.name && project.founder.name !== post.clientName ? [{ '@type': 'Person', name: project.founder.name, jobTitle: project.founder.role }] : undefined,
      } : {}),
    },
    ...(isCase ? [{
      '@context': 'https://schema.org', '@type': 'WebSite', name: post.clientName, url: post.clientUrl,
      creator: { '@type': 'Organization', name: 'Crewmate', url: ORIGIN },
      ...(project?.description ? { description: project.description } : {}),
    }] : []),
    {
      '@context': 'https://schema.org', '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${ORIGIN}/` },
        isCase
          ? { '@type': 'ListItem', position: 2, name: 'Our Work', item: `${ORIGIN}/work` }
          : { '@type': 'ListItem', position: 2, name: 'Insights', item: `${ORIGIN}/blog` },
        { '@type': 'ListItem', position: 3, name: post.title, item: url },
      ],
    },
  ];

  return (
    <article className="v7post">
      <Helmet>
        <link rel="canonical" href={url} />
        <title>{`${post.title} | Crewmate`}</title>
        <meta name="description" content={post.description} />
        <meta name="keywords" content={post.keyword} />
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
      </Helmet>
      <SocialMeta path={postPath(post)} image="work" title={post.title} description={post.description} />
      <div className="v7progress" aria-hidden="true"><span ref={bar} /></div>

      <header className={`v7head${isCase ? ' v7head--case' : ''}`}>
        <div className="v2wrap v7head__grid">
          <div className="v7head__text">
            <nav className="v7crumbs" aria-label="Breadcrumb"><Link to="/">Home</Link><span>/</span>{isCase ? <Link to="/work">Our Work</Link> : <Link to="/blog">Insights</Link>}<span>/</span><span>{isCase ? 'Case study' : 'Guide'}</span></nav>
            <h1 className="v7head__title">{post.title}</h1>
            <p className="v7head__lede">{post.description}</p>
            <p className="v7head__meta"><span>{fmtDate(post.date)}</span><span>{post.read} read</span><span>By Crewmate</span></p>
          </div>
          <figure className="v7head__media">
            <div className="v7head__frame"><div className="v6chrome"><span>{isCase ? post.clientUrl.replace(/^https?:\/\//, '').replace(/\/$/, '') : 'crewmate.in/blog'}</span></div>
              {isCase && HERO_VIDEO.includes(post.client)
                ? <LoopVideo name={post.client} eager />
                : <img src={`/shots/${post.shot}-card.webp`} alt={isCase ? `${post.clientName} website homepage, designed and built by Crewmate` : post.title} width="1280" height="800" />}
            </div>
          </figure>
        </div>
      </header>

      <div className="v2wrap v7post__layout">
        <aside className="v7toc" aria-label="On this page">
          <p className="v7side__h">On this page</p>
          <ol>{toc.map(([id, t]) => <li key={id}><a href={`#${id}`} className={active === id ? 'is-on' : undefined}>{t}</a></li>)}</ol>
        </aside>

        <div className="v7post__body v3prose">
          {post.blocks.map((b, i) => {
            const [type, a, c] = b;
            if (type === 'h2') return <h2 key={i} id={slugify(a)}>{a}</h2>;
            if (type === 'p') return <p key={i} className={i === 0 ? 'v7drop' : undefined}><Rich text={a} /></p>;
            if (type === 'ul') return <ul key={i}>{a.map((li) => <li key={li}><Rich text={li} /></li>)}</ul>;
            if (type === 'quote') return <blockquote key={i} className="v7quote"><p>{a}</p></blockquote>;
            if (type === 'img') return <figure key={i} className="v7fig"><img src={`/shots/${a}-card.webp`} alt={c} width="1280" height="800" loading="lazy" decoding="async" /><figcaption>{c}</figcaption></figure>;
            if (type === 'imgm') return <figure key={i} className="v6article__phone"><div className="v6phone"><img src={`/shots/${a}-mobile.webp`} alt={c} width="402" height="874" loading="lazy" decoding="async" /></div><figcaption>{c}</figcaption></figure>;
            if (type === 'cta') return (
              <aside className="v7cta" key={i}>
                <p><Rich text={a} /></p>
                <Link to="/contact" className="v6btn">Tell us what you need</Link>
              </aside>
            );
            return null;
          })}
        </div>

        <aside className="v7side">
          {project ? (
            <div className="v7facts">
              {logoSrc(project.id) && <img className="v7facts__logo" src={logoSrc(project.id)} alt={`${project.name} logo`} width="120" height="60" loading="lazy" />}
              <p className="v7side__h">Client facts</p>
              <dl>
                <div><dt>Client</dt><dd>{project.name}</dd></div>
                <div><dt>Industry</dt><dd>{project.category}</dd></div>
                {project.details?.filter(([k]) => k !== 'Status').map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
                <div><dt>Year</dt><dd>{project.year}</dd></div>
              </dl>
              <a className="v6btn v7facts__live" href={post.clientUrl} target="_blank" rel="noopener noreferrer">Visit live site <span aria-hidden="true">↗</span></a>
              <Link className="v6link" to="/work">All client work</Link>
            </div>
          ) : (
            <div className="v7facts v7facts--guide">
              <p className="v7side__h">Need this done for you?</p>
              <p>Our crew plans, builds and runs the technology and growth behind businesses across India. Tell us where yours is going.</p>
              <Link className="v6btn" to="/contact">Tell us what you need</Link>
            </div>
          )}
        </aside>
      </div>

      <section className="v7related">
        <div className="v2wrap">
          <div className="v7related__top"><h2>{isCase ? 'More of our work' : 'More insights'}</h2><Link className="v6link" to={isCase ? '/work' : '/blog'}>{isCase ? 'All our work →' : 'All insights →'}</Link></div>
          <div className="v7grid">{related.map((p, i) => <PostCard p={p} key={p.slug} i={i} />)}</div>
        </div>
      </section>
      <section className="v3sec">
        <div className="v2wrap" style={{ textAlign: 'center' }}>
          <h2 className="v3title">Your business has a vision.<br />Let’s build the systems behind it.</h2>
          <p className="v3lede" style={{ marginInline: 'auto' }}>Tell us about your business. We will come back with a straight answer and a written scope.</p>
          <p style={{ marginTop: '1.6rem' }}><Link to="/contact" className="v6btn">Talk to our crew</Link></p>
        </div>
      </section>
    </article>
  );
}

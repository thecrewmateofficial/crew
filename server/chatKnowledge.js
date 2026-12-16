/**
 * Everything the chatbot knows, gathered from the site's own data files.
 *
 * Nothing here is written twice: the services, funnels, locations, industries,
 * answers, guides, products and roles are read from the same files that build
 * the pages, so the bot can never contradict the website. Hand-written extras
 * (pricing, contact, policies) live in src/data/chatbot.js.
 *
 * Each entry: { id, topic, q, alt?, a, keywords?, link?: [to, label], lead? }
 * `topic` is what the admin dashboard records as the visitor's interest.
 */
import { solutions } from '../src/data/solutions.js';
import { funnels } from '../src/data/funnels.js';
import { markets, marketLabel } from '../src/data/markets.js';
import { industries } from '../src/data/industries.js';
import { answerGroups } from '../src/data/answers.js';
import { techGuides } from '../src/data/blogTech.js';
import { products } from '../src/data/products.js';
import { jobs } from '../src/data/careers.js';
import { crews } from '../src/data/brand.js';
import { chatbotEntries } from '../src/data/chatbot.js';

/* "SEO and AI search" stays as it is; "Sales funnel setup" becomes "sales funnel setup" mid-sentence. */
const lowerFirst = (t) => (/^[A-Z]{2}/.test(t) ? t : t.charAt(0).toLowerCase() + t.slice(1));

const firstSentences = (text, n = 2) => (String(text || '').match(/[^.!?]+[.!?]+/g) || [text]).slice(0, n).join(' ').trim();

export function buildKnowledge() {
  const out = [...chatbotEntries];

  for (const c of crews) {
    out.push({
      id: `crew-${c.key}`, topic: c.name,
      q: `${c.role}: what does the ${c.name} crew do?`,
      alt: [`${c.name} services`, c.verb],
      a: `${c.lead} ${c.body} That covers: ${c.points.join(', ').toLowerCase()}.`,
      keywords: c.points.join(' '),
      link: [c.to, `Explore ${c.name}`],
    });
  }

  for (const s of solutions) {
    const to = `/solutions/${s.slug}`;
    out.push({
      id: `sol-${s.slug}`, topic: s.name,
      q: `Do you offer ${lowerFirst(s.name)}?`,
      alt: [s.name, s.seoTitle.replace(/\s*\|.*$/, ''), s.lede],
      a: `${s.description} ${firstSentences(s.intro, 1)}`,
      keywords: s.keywords,
      link: [to, s.name],
      lead: true,
    });
    out.push({
      id: `sol-${s.slug}-who`, topic: s.name,
      q: `Who is ${lowerFirst(s.name)} for?`,
      a: `It suits ${s.who.map((w) => w.charAt(0).toLowerCase() + w.slice(1)).join('; ')}.`,
      link: [to, s.name],
    });
    s.faqs.forEach((f, i) => out.push({ id: `sol-${s.slug}-faq${i}`, topic: s.name, q: f.q, a: f.a, keywords: s.name, link: [to, s.name] }));
  }

  for (const f of funnels) {
    const to = `/funnels/${f.slug}`;
    out.push({
      id: `fun-${f.slug}`, topic: f.name,
      q: `Can you build a sales funnel for ${lowerFirst(f.short)}?`,
      alt: [f.name, f.seoTitle.replace(/\s*\|.*$/, '')],
      a: `${f.description} The stages: ${f.included.map((x) => x.title.replace(/^Hook: /, '')).join(' → ')}.`,
      keywords: f.keywords,
      link: [to, f.name],
      lead: true,
    });
    f.faqs.forEach((x, i) => out.push({ id: `fun-${f.slug}-faq${i}`, topic: f.name, q: x.q, a: x.a, keywords: `funnel ${f.short}`, link: [to, f.name] }));
  }

  for (const m of markets) {
    const to = `/locations/${m.slug}`;
    const label = marketLabel(m);
    const status = m.presence === 'home' ? 'Crewmate is based here.' : m.presence === 'clients' ? 'We already work with clients here.' : 'We serve this market remotely from Chennai, and say so plainly rather than claiming a local office.';
    out.push({
      id: `mkt-${m.slug}`, topic: `Location: ${label}`,
      q: `Do you work with businesses in ${label}?`,
      alt: [`${label} company`, `agency in ${label}`, `developer in ${label}`, `marketing in ${label}`, m.region, m.country],
      a: `Yes. ${status} ${m.description} ${m.working.map(([k, v]) => `${k}: ${v}`).join(' ')}`,
      keywords: m.keywords,
      link: [to, `Crewmate for ${label}`],
      lead: true,
    });
    m.faqs.forEach((x, i) => out.push({ id: `mkt-${m.slug}-faq${i}`, topic: `Location: ${label}`, q: x.q, a: x.a, keywords: `${label} ${m.country}`, link: [to, label] }));
  }

  for (const ind of industries) {
    const to = `/industries/${ind.slug}`;
    out.push({ id: `ind-${ind.slug}`, topic: ind.name, q: `Do you work with ${lowerFirst(ind.name)} businesses?`, alt: [ind.name], a: ind.description, keywords: ind.keywords, link: [to, ind.name] });
    ind.faqs.forEach((x, i) => out.push({ id: `ind-${ind.slug}-faq${i}`, topic: ind.name, q: x.q, a: x.a, keywords: ind.name, link: [to, ind.name] }));
  }

  answerGroups.forEach((g) => g.items.forEach((x, i) => out.push({ id: `ans-${g.key}-${i}`, topic: g.title, q: x.q, a: x.a, link: [x.link[0], x.link[1]] })));

  for (const g of techGuides) {
    out.push({ id: `guide-${g.slug}`, topic: 'Guides', q: g.title, alt: [g.keyword], a: g.description, link: [`/blog/${g.slug}`, 'Read the guide'] });
  }

  for (const p of products) {
    out.push({ id: `prod-${p.key}`, topic: 'Products', q: `What is ${p.name}?`, alt: [p.kind, `${p.name} product`], a: `${p.body} It is one of Crewmate’s own products (${p.host}).`, keywords: [...p.points, ...p.forWho].join(' '), link: ['/products', 'Our products'] });
  }
  out.push({ id: 'prod-all', topic: 'Products', q: 'Does Crewmate have its own products?', alt: ['your products', 'saas products'], a: `Yes: ${products.map((p) => `${p.name} (${p.kind.toLowerCase()})`).join(' and ')}.`, link: ['/products', 'Our products'] });

  out.push({
    id: 'careers', topic: 'Careers',
    q: 'Are you hiring? Do you have job openings?',
    alt: ['are you hiring', 'careers', 'job vacancy', 'internship', 'can i join crewmate', 'apply for job', 'work at crewmate'],
    a: `We are hiring for: ${jobs.map((j) => j.title).join(', ')}. You can apply with your CV on the careers page.`,
    link: ['/careers', 'Open roles'],
  });

  return out;
}

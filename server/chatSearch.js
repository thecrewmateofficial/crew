/**
 * The chatbot's search engine. No AI service: plain information retrieval.
 *
 * A question is turned into tokens (lower case, stop words out, a light
 * stemmer, synonyms folded together, typos corrected against the knowledge
 * base's own vocabulary), then every knowledge entry is scored with BM25, the
 * ranking function classic search engines use. An entry only counts as an
 * answer when enough of the question's words actually appear in it, so the
 * bot says "I'm not sure" instead of answering the wrong question.
 *
 * Runs unchanged in Cloudflare Workers, Node and the browser.
 */

const STOP = new Set(`a an the and or but if then than so to of in on at by for from with without into onto about as is are was were be been being am do does did doing have has had having i me my mine we our ours you your yours he she it its they them their this that these those there here what which who whom whose when where why how can could would should will shall may might must just also very really please pls plz kindly want wanna need needs like get got give tell know let lets make any some all more most much many one ok okay yes no not hi hello hey thanks thank anything something someone way ways u r ur ya yeah im dont cant wont also still bro sir madam`.split(/\s+/));

/* Phrases first, so "how much" and "search engine" survive as one idea. */
const PHRASES = [
  [/\bhow much\b/g, ' price '], [/\bwhat (?:does|do) it cost\b/g, ' price '],
  [/\bsearch engines?\b/g, ' seo '], [/\bgoogle rank\w*\b/g, ' seo '], [/\bai search\b/g, ' geo '],
  [/\bartificial intelligence\b/g, ' ai '], [/\bmachine learning\b/g, ' ai '],
  [/\bsocial media\b/g, ' social '], [/\bonline (?:store|shop)\b/g, ' ecommerce '], [/\be-?commerce\b/g, ' ecommerce '],
  [/\bmobile apps?\b/g, ' app '], [/\bweb ?sites?\b/g, ' website '], [/\bweb pages?\b/g, ' website '], [/\blanding pages?\b/g, ' landing '],
  [/\bunited states\b/g, ' usa '], [/\bunited kingdom\b/g, ' uk '], [/\bnew zealand\b/g, ' nz '], [/\babu dhabi\b/g, ' abudhabi '],
  [/\bsaudi arabia\b/g, ' saudi '], [/\bdelhi ncr\b/g, ' delhi '], [/\btamil ?nadu\b/g, ' tamilnadu '],
  [/\bmarketing (?:head|director|lead|manager)\b/g, ' cmo '], [/\bchief marketing officer\b/g, ' cmo '],
  [/\bchief technology officer\b/g, ' cto '], [/\bsales funnels?\b/g, ' funnel '],
  [/\bwhite[ -]label\w*\b/g, ' whitelabel '], [/\bguerr?ill?a\b/g, ' guerrilla '], [/\bout of the box\b/g, ' unconventional '],
  [/\bget in touch\b/g, ' contact '], [/\bcall back\b/g, ' contact '],
];

/* Word -> the word it should count as. */
const SYN = {
  cost: 'price', costs: 'price', pricing: 'price', prices: 'price', charge: 'price', charges: 'price', fee: 'price', fees: 'price',
  rate: 'price', rates: 'price', budget: 'price', expensive: 'price', cheap: 'price', affordable: 'price', quote: 'price', quotation: 'price', package: 'price', packages: 'price',
  site: 'website', webpage: 'website', webdesign: 'website', wordpress: 'website',
  apps: 'app', application: 'app', applications: 'app', android: 'app', ios: 'app', iphone: 'app',
  ranking: 'seo', rankings: 'seo', rank: 'seo', organic: 'seo', aeo: 'geo', chatgpt: 'geo', gemini: 'geo', perplexity: 'geo',
  ads: 'ad', advert: 'ad', adverts: 'ad', advertising: 'ad', advertise: 'ad', ppc: 'ad', adwords: 'ad', campaign: 'campaign', campaigns: 'campaign',
  facebook: 'meta', instagram: 'meta', insta: 'meta', fb: 'meta', reels: 'meta',
  wa: 'whatsapp', whatsap: 'whatsapp', watsapp: 'whatsapp',
  bot: 'chatbot', bots: 'chatbot', chatbots: 'chatbot', agent: 'agent', agents: 'agent',
  automate: 'automation', automated: 'automation', automating: 'automation', automatic: 'automation', workflow: 'automation', workflows: 'automation', zapier: 'automation', n8n: 'automation',
  developers: 'developer', programmer: 'developer', programmers: 'developer', coder: 'developer', coders: 'developer', dev: 'developer', devs: 'developer', engineer: 'developer', engineers: 'developer',
  marketer: 'marketing', marketers: 'marketing', market: 'marketing', promote: 'marketing', promotion: 'marketing', digital: 'digital',
  freelancer: 'freelance', freelancers: 'freelance', freelancing: 'freelance',
  outsource: 'outsourcing', outsourced: 'outsourcing', offshore: 'outsourcing',
  job: 'career', jobs: 'career', careers: 'career', vacancy: 'career', vacancies: 'career', opening: 'career', openings: 'career', internship: 'career', intern: 'career', salary: 'career', resume: 'career', cv: 'career',
  uae: 'dubai', emirates: 'dubai', sharjah: 'dubai', ksa: 'saudi', riyadh: 'saudi', jeddah: 'saudi', doha: 'qatar', muscat: 'oman', manama: 'bahrain',
  america: 'usa', american: 'usa', usa: 'usa', britain: 'uk', england: 'uk', london: 'uk', british: 'uk', sg: 'singapore', kl: 'malaysia',
  sydney: 'australia', melbourne: 'australia', aussie: 'australia', auckland: 'nz', dublin: 'ireland', toronto: 'canada', germany: 'europe', netherlands: 'europe', eu: 'europe',
  bengaluru: 'bangalore', bombay: 'mumbai', madras: 'chennai', kovai: 'coimbatore', trichy: 'tiruchirappalli', gurgaon: 'delhi', gurugram: 'delhi', noida: 'delhi', cochin: 'kochi', kerala: 'kochi',
  shop: 'ecommerce', shopify: 'ecommerce', woocommerce: 'ecommerce', d2c: 'ecommerce', store: 'ecommerce',
  branding: 'brand', logo: 'brand', identity: 'brand',
  meet: 'visit', meeting: 'visit', office: 'visit', come: 'visit', visiting: 'visit', onsite: 'visit',
  chai: 'tea', coffee: 'tea',
  owner: 'own', ownership: 'own', owns: 'own',
  nda: 'nda', confidential: 'nda', confidentiality: 'nda',
  timeline: 'time', duration: 'time', long: 'time', fast: 'time', quickly: 'time', soon: 'time', weeks: 'time', days: 'time',
  hospital: 'clinic', clinics: 'clinic', dental: 'clinic', doctor: 'clinic', doctors: 'clinic', healthcare: 'clinic', salon: 'clinic', spa: 'clinic',
  restaurant: 'restaurant', restaurants: 'restaurant', cafe: 'restaurant', cafes: 'restaurant', hotel: 'restaurant', venue: 'restaurant', venues: 'restaurant',
  coach: 'coach', coaches: 'coach', coaching: 'coach', course: 'course', courses: 'course', creator: 'course', creators: 'course',
  institute: 'institute', institutes: 'institute', academy: 'institute', school: 'institute', college: 'institute', training: 'institute', edtech: 'institute',
  property: 'realestate', properties: 'realestate', builder: 'realestate', builders: 'realestate', plot: 'realestate', plots: 'realestate', apartment: 'realestate', realty: 'realestate',
  saas: 'saas', startup: 'startup', startups: 'startup', founder: 'startup', founders: 'startup',
};
/* "real estate" is two words that mean one thing. */
PHRASES.push([/\breal estate\b/g, ' realestate ']);

const stem = (w) => {
  if (w.length <= 3 || /\d/.test(w)) return w;
  if (w.endsWith('ies') && w.length > 4) return `${w.slice(0, -3)}y`;
  if (/(sses|xes|ches|shes)$/.test(w)) return w.slice(0, -2);
  if (w.endsWith('ing') && w.length > 5) return w.slice(0, -3);
  if (w.endsWith('ed') && w.length > 4) return w.slice(0, -2);
  if (w.endsWith('s') && !w.endsWith('ss') && !w.endsWith('us') && !w.endsWith('is')) return w.slice(0, -1);
  return w;
};

/** Text -> search tokens. */
export function tokenize(text) {
  let t = ` ${String(text || '').toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '')} `;
  t = t.replace(/[’']/g, '');
  for (const [re, to] of PHRASES) t = t.replace(re, to);
  t = t.replace(/[^a-z0-9]+/g, ' ');
  const out = [];
  for (const raw of t.split(' ')) {
    if (!raw || STOP.has(raw)) continue;
    const w = SYN[raw] || raw;
    if (STOP.has(w)) continue;
    out.push(stem(w));
  }
  return out;
}

/** Lower case, no punctuation, single spaces: for whole-question matching. */
export const normalise = (text) => String(text || '').toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, ' ').trim();

/** Edit distance with an early exit once it passes `max`. */
function within(a, b, max) {
  if (Math.abs(a.length - b.length) > max) return false;
  let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i += 1) {
    const cur = [i];
    let best = i;
    for (let j = 1; j <= b.length; j += 1) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (cur[j] < best) best = cur[j];
    }
    if (best > max) return false;
    prev = cur;
  }
  return prev[b.length] <= max;
}

/**
 * Build an index over knowledge entries.
 * Entry: { id, q, a, keywords?, topic?, alt?: string[] }
 * Questions and alternative phrasings weigh most, then keywords and topic,
 * then the answer itself.
 */
export function buildIndex(entries) {
  const docs = entries.map((e) => {
    const tf = new Map();
    const add = (text, w) => tokenize(text).forEach((tok) => tf.set(tok, (tf.get(tok) || 0) + w));
    add(e.q, 3);
    (e.alt || []).forEach((x) => add(x, 3));
    add(e.keywords, 1.5);
    add(e.topic, 2);
    add(e.a, 1);
    const len = [...tf.values()].reduce((s, n) => s + n, 0) || 1;
    return { e, tf, len };
  });
  const df = new Map();
  docs.forEach((d) => d.tf.forEach((_, tok) => df.set(tok, (df.get(tok) || 0) + 1)));
  const avg = docs.reduce((s, d) => s + d.len, 0) / Math.max(1, docs.length);
  // Whole questions, for the many that are made only of common words
  // ("what do you do?") and would otherwise tokenize to nothing.
  const exact = new Map();
  entries.forEach((e) => [e.q, ...(e.alt || [])].forEach((x) => { const k = normalise(x); if (k && !exact.has(k)) exact.set(k, e); }));
  return { docs, df, avg, n: docs.length, vocab: [...df.keys()], exact };
}

/** Replace words the knowledge base has never seen with the closest one it has. */
function correct(tokens, index) {
  return tokens.map((t) => {
    if (index.df.has(t) || t.length < 4 || /\d/.test(t)) return t;
    const max = t.length >= 8 ? 2 : 1;
    let best = null;
    let bestDf = 0;
    for (const v of index.vocab) {
      if (v[0] !== t[0] && max === 1) continue;
      if (within(t, v, max) && index.df.get(v) > bestDf) { best = v; bestDf = index.df.get(v); }
    }
    return best || t;
  });
}

/**
 * Rank entries for a question.
 * Returns [{ entry, score, coverage }] best first, where coverage is the share
 * of the question's distinct words that the entry contains.
 */
export function search(index, question, limit = 5) {
  const whole = index.exact.get(normalise(question));
  if (whole) return { tokens: tokenize(question), hits: [{ entry: whole, score: 99, coverage: 1 }], exact: true };
  const qTokens = [...new Set(correct(tokenize(question), index))];
  if (!qTokens.length) return { tokens: [], hits: [] };
  const k1 = 1.2;
  const b = 0.75;
  // Words the knowledge base has never seen count as the rarest of all, so a
  // question that is mostly about something else ("best biryani in Chennai")
  // does not get answered on the strength of one familiar word.
  const idfOf = (t) => { const df = index.df.get(t) || 0; return Math.log(1 + (index.n - df + 0.5) / (df + 0.5)); };
  const total = qTokens.reduce((sum, t) => sum + idfOf(t), 0);
  const hits = [];
  for (const d of index.docs) {
    let score = 0;
    let matched = 0;
    for (const t of qTokens) {
      const f = d.tf.get(t);
      if (!f) continue;
      const idf = idfOf(t);
      matched += idf;
      score += idf * ((f * (k1 + 1)) / (f + k1 * (1 - b + (b * d.len) / index.avg)));
    }
    if (score > 0) hits.push({ entry: d.e, score, coverage: matched / total });
  }
  hits.sort((x, y) => (y.score * (0.5 + y.coverage)) - (x.score * (0.5 + x.coverage)));
  return { tokens: qTokens, hits: hits.slice(0, limit) };
}

/** Is the best hit good enough to answer with? */
export function confident(result) {
  const top = result.hits[0];
  if (!top) return false;
  if (result.exact) return true;
  if (result.tokens.length === 1) return top.coverage === 1 && top.score >= 1.2;
  return top.coverage >= 0.6 && top.score >= 2.5;
}

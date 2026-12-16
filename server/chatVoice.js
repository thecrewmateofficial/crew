/**
 * The chatbot's manners: what makes it read like a person from the crew and
 * not a search box. Greetings that notice where the visitor is, a little
 * warmth before an answer, small talk, and a quick hand-off to a human when
 * someone wants one. The facts themselves still come only from the knowledge
 * base; nothing here invents a claim.
 */
import { solutions } from '../src/data/solutions.js';
import { funnels } from '../src/data/funnels.js';
import { markets, marketLabel } from '../src/data/markets.js';

const pick = (list, seed) => list[Math.abs(seed) % list.length];
const hash = (t) => [...String(t)].reduce((h, c) => (h * 31 + c.charCodeAt(0)) | 0, 7);

/** Hour of the day in India, where the crew is. */
const istHour = (now) => (now.getUTCHours() + 5 + Math.floor((now.getUTCMinutes() + 30) / 60)) % 24;

const bySlug = (list, slug) => list.find((x) => x.slug === slug);
/* "SEO and AI search" keeps its capitals; "Sales funnel setup" becomes "sales funnel setup". */
const lowerFirst = (t) => (/^[A-Z]{2}/.test(t) ? t : t.charAt(0).toLowerCase() + t.slice(1));

/** The first thing the bot says, shaped by the page the chat was opened on. */
export function greetingFor(page = '', now = new Date()) {
  const h = istHour(now);
  const hello = h < 5 ? 'Hey, night owl! 🌙' : h < 12 ? 'Good morning! ☀️' : h < 17 ? 'Hi there! 👋' : 'Good evening! 👋';
  const [, section, slug] = String(page).split('/');
  if (section === 'solutions' && slug) {
    const s = bySlug(solutions, slug);
    if (s) return `${hello} I see you’re looking at ${lowerFirst(s.name)}. Happy to tell you how it would work for your business, what it costs to start, or anything else. What are you working on?`;
  }
  if (section === 'funnels' && slug) {
    const f = bySlug(funnels, slug);
    if (f) return `${hello} Building a funnel for ${lowerFirst(f.short)}? I can walk you through each stage, or what we’d set up first. What does your business sell?`;
  }
  if (section === 'locations' && slug) {
    const m = bySlug(markets, slug);
    if (m) {
      const label = marketLabel(m);
      const line = m.presence === 'home' ? 'Neighbours! Our crew is right here, and happy to come over for a tea ☕.'
        : m.presence === 'clients' ? `Hello to ${label} from our crew in Chennai! We already work with businesses there.`
          : `Hello to ${label} from our crew in Chennai! We work with businesses like yours remotely, every day.`;
      return `${hello} ${line} What can we help you build or grow?`;
    }
  }
  if (section === 'careers') return `${hello} Thinking of joining the crew? Ask me about the roles, or anything about Crewmate.`;
  if (section === 'blog') return `${hello} Hope the read is useful. If you’d rather we just did it for you, ask me how that works.`;
  if (section === 'work') return `${hello} Like what you see? Ask me how we’d do something similar for you.`;
  if (section === 'contact') return `${hello} Easier to ask here than fill a form? Go ahead, I’ll make sure the crew gets it.`;
  return `${hello} I’m the Crewmate crew bot. We build websites, apps and automation, and run marketing for businesses anywhere in the world. Grab a tea ☕ and tell me: what are you trying to get done?`;
}

/** Which teaser key fits a page (the text lives in src/data/chatbot.js). */
export const teaserKey = (page = '') => String(page).split('/')[1] || 'default';

/**
 * A short, varied lead-in for an answer, so replies don't all start the same.
 * Yes/no questions about what we do get a plain "Yes" first, because that is
 * the word the visitor is looking for.
 */
export function leadIn(question, entry, turn) {
  const q = question.trim().toLowerCase();
  const yesNo = /^(do|does|can|could|are|is|will|would|have|has)\b/.test(q);
  const startsYes = /^(yes|yep|of course|absolutely)\b/i.test(entry.a);
  if (/^goal-/.test(entry.id)) return ''; // these already open like a person talking
  const offering = /^(sol|fun|mkt|ind|crew)-/.test(entry.id) && !/-faq\d/.test(entry.id);
  if (yesNo && offering && !startsYes) return pick(['Yes, we do!', 'Absolutely.', 'Yes! That’s right up our street.', 'We do, and happily.'], turn + hash(q));
  if (/^(how much|what does it cost|price|pricing|cost)/.test(q)) return pick(['Fair question.', 'Straight answer:', 'Good one to ask early.'], turn);
  if (/^(why|how)\b/.test(q)) return pick(['Good question.', 'Happy to explain.', 'Here’s the short version.', ''], turn + hash(q));
  return pick(['', '', 'Sure.', 'Here you go.'], turn + hash(q));
}

/* ------------------------------------------------------------ small talk */

const RULES = [
  { re: /^(hi+|hello+|hey+|hai|hii+|yo|vanakkam|namaste|namaskar|salaam|assalamu alaikum|marhaba|good (morning|afternoon|evening))\b/i, max: 5,
    say: (n) => [`Hey${n ? ` ${n}` : ''}! 👋 What are you working on? Pick one below or just type it.`, `Hello${n ? ` ${n}` : ''}! Tell me a little about your business, or tap one of these.`], goals: true },
  { re: /\b(how are you|how r u|how are u|hows it going|how is it going|whats up|wassup|sup)\b/i, max: 7,
    say: () => ['Doing great, thanks for asking! Just finished my third cup of tea ☕. How can I help your business today?', 'All good here, the crew’s busy shipping things. What can I help you with?'], goals: true },
  { re: /\b(are you (a )?(bot|robot|ai|human|real|person)|is this (a )?(bot|human|real person)|am i talking to (a )?(bot|human))\b/i, max: 10,
    say: () => ['I’m a bot, an honest one 🙂. I answer from everything on our website, instantly. For anything I can’t answer, a real person from the crew follows up, usually the same day.'] },
  { re: /\b(tea or coffee|coffee or tea|do you like (tea|coffee))\b/i, max: 8,
    say: () => ['Tea. Always tea ☕. We even offer to come over and discuss your project over one. Want to hear how that works?'], chips: ['Can you come to my office?'] },
  { re: /^(thanks|thank you|thx|ty|tq|thanks a lot|thank u)\b/i, max: 6,
    say: (n) => [`You’re welcome${n ? `, ${n}` : ''}! Anything else on your mind?`, 'Anytime! Shout if anything else comes up.', 'Happy to help! 🙌'] },
  { re: /^(ok|okay|k|kk|cool|nice|great|awesome|perfect|got it|alright|fine|hmm+|ohh?|i see|lol|haha+)\b/i, max: 3,
    say: () => ['😊 Anything else you’d like to know?', 'Great! What else can I tell you?', 'Anything else I can help with? Pricing, timelines, how we work…'] },
  { re: /^(bye|goodbye|see you|cya|talk later|good night|gn)\b/i, max: 5,
    say: (n) => [`Bye${n ? `, ${n}` : ''}! This chat stays here if you come back. And the crew is on WhatsApp at +91 91501 72615. 👋`] },
  { re: /\b(useless|not helpful|stupid|dumb|you don.?t understand|wrong answer|that.?s not what i asked|annoying|waste of time)\b/i, max: 20, human: true,
    say: () => ['Sorry, I got that one wrong. Let me get a real person on it instead: they’ll answer properly. Or message the crew directly on WhatsApp at +91 91501 72615.'] },
  { re: /\b(talk to (a )?(human|person|someone|real person|agent|team|sales)|speak (to|with) (a )?(human|person|someone)|real person|human please|call me|connect me|customer care)\b/i, max: 14, human: true,
    say: () => ['Of course. The quickest way is WhatsApp at +91 91501 72615. Or leave your details here and someone from the crew will call you, usually the same day.'] },
];

/** Small talk and feelings, answered before the knowledge base is searched. */
export function smallTalk(text, name, turn) {
  const words = text.trim().split(/\s+/).length;
  for (const r of RULES) {
    if (words <= r.max && r.re.test(text)) {
      return { reply: pick(r.say(name), turn + hash(text)), goals: Boolean(r.goals), chips: r.chips || [], human: Boolean(r.human) };
    }
  }
  return null;
}

/** Splits a long reply into two bubbles at a sentence break, the way people type. */
export function inBubbles(text) {
  if (text.length < 230) return [text];
  const parts = text.match(/[^.!?]+[.!?]+["”’)]*\s*|[^.!?]+$/g) || [text];
  let first = '';
  while (parts.length && (first + parts[0]).length < 170) first += parts.shift();
  if (!first || !parts.length) return [text];
  return [first.trim(), parts.join('').trim()];
}

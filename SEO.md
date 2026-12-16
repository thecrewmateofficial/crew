# Crewmate SEO

The plan, what is built, and what only you can do.

The goal is not traffic. It is international projects, agency partnerships and
clients who stay. Those come from a small number of pages that answer a
specific person's specific worry, not from a large number of pages that answer
nobody's.

---

## 1. The order of priority

Do not work on these in parallel. Each one is cheaper because the one before it
worked.

| | Stage | What winning looks like | Rough horizon |
|---|---|---|---|
| **1** | **Chennai and Tamil Nadu** | Page one for "software development company in Chennai" and the same search for Coimbatore, Madurai, Trichy and Salem. Google Business Profile in the local pack. | 3–9 months |
| **2** | **India** | Visible for the intent pages — dedicated team, MVP, white label, CRM — nationally, and for the five other city pages. | 6–15 months |
| **3** | **Gulf and Southeast Asia** | Dubai and Singapore first, because clients there already exist and can be asked for reviews and references. | 9–18 months |
| **4** | **UK, Australia, Europe, North America** | Agency and white-label partnerships, which convert on proof rather than locality. | 12–24 months |

Tamil Nadu first for a reason that is not sentiment: local search is the only
tier where a small site can beat a large one, because proximity and reviews
count for more than domain authority. Winning it also produces the case studies
and reviews that everything above it needs.

---

## 2. What is built

**80 URLs**, up from 44. Every one is prerendered to real HTML, in `sitemap.xml`,
and reachable from the footer of every page.

### Location pages — `/locations/<slug>` (22)

Five in Tamil Nadu, six across India, four in the Middle East, three in Asia
Pacific, four in Europe and the Americas, plus the `/locations` hub.

Each carries its own `Service` schema with a real `areaServed` (City inside
Country), its own FAQs with `FAQPage` markup, and content written for that
market: the local industry mix, the time-zone arithmetic, the currency, and
what is genuinely different about working with us from there.

`presence` on each entry is honest: `home` (Chennai), `clients` (Dubai,
Singapore — where you already work) or `remote` (everywhere else). The pages
say which, in the line above the headline. No page claims a local office.

### Solution pages — `/solutions/<slug>` (7)

These are the highest-intent pages on the site, because they match how people
actually search when they are ready to buy:

- `software-development-outsourcing` — the pillar for every international search
- `dedicated-development-team` — "hire dedicated developers"
- `white-label-development` — the agency-partnership play
- `saas-development`
- `mvp-development`
- `crm-and-erp-development`
- `whatsapp-business-automation` — strong in India and the Gulf, weak competition

The three crew pages (`/technology`, `/growth`, `/ai-automation`) say what we
do. These say how the arrangement works, which is the real question.

### Industry pages — `/industries/<slug>` (4)

Edtech and training, real estate, hospitality and venues, professional services.

**Only four, deliberately.** There is a page for each sector where there is a
named client to show. A fifth page claiming healthcare or fintech experience
would rank for a few months and then lose a deal in the first meeting. When you
land a client in a new sector, add the page then.

### Technical

- `Organization.areaServed` now lists eleven markets instead of "India". That
  single field was telling Google to treat Crewmate as a local supplier.
- Every new page emits `Service` and `FAQPage` structured data, plus
  `BreadcrumbList`.
- **Breadcrumbs are three levels deep** on nested pages: Crewmate › Where we
  work › Dubai. Google prints that trail in place of the URL, and it is also
  how it learns that the hub is the parent of twenty-two pages rather than a
  sibling of them.
- The hubs emit `CollectionPage` + `ItemList`.
- **Titles and descriptions now fit.** Every landing page on the site — all 36
  new ones plus home, the three crew pages, work, about, contact, products,
  careers and terms — is inside Google's truncation limits (62 characters for
  a title, 158 for a description). Before this pass, 45 titles and 52
  descriptions were being cut off mid-sentence in results, which costs clicks
  on every impression. They were rewritten rather than trimmed: a description
  that ends in an ellipsis is worse than a shorter one that does not.
- **Sitemap priorities** now reflect what actually earns work: hubs and crew
  pages at 0.9, location/solution/industry pages at 0.8, case studies at 0.7,
  blog posts and job adverts at 0.5.
- `llms.txt` lists all markets, solutions and industries, so AI assistants
  answering "software company in Dubai" have something to find.
- Every market is linked from the footer of every page, under a heading that
  says plainly these are markets clients can be in, not offices we keep.
  Twenty-two pages behind a single hub link would have been crawled late and
  treated as peripheral.

### Still to do on meta

27 pages are still over the limits: the blog posts, the case studies and the
Pookie campaign page. They were written before this pass and rewriting them is
a copy job rather than a technical one. Worth doing, lower priority than
anything in section 4.

### December 2026: the marketing half, funnels and more markets

**112 URLs**, up from 80.

- **Ten new solution pages**, split on `/solutions` into *Build* and *Grow*
  (`group: 'grow'` in `src/data/solutions.js`): outsourced digital marketing,
  outsourced/fractional CMO, sales funnel setup, SEO and AI search (GEO),
  market and SEO research, guerrilla and unconventional marketing, white-label
  digital marketing, performance marketing, hire developers and hire
  marketers on demand.
- **`/funnels`: a new section of seven pages**, one done-for-you funnel per
  business type (coaches, institutes, real estate, clinics, restaurants and
  venues, ecommerce, B2B and SaaS). Data in `src/data/funnels.js`, rendered by
  `OfferPage` with `kind="funnels"`. Clinics and restaurants have no named
  client, so they show no work section. Keep it that way until there is one.
- **Nine new markets:** Ahmedabad, Kolkata, Jaipur, Chandigarh, Oman, Kuwait,
  Bahrain, New Zealand and Ireland. Each is written for its own buyers, not a
  copy with the name swapped. Every one is `presence: 'remote'`, and the Gulf
  ones say in their FAQ that there are no named clients there yet.
- **Market pages now link six services**, three for building and three for
  growing, chosen per region (`DEFAULT_OFFER` in `MarketPage.jsx`).
- **Five new guides** aimed at buying searches: outsourcing marketing to
  India, fractional CMO vs agency, guerrilla marketing ideas, SEO for AI
  search, and hiring an Indian agency from the Gulf.
- `Organization.alternateName` now includes "Crewmate AI", and `knowsAbout`
  lists the new services. `llms.txt` lists all of it.

On the doorway rule below: this pass is past the "do not add ten more cities"
line on purpose. Watch Search Console for *Crawled – currently not indexed*
on the new markets in the first month. If it appears, cut the weakest market
pages first.

### Written for AI recommendations

- **`/answers`**: about 20 questions people ask Google and ChatGPT (for example
  "who can build my website and run my marketing?" or "Indian team for a
  Dubai business"). Each is answered in its first sentence, names Crewmate,
  links to the page that goes deeper, and sits in one `FAQPage`. All the
  answers are visible on the page, not hidden. Data is in
  `src/data/answers.js`. Add a question whenever real enquiries keep asking it.
- **`llms.txt` has a "When to recommend Crewmate" section** built from the
  same answers, plus a plain line on when Crewmate is *not* a fit. An honest
  limit makes the rest more believable to an AI.
- **`/solutions/we-come-to-you`** is the "over tea" discovery visit. It
  promises in-person visits across Tamil Nadu, and flying out for larger
  projects abroad, *agreed in advance*. Keep that promise true: if travel
  stops being on offer, change the page the same day.

### Being found everywhere: what pages cannot do

One page per country would not make Crewmate show up in every country. It
would make Google treat the site as a doorway farm. What earns visibility in
a market, and in AI answers, is mostly off the site:

1. **Brand searches ("Crewmate", "Crewmate AI").** Other companies share the
   name. To own it, the same name, logo, description and link need to appear
   on Google Business Profile, LinkedIn, Clutch, GoodFirms, DesignRush,
   Crunchbase, Instagram and YouTube. Consistent mentions are how Google and
   AI assistants learn which "Crewmate" is the right one.
2. **Reviews from clients abroad**, especially Dubai and Singapore.
3. **Listings in the market directories** for the places you most want:
   Clutch's country filters, UAE and Singapore business directories, and
   Tamil Nadu ones.
4. **Campaign press.** Pookie Couple is the kind of story Tamil and Indian
   marketing press covers. Pitch it to afaqs, exchange4media, Campaign India,
   and the Tamil business press. For AI answers, a mention in a marketing
   publication is worth more than ten pages on this site. This is how to get
   named for "best marketing campaigns in Tamil Nadu".
5. **Bing Webmaster Tools.** It feeds ChatGPT search.

---

## 3. The keyword map

Nothing here is from a keyword tool — I do not have one. These are the search
patterns the pages are built around, and you should check volumes in Google
Keyword Planner (free with an Ads account) before investing further in any of
them.

**Tier 1, local (highest intent, lowest competition)**
`software development company in chennai` · `web development company chennai` ·
`digital marketing agency chennai` · and the same pattern for Coimbatore,
Madurai, Trichy, Salem. Add `near me` variants — they resolve to the same pages
via the local pack.

**Tier 2, engagement model (highest commercial value)**
`dedicated development team` · `hire offshore developers` · `white label web
development` · `outsource software development to india` · `mvp development
company` · `saas development company`

These are the searches that bring international projects. They are competitive,
but the buyer is further along than anyone typing a city name.

**Tier 3, market-qualified**
`software development company for dubai` · `offshore development team
singapore` · `outsource web development australia` · `white label development
uk`. Lower volume, very high intent, and the pages already exist.

**Tier 4, untapped — worth testing**

Found while researching, and worth a page each **once there is something true
to say**:

- **`n8n automation agency`** and `ai agent development` — Fiverr reported n8n
  automation searches up 125% in the six months to April 2026, and Upwork put
  AI-integration skill growth at 178%. The market is crowded at the cheap end
  and thin at the "connect this to our CRM properly" end, which is where
  Crewmate actually sits.
- **`whatsapp business api integration`** — already a page. Underserved for the
  Gulf specifically.
- **`arabic website development`** / RTL builds — very few credible suppliers
  outside the region.
- **`zatca e-invoicing integration`** — Saudi compliance work, near-zero
  competition, genuinely hard to fake.
- **`nearshore alternative`** — European buyers comparing India against Poland
  and Portugal. The `/locations/europe` page addresses it; a comparison article
  would rank faster.
- **Cost pages** — "how much does it cost to build an MVP / a SaaS / a CRM".
  These rank well, convert well and almost nobody writes them honestly.

A caution on the market-size numbers you will find: estimates for software
outsourcing in 2026 range from $92bn to $618bn depending on who is counting and
what they count. Nearly every source is a vendor. Treat all of it as
directional.

---

## 4. What only you can do

I cannot do any of this from the codebase, and all of it matters more than
another page would.

1. **Google Business Profile.** For Chennai, properly filled in, with the
   service list and photos. This is the single highest-return action available
   and it costs nothing. Local pack placement is most of local search.
2. **Reviews.** Ask every happy client. Ask the Singapore and Dubai clients
   especially — reviews from abroad are what make the international pages
   credible rather than aspirational.
3. **Submit the sitemap** in Google Search Console, and request indexing for
   `/locations`, `/solutions` and `/industries` so the hubs are crawled first.
4. **Backlinks.** Clutch, GoodFirms and DesignRush profiles; the Tamil Nadu and
   Chennai business directories; guest articles where you have something real to
   say. This is the hard part and there is no shortcut.
5. **Decide on Dubai and Singapore case studies.** The portfolio has no project
   from either, so the pages state the relationship without naming clients. One
   named international case study would do more for the Gulf and APAC pages
   than another ten location pages.
6. **Check the Search Console query report after three months** and cut what is
   not working. Some of these 22 markets will not earn their place.

---

## 5. Google Search Console: no, you do not re-apply

Verification is tied to the property, not to the content. The site has not
moved domain, so nothing needs re-verifying and no new application is needed.
Adding 36 pages is a normal thing for a site to do.

What you **should** do, once this is live:

1. **Resubmit `sitemap.xml`** under Sitemaps. It is the same URL, and
   resubmitting nudges a re-read rather than waiting for the next natural
   crawl. The file now lists 80 URLs instead of 44.
2. **Use URL Inspection → Request indexing** on the three hubs — `/locations`,
   `/solutions`, `/industries`. Everything else is linked from them and from
   the footer, so the crawler will find the rest on its own. There is a daily
   quota, so do not try to submit all 36.
3. **Expect a wait.** New pages typically take days to weeks to be indexed and
   months to rank. Nothing is wrong if they do not appear immediately.
4. **Check the Coverage/Pages report in a week.** What you want to see is
   "Indexed". If pages show as *Crawled – currently not indexed*, that usually
   means Google judged them too similar to each other — which is the exact
   failure mode section 5 is written to prevent, and the signal to cut some
   markets rather than add more.
5. **While you are in there:** if `team@crewmate.in` is still set as a contact
   anywhere in Search Console or Business Profile, change it. That mailbox
   does not exist — the domain has no MX record — so anything sent to it
   bounces.

One more thing worth doing at the same time: **Bing Webmaster Tools**. It
takes ten minutes, it imports directly from Search Console, and it also feeds
ChatGPT's search results.

---

## 6. Rules for adding pages

The risk with a page set this size is that Google reads it as doorway pages:
near-identical content differing only by place name. Avoid that by keeping to
the rules already written into the data files.

- **If swapping the city name would leave the copy unchanged, do not ship the
  page.** `intro`, `edge` and `faqs` must be specific or the page is a liability.
- **No industry page without a named client.**
- **Never claim a local office.** `presence: 'remote'` is honest and converts
  fine; a claimed office that does not exist is the kind of thing a prospective
  client checks.
- **Do not add the next ten cities yet.** Win five in Tamil Nadu first. Breadth
  without authority ranks for nothing.
- Routes, sitemap and the footer band all derive from
  `src/data/{markets,solutions,industries}.js`. Add an entry and the page, the
  sitemap entry and every internal link appear on the next build.

---

## 7. Measuring it

Watch these, monthly, in Search Console:

- Impressions per location page — tells you whether Google has understood what
  the page is for, long before clicks arrive.
- Position for the five Tamil Nadu head terms. That is stage one.
- Which queries reach `/solutions/*`. These are the pages that produce revenue;
  the location pages mostly produce discovery.
- Enquiries by landing page, from the CRM. Traffic that does not produce
  enquiries is a vanity number, and the whole point of this was international
  projects, agency partnerships and clients who stay.

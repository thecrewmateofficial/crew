/**
 * Funnels: one page per kind of business, for the one-time sales funnel build.
 *
 * /solutions/sales-funnel-setup sells the service. These pages exist because a
 * coach, a clinic and a builder search differently and buy differently, and a
 * funnel shaped for one is wrong for the others. Each entry describes a
 * genuinely different path to a sale: the hook, the capture, the follow-up and
 * the close are not the same.
 *
 * Rules, as for markets and industries:
 *   - If the copy would read the same with the business type swapped, the
 *     page should not exist.
 *   - `proof` names only real projects from ./portfolio.js that used this
 *     kind of funnel. An empty list is fine; an invented one is not.
 *   - `included` is the funnel itself, stage by stage, in order.
 *
 * Rendered by OfferPage with kind="funnels".
 */

const funnelList = [
  {
    slug: 'coaches-and-consultants',
    name: 'Funnels for coaches and consultants',
    short: 'Coaches & consultants',
    n: '01',
    seoTitle: 'Done-For-You Funnel for Coaches & Consultants | Crewmate',
    description:
      'A done-for-you funnel for coaches, consultants and course creators: free training, application, booked call and payment, all automated.',
    keywords:
      'sales funnel for coaches, coaching funnel, consultant sales funnel, course creator funnel, webinar funnel setup, high ticket coaching funnel, funnel for course launch, coaching funnel India',
    hero: ['From follower', { t: 'to client', i: true }],
    lede: 'Free value, an application, a booked call and a payment, running on its own while you coach.',
    intro:
      'Coaches and consultants sell trust, and trust is built before the sales call, not on it. The funnel that works gives something genuinely useful away — a short training, a workshop, a checklist — then filters for the people ready to buy, and only then puts them on your calendar. We built Agnel John’s personal brand site and course launch on that shape, and the course platforms for Town Scholar and CutsCoffeeStudio around the same idea.',
    who: [
      'Business, career and fitness coaches selling programmes',
      'Consultants who sell through discovery calls',
      'Course creators launching or relaunching an offer',
      'Experts with an audience and no system to turn it into clients',
    ],
    included: [
      { title: 'Hook: a free training or workshop', body: 'A short video, a live workshop or a low-price masterclass that proves you know your stuff.' },
      { title: 'Registration page', body: 'One page, one promise, one form, fast on a phone.' },
      { title: 'Reminder sequence', body: 'WhatsApp and email reminders before the session, which matter more than anything else for show-up rate.' },
      { title: 'Application form', body: 'Questions that qualify, so your calls are with people who can buy.' },
      { title: 'Booked call and pipeline', body: 'Calendar booking, CRM stages and automatic follow-up for no-shows.' },
      { title: 'Payment and onboarding', body: 'Checkout, instalments where relevant, and a welcome sequence that starts delivery automatically.' },
    ],
    how: [
      { title: 'Choose the hook', body: 'Workshop, video series or paid masterclass, depending on price point and audience size.' },
      { title: 'Write and design', body: 'Pages and messages written in your voice, not a template’s.' },
      { title: 'Wire the automation', body: 'Forms, CRM, calendar, WhatsApp, email and payments connected and tested.' },
      { title: 'Launch and hand over', body: 'Live funnel, video walkthrough and every account in your name.' },
    ],
    proof: ['agneljohn', 'townscholar', 'cutscoffeestudio'],
    faqs: [
      { q: 'Webinar or video series?', a: 'Live webinars convert well for higher prices and smaller audiences; evergreen video series scale better. We often start live, then turn the best session into the evergreen version.' },
      { q: 'Can it handle a ₹99 or $9 offer?', a: 'Yes. A small paid entry offer is often the best filter, because buyers who pay a little are far more likely to pay a lot later.' },
      { q: 'Which platform will it run on?', a: 'Your own website, or a tool like Systeme, Kajabi or GoHighLevel if you already use one. You own it either way.' },
    ],
    related: ['sales-funnel-setup', 'performance-marketing', 'whatsapp-business-automation'],
    markets: ['chennai', 'bangalore', 'dubai', 'singapore'],
  },
  {
    slug: 'training-institutes',
    name: 'Funnels for training institutes',
    short: 'Training institutes',
    n: '02',
    seoTitle: 'Admissions Funnel for Training Institutes & Edtech | Crewmate',
    description:
      'An admissions funnel for training institutes: demo class sign-ups, counsellor follow-up on WhatsApp, fee payment and batch reminders, automated.',
    keywords:
      'admission funnel, lead generation for training institute, edtech sales funnel, coaching institute marketing, demo class funnel, student enquiry automation, course admission CRM, institute marketing India',
    hero: ['Fill the batch', { t: 'before it starts', i: true }],
    lede: 'Demo class, counsellor call, fee paid, seat taken. A funnel shaped like your admissions season.',
    intro:
      'Institutes sell in cycles: a batch opens, enquiries spike, counsellors drown, and the leads that were not called back on day one go cold by day three. The funnel that works is built around the demo class and the counsellor. We have built it for Vista Tech, which teaches analytics live in Tamil, for HR Learners Hub and for Error Makes Clever, and the pattern holds: instant reply, demo, counsellor, payment, reminder.',
    who: [
      'Skill and certification training institutes',
      'Coaching centres for exams and languages',
      'Edtech startups selling cohorts',
      'Corporate training providers taking open enrolments',
    ],
    included: [
      { title: 'Hook: a free demo class', body: 'A live or recorded session that shows the teaching, which is what students are really buying.' },
      { title: 'Course and batch pages', body: 'Syllabus, outcomes, faculty, dates and fees, written to answer the parent’s questions as well as the student’s.' },
      { title: 'Instant WhatsApp reply', body: 'Brochure, batch dates and demo link within seconds of the enquiry, in English or the local language.' },
      { title: 'Counsellor pipeline', body: 'Every lead assigned, with call reminders and stages, so nobody is forgotten in the rush.' },
      { title: 'Fee payment and EMI', body: 'Online payment, part payment and instalment options, with receipts sent automatically.' },
      { title: 'Batch reminders and referrals', body: 'Start-date reminders, and a referral ask at the moment students are happiest.' },
    ],
    how: [
      { title: 'Map admissions', body: 'How an enquiry becomes a seat today, and where it drops.' },
      { title: 'Build the pages', body: 'Course, batch and demo pages, mobile-first.' },
      { title: 'Set up counsellors', body: 'CRM, assignment rules, WhatsApp templates and training for the team.' },
      { title: 'Launch before the batch', body: 'Live a few weeks before admissions open, so the season starts with the system in place.' },
    ],
    proof: ['vistatech', 'hrlearnershub', 'errormakesclever'],
    faqs: [
      { q: 'Can counsellors keep using WhatsApp on their phones?', a: 'They can use a shared WhatsApp inbox connected to the CRM, so conversations stay with the institute even when staff change.' },
      { q: 'Does it work for regional-language courses?', a: 'Yes. Vista Tech’s audience is Tamil-first, and the pages and messages were written for it.' },
      { q: 'Can parents pay?', a: 'Yes. Payment links can be sent to anyone, with the receipt tied to the student.' },
    ],
    related: ['sales-funnel-setup', 'whatsapp-business-automation', 'performance-marketing'],
    markets: ['chennai', 'coimbatore', 'hyderabad', 'dubai'],
  },
  {
    slug: 'real-estate',
    name: 'Funnels for real estate',
    short: 'Real estate',
    n: '03',
    seoTitle: 'Real Estate Lead Funnel: Ads to Site Visits | Crewmate',
    description:
      'A real estate funnel that turns ad leads into site visits: project pages, instant WhatsApp brochures, visit booking and follow-up until the booking.',
    keywords:
      'real estate sales funnel, real estate lead generation, property lead funnel, site visit booking, real estate CRM, real estate marketing Dubai, plot sales marketing, builder lead generation India',
    hero: ['From enquiry', { t: 'to site visit', i: true }],
    lede: 'The goal of a property funnel is a site visit. Everything else is built to get there faster.',
    intro:
      'Property buyers do not buy online, but they decide online who to visit. Real estate leads are expensive and decay fast: the builder who sends a brochure in a minute and offers a visit slot wins the weekend. We built Narpavi Properties around that idea, and the funnel is the same shape whether you sell plots in Tamil Nadu or apartments in Dubai: project page, instant brochure, visit booking, relentless polite follow-up.',
    who: [
      'Builders and developers launching a project',
      'Plot and layout promoters',
      'Brokerages handling many listings',
      'Developers selling to NRI buyers from the Gulf and abroad',
    ],
    included: [
      { title: 'Hook: project-specific ads', body: 'Meta and Google campaigns per project, by budget and location, not one generic ad for everything.' },
      { title: 'Project landing pages', body: 'Location, plans, approvals, price band and photographs, fast on a phone.' },
      { title: 'Instant brochure on WhatsApp', body: 'Brochure, location pin and price sheet in seconds, with a visit slot offered in the same message.' },
      { title: 'Site visit booking', body: 'Slots, reminders and directions, plus a pick-up option where you offer it.' },
      { title: 'Sales pipeline', body: 'Every lead from ad to booking in one CRM, with owners and next steps.' },
      { title: 'NRI follow-up', body: 'Video walkthroughs and call slots across time zones for buyers in the Gulf, Singapore and beyond.' },
    ],
    how: [
      { title: 'One project at a time', body: 'Start with the project that matters most this quarter.' },
      { title: 'Pages and ads', body: 'Landing page, creative and campaigns built together.' },
      { title: 'Follow-up automation', body: 'WhatsApp, reminders and CRM stages, tested before launch.' },
      { title: 'Report on visits', body: 'Cost per visit and per booking, not cost per lead.' },
    ],
    proof: ['narpaviproperties'],
    faqs: [
      { q: 'Real estate leads are poor quality. Can a funnel fix that?', a: 'Partly. Asking budget and timeline on the form, and offering a visit rather than a callback, filters out browsers. The rest is fast follow-up.' },
      { q: 'Can it target NRI buyers?', a: 'Yes. Campaigns can run in the Gulf, Singapore, the UK and the US, with follow-up scheduled for the buyer’s time zone.' },
      { q: 'Can it work with our existing CRM?', a: 'Usually. We connect where the CRM allows it, and say plainly when it does not.' },
    ],
    related: ['sales-funnel-setup', 'performance-marketing', 'crm-and-erp-development'],
    markets: ['chennai', 'dubai', 'kochi', 'hyderabad'],
  },
  {
    slug: 'clinics-and-wellness',
    name: 'Funnels for clinics and wellness',
    short: 'Clinics & wellness',
    n: '04',
    seoTitle: 'Patient Booking Funnel for Clinics & Wellness | Crewmate',
    description:
      'A booking funnel for clinics, dental, skin, physio and wellness: local search, treatment pages, online booking, reminders and review requests.',
    keywords:
      'clinic marketing funnel, patient acquisition funnel, dental clinic marketing, skin clinic lead generation, appointment booking automation, healthcare marketing India, clinic marketing Dubai, wellness centre marketing',
    hero: ['Booked in,', { t: 'and back again', i: true }],
    lede: 'Found nearby, booked online, reminded, reviewed and invited back. The full patient loop.',
    intro:
      'Clinics live on two numbers: new patients and repeat visits. Most of the first comes from “near me” searches and most of the second from reminders nobody sends. The funnel starts at local search and ends with a review request and a recall message months later. Health advertising has rules — on platforms and in law — so the copy is written to inform rather than promise, and we check it for the market you operate in.',
    who: [
      'Dental, dermatology and cosmetic clinics',
      'Physiotherapy, chiropractic and rehab centres',
      'Fertility, diagnostics and specialist practices',
      'Spas, salons and wellness studios',
    ],
    included: [
      { title: 'Hook: local search and maps', body: 'Google Business Profile, treatment pages and reviews, so you appear when someone nearby searches.' },
      { title: 'Treatment pages', body: 'What it is, who it is for, what happens, the doctor and the price band, written to inform.' },
      { title: 'Online booking', body: 'Pick a slot, get a confirmation, with no phone call needed.' },
      { title: 'Reminders that cut no-shows', body: 'WhatsApp reminders the day before and on the day.' },
      { title: 'Review requests', body: 'A polite ask after the visit, which keeps the map ranking healthy.' },
      { title: 'Recall and rebooking', body: 'Check-up and follow-up reminders at the right interval for each treatment.' },
    ],
    how: [
      { title: 'Local presence first', body: 'Profile, pages and reviews, because that is where most bookings start.' },
      { title: 'Booking and reminders', body: 'Online slots and WhatsApp reminders connected to your calendar.' },
      { title: 'Ads where they help', body: 'Search ads for high-value treatments, within platform health policies.' },
      { title: 'Measure bookings', body: 'Bookings, show-up rate and repeat visits, monthly.' },
    ],
    proof: [],
    faqs: [
      { q: 'Are there rules about advertising treatments?', a: 'Yes, from Google and Meta and from regulators in India and the Gulf. We write copy that informs rather than promises outcomes, and avoid before-and-after claims where they are restricted.' },
      { q: 'Can it connect to our practice software?', a: 'Often. Where it cannot, the booking system can still send you each appointment automatically.' },
      { q: 'Is patient data safe?', a: 'Forms collect only what is needed to book, stored in accounts you own. Medical records stay in your clinical system, not in marketing tools.' },
    ],
    related: ['sales-funnel-setup', 'seo-services', 'whatsapp-business-automation'],
    markets: ['chennai', 'dubai', 'abu-dhabi', 'coimbatore'],
  },
  {
    slug: 'restaurants-and-venues',
    name: 'Funnels for restaurants, cafés and venues',
    short: 'Restaurants & venues',
    n: '05',
    seoTitle: 'Booking Funnel for Restaurants, Cafés & Venues | Crewmate',
    description:
      'A booking funnel for restaurants, cafés and event venues: local discovery, table and event enquiries, deposits, reminders and a loyalty loop.',
    keywords:
      'restaurant marketing funnel, cafe marketing, event venue lead generation, banquet hall marketing, table booking automation, restaurant WhatsApp marketing, venue enquiry funnel, restaurant marketing Dubai',
    hero: ['Full tables,', { t: 'busy weekends', i: true }],
    lede: 'Two funnels in one: quick table bookings for diners, and careful enquiry handling for events.',
    intro:
      'Restaurants and venues have two very different buyers. A diner decides in minutes on a phone; an event customer compares venues for weeks and spends a lot. The first needs instant booking and a reason to come back. The second needs a fast, informative reply with dates, packages and a visit offer. We build both paths, plus the loyalty loop that brings regulars back on quiet nights.',
    who: [
      'Restaurants, cafés and cloud kitchens',
      'Banquet halls, farmhouses and event venues',
      'Resorts and boutique stays taking functions',
      'Caterers and event companies quoting for occasions',
    ],
    included: [
      { title: 'Hook: local search and social', body: 'Maps, reviews and short-form video, because diners discover on Instagram and decide on Google.' },
      { title: 'Table booking', body: 'Book a table in a few taps, with confirmation and a reminder.' },
      { title: 'Event enquiry flow', body: 'Date, guest count, budget and occasion captured, with packages sent instantly.' },
      { title: 'Deposits online', body: 'Secure a date with a deposit, so enquiries become commitments.' },
      { title: 'WhatsApp offers list', body: 'Opted-in regulars told about quiet-night offers, new menus and events.' },
      { title: 'Review and return', body: 'A review ask after the visit, and a birthday or anniversary message later.' },
    ],
    how: [
      { title: 'Split the two paths', body: 'Diners and events get separate pages and follow-up.' },
      { title: 'Build booking and enquiry', body: 'Mobile-first, connected to your calendar and WhatsApp.' },
      { title: 'Start the loyalty list', body: 'Opt-ins collected at the table, at checkout and online.' },
      { title: 'Measure covers and events', body: 'Bookings, event conversions and repeat visits.' },
    ],
    proof: [],
    faqs: [
      { q: 'We already use a booking app. Do we need this?', a: 'Keep it if it works. The funnel around it — search, social, event enquiries and the loyalty list — is usually where the gap is.' },
      { q: 'Can we send offers on WhatsApp legally?', a: 'Yes, to customers who opted in, through the official API with approved templates.' },
      { q: 'Does it work for one location?', a: 'Yes. Most of our hospitality work is for single, owner-run sites.' },
    ],
    related: ['sales-funnel-setup', 'guerrilla-marketing', 'whatsapp-business-automation'],
    markets: ['chennai', 'dubai', 'madurai', 'qatar'],
  },
  {
    slug: 'ecommerce-and-d2c',
    name: 'Funnels for ecommerce and D2C brands',
    short: 'Ecommerce & D2C',
    n: '06',
    seoTitle: 'Ecommerce & D2C Sales Funnel Setup | Crewmate',
    description:
      'An ecommerce funnel for D2C brands: ads to product pages, cart recovery on WhatsApp and email, post-purchase upsell and repeat-order flows.',
    keywords:
      'ecommerce sales funnel, D2C marketing funnel, abandoned cart WhatsApp, Shopify funnel setup, ecommerce email automation, D2C brand marketing India, ecommerce marketing Dubai, repeat purchase automation',
    hero: ['First order,', { t: 'then the next', i: true }],
    lede: 'Most ecommerce profit is in the second order. The funnel is built for that, not just the first click.',
    intro:
      'For a D2C brand, ads buy the first order, often at a loss, and the profit comes from the customers who return. So the funnel does not end at checkout. It recovers abandoned carts, adds a sensible upsell, asks for a review, and brings customers back when they are about to run out or when something new launches. We built the store for Saran Castle’s handcrafted products on that thinking.',
    who: [
      'D2C brands on Shopify, WooCommerce or a custom store',
      'Handcraft, fashion, beauty and food brands',
      'Brands selling across India and to the Gulf',
      'Stores with traffic and a weak repeat rate',
    ],
    included: [
      { title: 'Hook: product-led ads', body: 'Creative built around one product and one reason to buy, tested in rotation.' },
      { title: 'Product pages that convert', body: 'Photos, proof, delivery dates and returns, answered before anyone has to ask.' },
      { title: 'Cart recovery', body: 'WhatsApp and email reminders for abandoned carts, in the first hour and the next day.' },
      { title: 'Post-purchase upsell', body: 'A relevant add-on at the right moment, never a wall of pop-ups.' },
      { title: 'Review and UGC requests', body: 'Reviews and customer photos collected after delivery.' },
      { title: 'Repeat-order flows', body: 'Replenishment, launch and win-back messages timed to how your products are used.' },
    ],
    how: [
      { title: 'Audit the store', body: 'Speed, product pages, checkout and tracking.' },
      { title: 'Fix and build', body: 'Pages improved, automations installed, tracking repaired.' },
      { title: 'Launch flows', body: 'Cart, post-purchase and repeat flows switched on and tested.' },
      { title: 'Measure repeat revenue', body: 'Conversion rate, recovery rate and repeat purchase, monthly.' },
    ],
    proof: ['sarancastle'],
    faqs: [
      { q: 'Shopify or custom?', a: 'Shopify for most brands; custom only when the product or business model needs it. We work on both.' },
      { q: 'Can you handle COD-heavy markets?', a: 'Yes. In India and the Gulf, COD confirmation on WhatsApp cuts returns considerably, and it is part of the build.' },
      { q: 'Do you run the ads too?', a: 'If you want. Performance marketing is a separate service that pairs with this funnel.' },
    ],
    related: ['sales-funnel-setup', 'performance-marketing', 'guerrilla-marketing'],
    markets: ['mumbai', 'dubai', 'singapore', 'bangalore'],
  },
  {
    slug: 'b2b-and-saas',
    name: 'Funnels for B2B services and SaaS',
    short: 'B2B & SaaS',
    n: '07',
    seoTitle: 'B2B Lead Generation & SaaS Demo Funnel | Crewmate',
    description:
      'A B2B funnel for consultancies, agencies and SaaS: content and LinkedIn to a lead magnet, nurture sequence, demo booking and a sales pipeline.',
    keywords:
      'B2B sales funnel, B2B lead generation, SaaS demo funnel, LinkedIn lead generation, lead magnet funnel, B2B marketing agency India, SaaS marketing funnel, consultancy lead generation',
    hero: ['From reader', { t: 'to booked demo', i: true }],
    lede: 'B2B buyers research for weeks before they talk to sales. The funnel stays useful the whole time.',
    intro:
      'B2B sales take longer and involve more people. Nobody books a demo from a cold ad; they read, compare, download something, forward it to a colleague and come back weeks later. The funnel has to be patient: content that ranks, a lead magnet worth trading an email for, a nurture sequence that teaches rather than nags, and a demo or consultation booking that is one click away when they are ready. Insight Consulting’s site was built for exactly that close reading.',
    who: [
      'Consultancies and professional services firms',
      'SaaS companies selling to businesses',
      'Agencies selling retainers',
      'Manufacturers and exporters selling to trade buyers',
    ],
    included: [
      { title: 'Hook: content and LinkedIn', body: 'Articles, posts and short videos that answer buyers’ real questions.' },
      { title: 'Lead magnet', body: 'A checklist, calculator, benchmark or template worth an email address.' },
      { title: 'Nurture sequence', body: 'Several emails over weeks that teach, show proof and invite a conversation.' },
      { title: 'Demo or consultation booking', body: 'Calendar booking with qualification questions and routing to the right person.' },
      { title: 'Pipeline and scoring', body: 'CRM stages and simple lead scoring, so sales calls the warm leads first.' },
      { title: 'Account-based follow-up', body: 'For target accounts, tailored pages and outreach to the buying committee.' },
    ],
    how: [
      { title: 'Define the buyer', body: 'Who signs, who influences, and what each needs to see.' },
      { title: 'Build the magnet and pages', body: 'One strong asset and the pages around it.' },
      { title: 'Wire nurture and CRM', body: 'Sequences, scoring and booking connected.' },
      { title: 'Measure pipeline', body: 'Meetings booked, pipeline value and closed revenue.' },
    ],
    proof: ['insightconsulting'],
    faqs: [
      { q: 'Does LinkedIn actually work for lead generation?', a: 'For B2B, yes, when it is consistent and useful. We help founders post, and run LinkedIn ads where deal sizes justify the cost.' },
      { q: 'How long until it produces meetings?', a: 'Paid and outbound pieces can produce meetings within weeks. Content-led parts take months to compound.' },
      { q: 'Can it connect to HubSpot or Zoho?', a: 'Yes. We build into the CRM you have, or set one up if there is none.' },
    ],
    related: ['sales-funnel-setup', 'seo-services', 'outsourced-cmo'],
    markets: ['bangalore', 'singapore', 'united-kingdom', 'united-states'],
  },
];

export const funnels = funnelList;
export const funnelBySlug = Object.fromEntries(funnelList.map((f) => [f.slug, f]));

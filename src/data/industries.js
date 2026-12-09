/**
 * Industries: pages for buyers who want to know we have done this before.
 *
 * Deliberately short. There is one page here for each sector where Crewmate
 * has real, nameable work in ./portfolio.js, and none for sectors where we
 * would be guessing. A page claiming healthcare experience we do not have
 * would rank for a while and then cost us a client, so the rule is simple:
 * no case study, no page.
 *
 * Same shape as ./solutions.js, so both render through OfferPage.
 */

const industryList = [
  {
    slug: 'edtech-and-training',
    name: 'Edtech and training',
    n: '01',
    seoTitle: 'Edtech & Training Website Development | Crewmate',
    description:
      'Admissions funnels, course platforms, student systems and instant follow-up for edtech and training businesses. Four live clients to show you.',
    keywords:
      'edtech website development, course platform development, LMS development company, training institute website, admissions funnel, student management system, edtech marketing agency, course creator website',
    hero: ['Fill the batch,', { t: 'then teach', i: true }],
    lede: 'Most of our work is here. Admissions funnels, course platforms and the follow-up that turns an enquiry into a seat.',
    intro:
      'Education is the sector we know best: Vista Tech, Error Makes Clever, Town Scholar and HR Learners Hub are all live. The pattern repeats. The teaching is good, the website is not the problem, and the leak is between the first click and the paid seat. Enquiries arrive and cool off, the offer is hard to believe without proof, and nobody knows which campaign filled which batch.',
    who: [
      'Training institutes and coaching centres filling batches on a calendar',
      'Course creators selling to their own audience',
      'Edtech products that need a platform, not just a landing page',
      'Colleges and institutions running admissions at volume',
    ],
    included: [
      { title: 'Admissions funnels that convert', body: 'Pages built around the one decision a prospective student is making, with the proof — placements, syllabus, fees — in the order they ask for it.' },
      { title: 'Course and learning platforms', body: 'Enrolment, content delivery, progress, assessments and certificates, built for your format rather than a generic LMS.' },
      { title: 'Instant enquiry follow-up', body: 'WhatsApp and email the moment a form is filled, then a sequence until someone joins or opts out. This is usually the single biggest win.' },
      { title: 'Student and batch management', body: 'Admissions, fees, attendance, results and placements in one record instead of several registers.' },
      { title: 'Campaigns tied to seats', body: 'Ad spend reported against confirmed enrolments, so you know which campaign filled the batch rather than which got clicks.' },
      { title: 'Proof, presented properly', body: 'Placements, outcomes and student stories structured so they are believable, and marked up so search engines can read them.' },
    ],
    how: [
      { title: 'Find the leak', body: 'We look at where enquiries are lost: the page, the response time, the offer or the follow-up. It is usually not where people assume.' },
      { title: 'Fix the biggest one first', body: 'Often the follow-up, which is also the cheapest to fix and the fastest to show a result.' },
      { title: 'Build the platform', body: 'The site, the course delivery or the student system, in the order the intake calendar allows.' },
      { title: 'Run it through an intake', body: 'We stay through at least one admission cycle, because that is when the real problems appear.' },
    ],
    proof: ['vistatech', 'errormakesclever', 'townscholar', 'hrlearnershub'],
    faqs: [
      { q: 'Can you build a learning platform, or only the website?', a: 'Both. Some clients need a landing page and a strong funnel; others need enrolment, content delivery, assessments and certificates. We will tell you which you actually need, and the smaller answer is often the right one to start with.' },
      { q: 'Do you handle admissions marketing as well?', a: 'Yes, and it works better when the same team built the funnel: every rupee of ad spend can be reported against a confirmed seat rather than a click.' },
      { q: 'Can the site and follow-up work in Tamil?', a: 'Yes. Vista Tech teaches live in Tamil, and we have built the pages, forms and automated follow-up for a Tamil-first audience.' },
      { q: 'We already have a platform we dislike. Can you fix it?', a: 'Often. We audit it and tell you straight whether fixing or replacing is the better use of your money.' },
    ],
    related: ['mvp-development', 'whatsapp-business-automation', 'saas-development'],
    markets: ['chennai', 'coimbatore', 'tiruchirappalli', 'singapore'],
  },
  {
    slug: 'real-estate',
    name: 'Real estate and property',
    n: '02',
    seoTitle: 'Real Estate Website & CRM Development | Crewmate',
    description:
      'Listing pages that rank, enquiry capture and a CRM built for a long sale, for builders and property consultants in India and the Gulf.',
    keywords:
      'real estate website development, property portal development, real estate CRM, builder website design, property listing website, real estate lead generation, NRI property platform',
    hero: ['Every enquiry,', { t: 'accounted for', i: true }],
    lede: 'Listings that get found, enquiries that get answered, and a CRM that remembers who asked about which plot.',
    intro:
      'Property is a long sale with a short window of attention. Somebody enquires about one plot, goes quiet for three months, then buys. Most builders lose that sale not to a competitor but to their own record-keeping: the enquiry sat in a salesperson’s phone and nobody followed up. We built Narpavi Properties around exactly that problem.',
    who: [
      'Builders and developers selling plots, flats or villas',
      'Property consultants and brokerages managing many listings',
      'Developers selling to NRI buyers who cannot visit',
      'Commercial and rental portfolios needing a tenant-facing system',
    ],
    included: [
      { title: 'Listings that rank', body: 'Property pages structured and marked up so they appear in local search and in map results, with the details buyers filter on.' },
      { title: 'Enquiry capture that fits the buyer', body: 'Site-visit booking, brochure downloads and WhatsApp, because different buyers start in different places.' },
      { title: 'A CRM built for a long sale', body: 'Who asked about what, when they last heard from you, and what happens next, so a three-month gap is not a lost deal.' },
      { title: 'Automated follow-up', body: 'Instant acknowledgement, then a sequence that keeps you present without anyone remembering to send anything.' },
      { title: 'Built for remote buyers', body: 'Virtual tours, document sharing and construction updates for buyers in the Gulf or abroad.' },
      { title: 'Campaigns tied to site visits', body: 'Ad spend measured against booked visits and closed sales, not against form fills.' },
    ],
    how: [
      { title: 'Audit the pipeline', body: 'Where enquiries arrive, where they stall and how many are never followed up. The number is usually higher than expected.' },
      { title: 'Build the front', body: 'Listings and capture, designed around the enquiry you most want.' },
      { title: 'Put the CRM behind it', body: 'So that every enquiry lands in one place with a next action attached.' },
      { title: 'Automate the chasing', body: 'Follow-up that runs whether or not anyone is in the office.' },
    ],
    proof: ['narpaviproperties'],
    faqs: [
      { q: 'Can buyers abroad use this properly?', a: 'Yes, and NRI buyers are a large part of why these systems pay for themselves: virtual tours, document sharing, scheduled calls and construction updates for someone who cannot visit.' },
      { q: 'Do you integrate with property portals?', a: 'Where they offer a feed, yes, so a listing is maintained once rather than in four places.' },
      { q: 'How do you handle multiple projects?', a: 'Each project gets its own pages and pipeline inside one system, so you can see performance per project and in total.' },
      { q: 'Can the site take booking amounts online?', a: 'Yes, with a payment gateway and a receipt and record trail attached to the buyer.' },
    ],
    related: ['crm-and-erp-development', 'whatsapp-business-automation', 'software-development-outsourcing'],
    markets: ['chennai', 'dubai', 'kochi', 'hyderabad'],
  },
  {
    slug: 'hospitality-and-venues',
    name: 'Hospitality and venues',
    n: '03',
    seoTitle: 'Hospitality Websites & Booking Systems | Crewmate',
    description:
      'Websites and booking systems for cafés, restaurants, venues and resorts. Sites that take the booking instead of asking for a call nobody answers.',
    keywords:
      'restaurant website development, booking system development, venue website design, cafe website developer, event venue booking software, hotel website development, reservation system development',
    hero: ['Booked,', { t: 'not just browsed', i: true }],
    lede: 'Sites that take the booking rather than inviting a phone call nobody answers at dinner service.',
    intro:
      'Hospitality websites usually fail in the same small way: they look lovely and then ask the customer to call. At seven in the evening nobody picks up, and the booking goes to whoever made it easier. We built CutsCoffeeStudio and Saran Castle around the opposite idea, which is that the site should finish the job.',
    who: [
      'Cafés, restaurants and studios taking reservations',
      'Event venues, banquet halls and farmhouses',
      'Resorts and boutique stays',
      'Event businesses quoting for weddings and functions',
    ],
    included: [
      { title: 'Booking that completes online', body: 'Availability, deposits and confirmation without a phone call, because the call is where most bookings are lost.' },
      { title: 'Enquiry flows for events', body: 'Date, guest count, budget and requirements captured up front, so the first reply can be a useful one.' },
      { title: 'Reminders that cut no-shows', body: 'Automatic confirmation and reminder messages, usually the cheapest improvement available to a venue.' },
      { title: 'Photography that sells the room', body: 'Image-led pages that load fast on a phone, which is where nearly all of this traffic is.' },
      { title: 'Local search presence', body: 'Google Business Profile, local structured data and review visibility, because most of these searches are "near me".' },
      { title: 'Menus and packages that stay current', body: 'Editable by you, so the website does not quietly drift away from what you actually offer.' },
    ],
    how: [
      { title: 'Work out the booking you want', body: 'A table, a function, a stay. The whole site gets designed around that one action.' },
      { title: 'Build it mobile-first', body: 'Because the customer is on a phone, often standing somewhere deciding between you and somebody else.' },
      { title: 'Automate confirmation', body: 'Instant acknowledgement, reminder before the date, follow-up after it.' },
      { title: 'Get found locally', body: 'Local search set up properly, and reviews made easy to leave.' },
    ],
    proof: ['cutscoffeestudio', 'sarancastle'],
    faqs: [
      { q: 'Do we need a booking system, or is a contact form enough?', a: 'If you can comfortably answer every enquiry within minutes, a form is fine. Most venues cannot, especially during service, and that is exactly when the bookings come in.' },
      { q: 'Can it handle deposits?', a: 'Yes, with a payment gateway, a receipt and a record attached to the booking.' },
      { q: 'Will it work with our existing reservation tool?', a: 'Usually. We integrate where there is an API and will tell you when replacing it is genuinely cheaper than connecting it.' },
      { q: 'Can we update the menu ourselves?', a: 'Yes. Anything that changes often is editable by you without calling us.' },
    ],
    related: ['whatsapp-business-automation', 'crm-and-erp-development', 'software-development-outsourcing'],
    markets: ['chennai', 'madurai', 'kochi', 'qatar'],
  },
  {
    slug: 'professional-services',
    name: 'Professional services',
    n: '04',
    seoTitle: 'Websites & Systems for Consultancies | Crewmate',
    description:
      'Websites, client portals and enquiry systems for consultancies and advisory firms. Built for a sceptical reader who is already half-interested.',
    keywords:
      'consultancy website development, professional services website, client portal development, advisory firm website, consulting lead generation, practice management software, B2B services website',
    hero: ['Credible first,', { t: 'then contacted', i: true }],
    lede: 'For a consultancy the website is the credibility check. It has to survive being read closely.',
    intro:
      'Nobody hires a consultant from an advertisement. They are referred, they look you up, and then they decide. That means the website is doing a different job from a shop: it is being read sceptically by somebody who is already half-interested, and it has to hold up. We built Insight Consulting and HR Learners Hub for exactly that reader.',
    who: [
      'Consultancies and advisory firms',
      'HR, legal, finance and compliance practices',
      'Agencies and studios selling expertise',
      'Independent experts building a practice',
    ],
    included: [
      { title: 'A site that survives scrutiny', body: 'Specifics, named people, real outcomes. Generic claims are what a sceptical reader is looking for a reason to dismiss.' },
      { title: 'Content that demonstrates expertise', body: 'The questions clients actually ask, answered properly, which also happens to be what ranks.' },
      { title: 'Client portals', body: 'Documents, updates and deliverables in one place instead of an email thread nobody can search.' },
      { title: 'Enquiry qualification', body: 'Forms that capture enough for you to know, before the first call, whether this is a fit.' },
      { title: 'Practice systems', body: 'Engagements, time, invoices and renewals, so the admin stops eating billable hours.' },
      { title: 'Authority in search', body: 'Structured data, author credibility and depth, so you are found by people researching the problem you solve.' },
    ],
    how: [
      { title: 'Get the positioning right', body: 'What you do, for whom, and why you rather than the firm down the road. Most of the work is here.' },
      { title: 'Build the proof', body: 'Case studies, outcomes and credentials presented so a careful reader believes them.' },
      { title: 'Make contact easy and qualified', body: 'A clear next step that filters out the enquiries you do not want.' },
      { title: 'Add the systems', body: 'Portal, documents and practice admin, once the front of the business is working.' },
    ],
    proof: ['insightconsulting', 'hrlearnershub'],
    faqs: [
      { q: 'We get clients by referral. Why does the site matter?', a: 'Because a referral still looks you up before calling. The site rarely creates the lead; it very often loses it.' },
      { q: 'Do you write the content?', a: 'We can, working from interviews with you. Expertise content written without talking to the expert reads exactly like what it is.' },
      { q: 'Is a client portal worth it for a small practice?', a: 'If you send the same documents repeatedly and chase the same approvals, usually yes. If you have a handful of clients, probably not yet, and we will say so.' },
      { q: 'Can you help with LinkedIn and outbound too?', a: 'Yes, as part of growth work. For most professional services firms it belongs in the same plan as the website.' },
    ],
    related: ['crm-and-erp-development', 'software-development-outsourcing', 'white-label-development'],
    markets: ['chennai', 'dubai', 'singapore', 'united-kingdom'],
  },
];

export const industries = industryList;
export const industryBySlug = Object.fromEntries(industryList.map((i) => [i.slug, i]));

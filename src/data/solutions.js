/**
 * Solutions: pages for how people buy, rather than for what we call our crews.
 *
 * /technology, /growth and /ai-automation describe Crewmate's three crews.
 * These pages describe the things buyers actually search for — an engagement
 * model ("dedicated development team"), a relationship ("white label"), a
 * stage ("MVP"), a product type ("SaaS"), a system ("CRM"). Someone searching
 * one of those has a specific worry, and the crew pages answer it only
 * obliquely.
 *
 * Each page must earn its place: if it would mostly repeat a crew page, it
 * belongs as a section there instead. `related` and `markets` carry the
 * internal links that make this an ecosystem rather than a pile of pages.
 */

const solutionList = [
  {
    slug: 'software-development-outsourcing',
    name: 'Software development outsourcing',
    n: '01',
    seoTitle: 'Software Development Outsourcing Company in India | Crewmate',
    description:
      'An Indian software development outsourcing partner for businesses and agencies worldwide. How we avoid the reasons outsourcing usually goes wrong.',
    keywords:
      'software development outsourcing, outsource software development to India, offshore software development company, IT outsourcing company India, outsourced development partner, hire offshore development team',
    hero: ['Outsourcing that', { t: 'actually works', i: true }],
    lede: 'Most outsourcing fails for the same few reasons. Here is how we avoid each one.',
    intro:
      'Outsourcing has a bad reputation it mostly earned. Work arrives late, the code is unreadable, the people change without warning, and nobody can tell you what happened this week. None of that is inherent to working with a team in another country; it comes from how the relationship is set up. This is how we set ours up, and what you should demand from anyone you hire, including us.',
    who: [
      'Businesses that need software built but cannot justify a permanent engineering team',
      'Founders who need to ship before they can afford to hire',
      'Agencies that have sold more work than their own team can deliver',
      'Companies whose in-house team is good but outnumbered by the backlog',
    ],
    included: [
      { title: 'A written scope before anyone codes', body: 'What is being built, what it costs, what it does not include and when each stage lands. Scope arguments happen on paper, early, where they are cheap.' },
      { title: 'The same people throughout', body: 'You are not handed to whoever is free. The crew that starts your project is the crew that finishes it, and you know their names.' },
      { title: 'Work you can see', body: 'A staging environment from the first week, so progress is something you look at rather than something you are told about.' },
      { title: 'Code and infrastructure you own', body: 'Repository, servers, documentation and credentials, all yours on final payment. No hostage hosting, no mystery deployment.' },
      { title: 'A handover written to be read', body: 'Architecture notes, setup instructions and the reasoning behind the awkward decisions, for whoever inherits it.' },
      { title: 'One account lead', body: 'A single person who answers for the whole engagement, instead of a ticket queue and a project manager who forwards things.' },
    ],
    how: [
      { title: 'A call and a scope', body: 'We work out what you actually need, which is often smaller than what you came in asking for. You get a written scope with a fixed price.' },
      { title: 'Agree it in writing', body: 'Scope, fees and schedule signed off, and then work starts. You get a staging link early and you watch it fill in.' },
      { title: 'Build and review', body: 'Agreed stages, each one reviewed before the next begins, so a misunderstanding costs days rather than months.' },
      { title: 'Launch and handover', body: 'We ship it, hand over everything and stay on through an agreed maintenance period.' },
    ],
    proof: ['errormakesclever', 'vistatech', 'narpaviproperties'],
    faqs: [
      { q: 'Why is outsourcing to India cheaper, and what is the catch?', a: 'The difference is cost of living, not corner-cutting; the same engineer costs a fraction of what they would in London or Singapore. The real catch is communication, and it is a management problem rather than a geography one. Fixed overlap hours, written handovers and a staging environment solve most of it.' },
      { q: 'How do I know the work is progressing?', a: 'You get a staging environment from the first week and written updates. If a supplier can only show you progress in a status meeting, that is a warning.' },
      { q: 'What happens if we want to stop?', a: 'You stop. You keep everything built to that point, including the code and documentation. There is no lock-in beyond the notice period.' },
      { q: 'Do you sign NDAs and IP assignment?', a: 'Yes, as standard, before we see anything sensitive.' },
    ],
    related: ['dedicated-development-team', 'white-label-development', 'saas-development'],
    markets: ['singapore', 'dubai', 'united-states', 'united-kingdom'],
  },
  {
    slug: 'dedicated-development-team',
    name: 'Dedicated development team',
    n: '02',
    seoTitle: 'Hire a Dedicated Development Team from India | Crewmate',
    description:
      'Hire named engineers, designers and marketers who work only on your roadmap, in your tools, for a monthly fee. No recruitment, no notice periods.',
    keywords:
      'dedicated development team, hire dedicated developers India, dedicated software team, offshore development team, staff augmentation India, remote development team, hire remote developers',
    hero: ['A team,', { t: 'without the hiring', i: true }],
    lede: 'Named engineers working only on your roadmap, in your tools and your rhythm, for a monthly fee.',
    intro:
      'Hiring an engineer takes three months and commits you for years. A dedicated team takes a fortnight and commits you until you give notice. You get named people, not a pool: the same engineers in your standups, your repository and your planning, who learn your product properly instead of dipping in for a ticket and leaving.',
    who: [
      'Companies with a roadmap longer than their team can reach',
      'Startups that need engineering before they can justify permanent hires',
      'Businesses between hires, or waiting out a notice period',
      'Teams that need a specific skill for a few months rather than forever',
    ],
    included: [
      { title: 'Named people', body: 'You know who is on your team and you work with them directly. Nobody is swapped out quietly.' },
      { title: 'Your tools and process', body: 'Your repository, your board, your branch rules, your standups. We fit your process rather than imposing one.' },
      { title: 'Scale with notice', body: 'Add or reduce people as the roadmap changes, without redundancy conversations.' },
      { title: 'Mixed skills in one team', body: 'Front end, back end, design, QA and marketing from one crew, instead of sourcing each separately.' },
      { title: 'A technical lead', body: 'Someone accountable for architecture and code quality, not just for hours delivered.' },
      { title: 'Everything documented', body: 'So that the day you do hire in-house, the handover takes a week rather than a quarter.' },
    ],
    how: [
      { title: 'Tell us the roadmap', body: 'We work out the shape of the team it needs: how many people, which skills, for how long.' },
      { title: 'Meet the crew', body: 'You meet the specific people proposed and say yes or no to them.' },
      { title: 'Start within a fortnight', body: 'Access, onboarding and the first sprint. No recruitment cycle.' },
      { title: 'Review monthly', body: 'Scale up, scale down or stop, with notice. The commitment stays yours to adjust.' },
    ],
    proof: ['errormakesclever', 'townscholar', 'insightconsulting'],
    faqs: [
      { q: 'How is this different from a fixed-price project?', a: 'A project has a defined end and a fixed scope. A dedicated team is capacity: you point it at whatever is next. Teams whose priorities move monthly are better off with this; teams with one clearly defined build are better off with a project.' },
      { q: 'Can we interview the engineers?', a: 'Yes, and you should. You meet the people proposed before anything starts.' },
      { q: 'What is the minimum commitment?', a: 'Usually three months, which is roughly the point at which a team has learnt your product well enough to be worth having. After that it runs month to month with notice.' },
      { q: 'Will they work our hours?', a: 'There is a guaranteed overlap window every working day, set to your time zone. For India, the Gulf and Southeast Asia that is most of the day.' },
    ],
    related: ['software-development-outsourcing', 'mvp-development', 'white-label-development'],
    markets: ['singapore', 'dubai', 'bangalore', 'australia'],
  },
  {
    slug: 'white-label-development',
    name: 'White-label development',
    n: '03',
    seoTitle: 'White Label Web & Software Development for Agencies | Crewmate',
    description:
      'A white-label development partner for agencies: websites, web apps and automation built under your brand. Your client, your margin, your name on it.',
    keywords:
      'white label web development, white label development agency, white label software development, development partner for agencies, outsourced development for agencies, white label web design, agency development partner India',
    hero: ['Your name', { t: 'on our work', i: true }],
    lede: 'Sell it, we build it, your client never meets us. The whole point is that we are invisible.',
    intro:
      'Agencies lose work for one of two reasons: they turn it down because the team is full, or they take it and deliver it late. A white-label partner removes both. We build to your standards, under your brand, on your timeline, and we stay out of sight. You keep the client, the relationship and the margin.',
    who: [
      'Design and branding studios that sell builds they do not staff',
      'Marketing agencies whose clients keep asking for development',
      'Agencies with more pipeline than capacity this quarter',
      'Consultancies that need a delivery arm they do not want to employ',
    ],
    included: [
      { title: 'Complete invisibility', body: 'No branding, no credits, no contact with your client unless you ask for it. We can join calls as your team if that helps.' },
      { title: 'Your standards', body: 'Your stack, your conventions, your QA checklist. We work the way you already work.' },
      { title: 'Fixed quotes you can mark up', body: 'A firm number before you quote your client, so you know your margin before you commit to it.' },
      { title: 'Code handed to you', body: 'Your repository, your hosting, your client. Nothing about the delivery depends on us afterwards.' },
      { title: 'Capacity that flexes', body: 'One project this month, four the next. You are not carrying a team between wins.' },
      { title: 'A single point of contact', body: 'One lead who knows your agency, rather than a different account manager each time.' },
    ],
    how: [
      { title: 'Send us the brief', body: 'The scope you are quoting, or the one you have already won. We come back with a fixed price and a timeline, usually within two working days.' },
      { title: 'You quote your client', body: 'At whatever margin you choose. We are a cost line, not a partner in the deal.' },
      { title: 'We build to your standards', body: 'In your stack and your conventions, with progress visible to you throughout.' },
      { title: 'You deliver it', body: 'Under your name. We hand you everything and disappear.' },
    ],
    proof: ['errormakesclever', 'cutscoffeestudio', 'narpaviproperties'],
    faqs: [
      { q: 'Will our client ever find out?', a: 'Not from us. We sign NDAs, we use no branding, our name appears nowhere in the deliverable, and we do not list white-label work in our portfolio.' },
      { q: 'Can you join client calls?', a: 'Yes, as a member of your team, if that is what the project needs. Many agencies prefer it for technical discussions.' },
      { q: 'What if the client changes the scope mid-project?', a: 'We re-quote the change and you decide what to pass on. The quote stays fixed against the agreed scope so your margin is never the thing that absorbs a surprise.' },
      { q: 'Do you work with agencies outside India?', a: 'Most of our white-label work is for agencies abroad, where the rate difference is the whole point. The UK, Australia and the Gulf are common.' },
    ],
    related: ['dedicated-development-team', 'software-development-outsourcing', 'saas-development'],
    markets: ['united-kingdom', 'australia', 'united-states', 'mumbai'],
  },
  {
    slug: 'saas-development',
    name: 'SaaS development',
    n: '04',
    seoTitle: 'SaaS Development Company | Crewmate',
    description:
      'Multi-tenant architecture, billing, onboarding and the infrastructure to scale: the parts of a SaaS product that stay invisible until they break.',
    keywords:
      'SaaS development company, build a SaaS product, SaaS application development, multi-tenant application development, subscription billing integration, SaaS MVP development, outsourced SaaS product team',
    hero: ['Build it', { t: 'to be sold', i: true }],
    lede: 'A SaaS product is a business model with software attached. We build both halves.',
    intro:
      'Most failed SaaS products are not failed software. They are products where sign-up leaked, onboarding confused people, billing broke quietly, or the architecture could not take the second big customer. We build the parts that are invisible until they go wrong: tenancy, billing, permissions, onboarding and the numbers that tell you whether any of it is working.',
    who: [
      'Founders turning a service business into a product',
      'Companies with an internal tool worth selling to their industry',
      'SaaS teams who need a second crew to reach the roadmap',
      'Businesses replacing a spreadsheet that their whole market also uses',
    ],
    included: [
      { title: 'Multi-tenant architecture', body: 'Proper separation between customers from day one. Retrofitting tenancy into a single-tenant app is one of the most expensive rebuilds there is.' },
      { title: 'Subscriptions and billing', body: 'Plans, trials, upgrades, proration, failed payments and dunning, integrated with Stripe, Razorpay or whatever suits your market.' },
      { title: 'Onboarding that converts', body: 'The path from sign-up to first value, designed deliberately, because that is where most trials are lost.' },
      { title: 'Roles and permissions', body: 'Teams, invitations and access levels, built in early rather than bolted on when your first enterprise customer asks.' },
      { title: 'Product analytics', body: 'Activation, retention and churn visible to you, so decisions come from behaviour rather than opinion.' },
      { title: 'Infrastructure that scales', body: 'Monitoring, backups, staging and deployment set up so growth is a cost question rather than a crisis.' },
    ],
    how: [
      { title: 'Shape the product', body: 'What it does, who pays, what the first version must prove. Usually a shorter list than you arrived with.' },
      { title: 'Build the first version', body: 'The smallest thing real customers can use and be billed for.' },
      { title: 'Launch and learn', body: 'Ship it, watch what people do, fix what the data shows rather than what we assumed.' },
      { title: 'Scale what works', body: 'Features, integrations and infrastructure, in the order the business needs them.' },
    ],
    proof: ['errormakesclever', 'townscholar', 'vistatech'],
    faqs: [
      { q: 'How much does a SaaS product cost to build?', a: 'A focused first version is usually a few months of work; a mature platform is a continuing investment. We scope it in stages so you can decide after each one, and we would rather quote a small first stage honestly than a big one optimistically.' },
      { q: 'Can you take over an existing SaaS product?', a: 'Yes. We audit it first and give you a straight assessment, including when the honest answer is that it should be rebuilt.' },
      { q: 'Do you handle the infrastructure too?', a: 'Yes: hosting, monitoring, backups, deployment and security. You own all of it.' },
      { q: 'What about AI features?', a: 'Increasingly a part of these builds. We will tell you where AI genuinely improves the product and where it is a feature nobody asked for.' },
    ],
    related: ['mvp-development', 'dedicated-development-team', 'crm-and-erp-development'],
    markets: ['singapore', 'bangalore', 'united-states', 'europe'],
  },
  {
    slug: 'mvp-development',
    name: 'MVP development',
    n: '05',
    seoTitle: 'MVP Development Company for Founders | Crewmate',
    description:
      'A first version real users can use, scoped to prove the one thing that is actually uncertain. Built in weeks, instrumented, and read honestly.',
    keywords:
      'MVP development company, build an MVP, MVP development services, startup MVP developer, rapid prototype development, minimum viable product development India, MVP for founders',
    hero: ['Prove it', { t: 'before you build it', i: true }],
    lede: 'A first version that answers the question your business actually depends on. Nothing else.',
    intro:
      'The expensive mistake is not building the wrong feature. It is building forty features before finding out which one mattered. An MVP is an argument about scope: what is the single thing that, if it turns out to be false, means none of the rest is worth building? We build that, put it in front of real users, and let the answer decide what comes next.',
    who: [
      'Founders with a clear idea and a limited runway',
      'Businesses testing a new product line before committing to it',
      'Teams that need something real to show investors or first customers',
      'Anyone who has been quoted a year for something that should take weeks',
    ],
    included: [
      { title: 'A scoping session that cuts', body: 'We spend the first conversation removing things. The list you arrive with is almost always bigger than the one you need.' },
      { title: 'A real product, not a prototype', body: 'Something users can sign into and use, with real data. Clickable mockups do not produce real answers.' },
      { title: 'Design that does not look provisional', body: 'A first version still has to be credible to the person deciding whether to pay for it.' },
      { title: 'Analytics from day one', body: 'Instrumented before launch, because an MVP you cannot measure has not answered anything.' },
      { title: 'Built to be extended', body: 'Deliberate shortcuts, documented, so the next stage builds on it rather than around it.' },
      { title: 'A straight read of the result', body: 'When the numbers say the idea is not working, we will tell you that too.' },
    ],
    how: [
      { title: 'Find the real question', body: 'What has to be true for this business to work? That is what the MVP tests.' },
      { title: 'Cut to the smallest version', body: 'The least software that answers it, with a fixed price and a fixed date.' },
      { title: 'Build and ship', body: 'Typically weeks. You see it on staging from the first week.' },
      { title: 'Read the result', body: 'Real usage, honestly interpreted, and a decision about what to do next.' },
    ],
    proof: ['vistatech', 'townscholar', 'cutscoffeestudio'],
    faqs: [
      { q: 'How long does an MVP take?', a: 'Typically six to twelve weeks, depending on how much we manage to cut. The scoping conversation affects the timeline more than the engineering does.' },
      { q: 'What if the MVP shows the idea does not work?', a: 'Then it did its job, at a fraction of what finding out later would have cost. We will say so plainly rather than proposing another phase.' },
      { q: 'Will we have to rebuild it later?', a: 'Some of it, probably, and that is fine. We document the shortcuts so you know which are deliberate and when each one starts to matter.' },
      { q: 'Do you take equity instead of fees?', a: 'No. We work for fees, which keeps the advice honest.' },
    ],
    related: ['saas-development', 'dedicated-development-team', 'software-development-outsourcing'],
    markets: ['bangalore', 'singapore', 'dubai', 'united-states'],
  },
  {
    slug: 'crm-and-erp-development',
    name: 'CRM and ERP development',
    n: '06',
    seoTitle: 'Custom CRM & ERP Development Company | Crewmate',
    description:
      'Custom CRM and ERP shaped around how you already work: one customer record, one order pipeline, real reporting, integrated with the tools you keep.',
    keywords:
      'custom CRM development, ERP software development company, CRM development India, custom ERP system, CRM for small business, order management system development, business process automation',
    hero: ['One record,', { t: 'not five', i: true }],
    lede: 'A system built around how you already work, rather than a subscription that makes you work its way.',
    intro:
      'Almost every growing business arrives at the same mess: a CRM half the team ignores, a spreadsheet holding the real process, approvals in email and a monthly report somebody rebuilds by hand. Off-the-shelf tools do not fix that, because the problem is the gap between how the tool thinks and how you actually operate. We build into that gap, and we keep whatever is genuinely working.',
    who: [
      'Businesses whose real process lives in a spreadsheet nobody wants to touch',
      'Teams that have outgrown a generic CRM but dread replacing it',
      'Companies re-entering the same data into three systems',
      'Owners who want one honest number instead of three conflicting reports',
    ],
    included: [
      { title: 'One customer record', body: 'Every enquiry, quote, order, payment and conversation in one place, visible to the people who need it.' },
      { title: 'Your pipeline, your stages', body: 'Built around how you actually sell and deliver, not a template that renames your process.' },
      { title: 'Quotes, orders and invoicing', body: 'Connected, so a won deal becomes an order and an invoice without anyone retyping it.' },
      { title: 'Stock, jobs and dispatch', body: 'For businesses that make or move things: what you hold, what is owed, what has shipped.' },
      { title: 'Integrations with what you keep', body: 'Tally, Zoho, payment gateways, WhatsApp, email and the rest. We connect rather than replace where connecting is cheaper.' },
      { title: 'Reporting people trust', body: 'Live numbers from the system of record, so the monthly report is read rather than rebuilt.' },
    ],
    how: [
      { title: 'Map the real process', body: 'Not the documented one. We sit with the people doing the work and write down what actually happens.' },
      { title: 'Design around it', body: 'A system that matches the process, with the few places where the process itself should change called out honestly.' },
      { title: 'Build in stages', body: 'The most painful part first, in use within weeks, so the value starts before the whole thing is finished.' },
      { title: 'Migrate and train', body: 'Existing data moved in, the team trained, and support while the habits change.' },
    ],
    proof: ['narpaviproperties', 'insightconsulting', 'hrlearnershub'],
    faqs: [
      { q: 'Should we build custom or buy Zoho or Salesforce?', a: 'Buy, if your process is ordinary. Build, if the way you work is part of why customers choose you. We will tell you which we think you are, including when the answer costs us the project.' },
      { q: 'Can you integrate with Tally?', a: 'Yes. Accounting integration is routine, and nobody should be entering an invoice twice.' },
      { q: 'What about our existing data?', a: 'Migration is part of the project: we clean it, map it and move it, and you sign off on a test migration before the real one.' },
      { q: 'Will our team actually use it?', a: 'That depends on whether it is faster than what they do now. We design for the person entering the data, not just the person reading the report.' },
    ],
    related: ['software-development-outsourcing', 'whatsapp-business-automation', 'saas-development'],
    markets: ['chennai', 'coimbatore', 'dubai', 'delhi-ncr'],
  },
  {
    slug: 'whatsapp-business-automation',
    name: 'WhatsApp business automation',
    n: '07',
    seoTitle: 'WhatsApp Business API Automation & Chatbots | Crewmate',
    description:
      'WhatsApp Business API automation: instant lead response, AI agents, booking and payment reminders, connected to your CRM. For India and the Gulf.',
    keywords:
      'WhatsApp business automation, WhatsApp Business API integration, WhatsApp chatbot development, WhatsApp CRM integration, automated lead response WhatsApp, WhatsApp marketing automation India',
    hero: ['Reply first,', { t: 'every time', i: true }],
    lede: 'The business that answers in thirty seconds usually wins the customer. That can be automatic.',
    intro:
      'In India and the Gulf, WhatsApp is where business actually happens, and the deciding factor is usually speed. An enquiry answered in half a minute converts at a different rate from one answered tomorrow morning. We connect WhatsApp to your website, your CRM and your calendar so the first reply is instant, the follow-ups happen on their own, and a human picks up only when it is worth their time.',
    who: [
      'Businesses losing enquiries because nobody replied in time',
      'Clinics, salons, venues and institutes that live on bookings',
      'Sales teams chasing the same follow-ups by hand every week',
      'Anyone answering the same twenty questions all day',
    ],
    included: [
      { title: 'Official API, not a workaround', body: 'Proper WhatsApp Business API with a verified number and approved templates, so you are not one policy change from losing the channel.' },
      { title: 'Instant first reply', body: 'A form, ad or missed call triggers an acknowledgement in seconds, with the information that answers the obvious next question.' },
      { title: 'An AI agent for the routine', body: 'Handles the questions it can, collects what you need to qualify a lead, and hands over to a person at the right moment.' },
      { title: 'Connected to your CRM', body: 'Every conversation attached to the customer record, so nothing is stranded on one salesperson’s phone.' },
      { title: 'Bookings and reminders', body: 'Appointments confirmed and reminded automatically, which is usually the cheapest way to cut no-shows.' },
      { title: 'Payment follow-up', body: 'Invoices, reminders and receipts that go out on schedule rather than when someone remembers.' },
    ],
    how: [
      { title: 'Set up the number', body: 'Business verification, API access and approved message templates. We handle the paperwork.' },
      { title: 'Design the conversation', body: 'What is answered automatically, what is qualified, and exactly when a human takes over.' },
      { title: 'Connect the systems', body: 'Website, CRM, calendar and payments, so the conversation updates everything it should.' },
      { title: 'Measure and tune', body: 'Response times, conversion and handover quality, adjusted from what actually happens.' },
    ],
    proof: ['cutscoffeestudio', 'sarancastle', 'vistatech'],
    faqs: [
      { q: 'Do we need the official WhatsApp Business API?', a: 'For anything automated at volume, yes. Unofficial tools get numbers banned, and recovering a number your customers already have is painful.' },
      { q: 'Will customers know they are talking to a bot?', a: 'They should, and we design it that way. An agent that pretends to be human annoys people the moment it slips, and handover to a person should be one message away.' },
      { q: 'Can it work in Tamil or Arabic?', a: 'Yes. Multilingual flows are common, especially for businesses serving both local and international customers.' },
      { q: 'What does it cost to run?', a: 'WhatsApp charges per conversation and the rate varies by country and message type. We will model your actual volume before you commit.' },
    ],
    related: ['crm-and-erp-development', 'software-development-outsourcing', 'dedicated-development-team'],
    markets: ['chennai', 'dubai', 'madurai', 'saudi-arabia'],
  },
];

export const solutions = solutionList;
export const solutionBySlug = Object.fromEntries(solutionList.map((s) => [s.slug, s]));

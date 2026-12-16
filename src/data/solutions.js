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
    slug: 'we-come-to-you',
    group: 'start',
    name: 'We come to you, over tea',
    n: '00',
    seoTitle: 'Business Consultation Over Tea, We Come to You | Crewmate',
    description:
      'Put the kettle on. We come to your place, learn how your business really runs, and plan the tech, marketing and automation it needs. Anywhere in the world.',
    keywords:
      'business consultation, tech and marketing consultant, digital transformation consultant, business automation consultant, free business consultation, consultant who visits your office, technology consultant Chennai, marketing consultant Dubai, business growth consultant, digital consultant near me',
    hero: ['Put the kettle on.', { t: 'We’re coming over.', i: true }],
    lede: 'Wherever you are, we come to you, sit with your team over a tea, and work out what your business actually needs.',
    intro:
      'The best projects we have ever done started at someone’s desk, not in a sales call. You show us how an enquiry really comes in, where the spreadsheet lives, which WhatsApp group runs the place and what keeps you up at night. We drink your tea (or bring the filter coffee), ask a lot of annoying questions, and leave with a plain plan: what to build, what to market, what to automate, and what to leave alone. In Chennai and across Tamil Nadu we drive over. For bigger projects anywhere else — Dubai, Singapore, London, wherever — we pack a bag and fly out. And if a plane is overkill, we put the kettle on at our end and do it on video, cup in hand.',
    who: [
      'Owners who know something is broken but not exactly what',
      'Businesses about to spend on a website, an app or ads, and want a second pair of eyes first',
      'Teams drowning in WhatsApp groups, spreadsheets and copy-paste',
      'Anyone who would rather show than explain',
    ],
    included: [
      { title: 'A walk through your business', body: 'We watch how a lead, an order and a payment actually move today, not how the org chart says they should.' },
      { title: 'Tech that fits', body: 'Where a website, CRM, app or integration would save real hours, and where a spreadsheet is honestly fine.' },
      { title: 'Marketing that sells', body: 'Who your best customers are, where they are found, and which two channels deserve the budget.' },
      { title: 'Automation worth doing', body: 'The repetitive jobs an AI agent or a WhatsApp flow can take off your plate this month.' },
      { title: 'A one-page plan', body: 'What to do first, what it costs and what it should return. Yours to keep, whether or not you hire us.' },
      { title: 'Tea, obviously', body: 'Masala chai, filter coffee, karak or a flat white. We adapt. The questions stay just as annoying.' },
    ],
    how: [
      { title: 'Say hello', body: 'A message or a call. Tell us where you are and what is bugging you.' },
      { title: 'We come over', body: 'In person in Tamil Nadu, a flight for bigger projects abroad, or a video call with the kettle on.' },
      { title: 'We figure it out', body: 'A few hours with you and your team, looking at how the business really runs.' },
      { title: 'You get the plan', body: 'A one-page plan in a few days. Build it with us, with someone else, or yourselves.' },
    ],
    proof: ['vistatech', 'narpaviproperties', 'insightconsulting'],
    faqs: [
      { q: 'Do you really come to our office?', a: 'In Chennai and across Tamil Nadu, yes, routinely. Outside Tamil Nadu and abroad, we fly out when the project is big enough to justify it, and we agree that up front. Otherwise we do the same session on video, and it works better than you would think.' },
      { q: 'Is the first conversation free?', a: 'The first call is always free. A full on-site discovery session for a larger project is scoped and agreed with you before anyone books a ticket.' },
      { q: 'What do we need to prepare?', a: 'Nothing fancy. Access to the people who do the work, a look at your current tools and numbers, and a kettle.' },
      { q: 'Do we have to hire you afterwards?', a: 'No. The plan is yours. Most people do carry on with us, because the crew who wrote it already understands the business.' },
    ],
    related: ['outsourced-cmo', 'software-development-outsourcing', 'whatsapp-business-automation'],
    markets: ['chennai', 'coimbatore', 'dubai', 'singapore'],
  },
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

  {
    slug: 'hire-developers',
    name: 'Hire freelance developers',
    n: '16',
    seoTitle: 'Hire Freelance Developers from India | Crewmate',
    description:
      'Hire us as your freelance developers: book by the task, week or month, talk to us directly, and get a full crew behind every job. More than a freelancer.',
    keywords:
      'hire freelance developers, freelance developer India, hire developers, hire offshore developers, outsource developer team, hire remote developers, freelance web developer, freelance app developer, hire React developer, hire full stack developer, freelance developer Dubai, freelance developer Singapore',
    hero: ['Your freelance developers,', { t: 'and then some', i: true }],
    lede: 'Hire us the way you would hire a freelancer. Get a whole crew doing the work.',
    intro:
      'You want what a freelancer gives you: someone you message directly, who picks up the job quickly, charges for the work and not for overheads, and gets on with it. That is exactly how we work. The difference is what turns up. Behind the developer you talk to there is a designer, a tester, a senior developer reviewing the code and someone who keeps the servers running. So you hire one freelancer and the job gets done like a team did it. A small fix today, a feature next week, a whole app next quarter: same people, same chat, no agency paperwork.',
    who: [
      'Anyone who needs a developer this week, not after a hiring process',
      'Founders with a list of fixes and features and no developer',
      'Businesses that want one go-to tech person they can just message',
      'Agencies that need extra developers who quietly deliver under their name',
    ],
    included: [
      { title: 'Book us like a freelancer', body: 'By the task, by the week or by the month. Fixed quotes for clear jobs, hourly or monthly for ongoing work.' },
      { title: 'Talk straight to the developer', body: 'WhatsApp, Slack or a call. No account managers relaying messages.' },
      { title: 'A crew behind every job', body: 'Design, testing, code review and DevOps come with it, so you get more than one person’s skills for the price of hiring one.' },
      { title: 'We do not disappear', body: 'Ill, on leave or busy is our problem, not yours. Someone else in the crew picks it up and the work keeps moving.' },
      { title: 'Any stack you need', body: 'React, Next.js, Node, Python, Laravel, WordPress, Shopify, React Native and Flutter, plus hosting on AWS, Google Cloud and Cloudflare.' },
      { title: 'Everything is yours', body: 'Code, accounts and IP handed to you, NDA signed before we start.' },
    ],
    how: [
      { title: 'Message us the job', body: 'A bug, a page, a feature or a whole app. A screenshot and two lines is enough to start.' },
      { title: 'Get a quote the same day', body: 'A fixed price for clear jobs, or a weekly or monthly rate for ongoing work.' },
      { title: 'Watch it get done', body: 'Progress on a staging link, updates in the chat you already use.' },
      { title: 'Keep us on call', body: 'Next job, just message. We already know your product.' },
    ],
    proof: ['errormakesclever', 'townscholar', 'vistatech'],
    faqs: [
      { q: 'Are you freelancers or an agency?', a: 'Both, in the way that suits you. You hire and talk to us like freelancers: direct, quick, no contracts thicker than the job. The work is done by a crew, so it comes with design, testing and review that a single freelancer cannot give you.' },
      { q: 'Can I hire you for a small job?', a: 'Yes. A fix, a landing page or a single feature is a normal first job. Most of our long-term clients started that way.' },
      { q: 'How fast can you start?', a: 'Usually the same week, often the same day for small fixes.' },
      { q: 'Do you work for clients outside India?', a: 'Yes. The Gulf and Singapore share most of our working day; the UK, Europe, Australia and the US get updates at the start of their morning.' },
    ],
    related: ['dedicated-development-team', 'software-development-outsourcing', 'hire-marketers'],
    markets: ['dubai', 'singapore', 'united-kingdom', 'united-states'],
  },

  /* ------------------------------------------------------------------ Grow
   * The marketing side of the house. Same rules as above: each page answers
   * one buyer's worry, names only work we did, and promises no numbers.
   * `group: 'grow'` puts them in their own band on /solutions.
   */
  {
    slug: 'digital-marketing-outsourcing',
    group: 'grow',
    name: 'Outsourced digital marketing',
    n: '08',
    seoTitle: 'Outsource Digital Marketing to India | Crewmate',
    description:
      'A full digital marketing team from India: SEO, ads, content, social and email, run against your sales numbers rather than vanity metrics.',
    keywords:
      'outsource digital marketing, outsource digital marketing to India, digital marketing agency India, outsourced marketing team, offshore digital marketing agency, digital marketing services for small business, digital marketing agency Dubai, digital marketing agency Singapore',
    hero: ['A marketing team,', { t: 'not a vendor list', i: true }],
    lede: 'SEO, ads, content, social and email from one crew that reports against sales, not likes.',
    intro:
      'Most businesses buy marketing in pieces: a freelancer for social, an agency for ads, somebody’s nephew for the website, and nobody who connects any of it to revenue. Each vendor reports its own numbers and all of them look fine while sales stay flat. We run the whole thing as one team, with one plan, wired into the CRM so every rupee, dirham or dollar of spend can be followed to the enquiry and the sale it produced.',
    who: [
      'Owner-run businesses doing their own marketing at midnight',
      'Companies paying three marketing vendors who never talk to each other',
      'Brands in the Gulf, Singapore, the UK or the US who need senior marketing at Indian cost',
      'Teams with one marketer who needs hands, not another strategy deck',
    ],
    included: [
      { title: 'One plan, one owner', body: 'A quarterly plan with goals tied to revenue, and one account lead who answers for all of it.' },
      { title: 'Search: SEO and Google Ads', body: 'Capturing the people already looking for what you sell, organically and paid, with the two planned together so they do not bid against each other.' },
      { title: 'Social and paid social', body: 'Meta, Instagram and LinkedIn content and ads, made for the platform rather than resized from a brochure.' },
      { title: 'Content that ranks and sells', body: 'Pages, articles and videos built around the questions your buyers actually ask before they pay.' },
      { title: 'Email and WhatsApp follow-up', body: 'The sequences that turn an enquiry into a conversation, because most leads are lost after the click, not before it.' },
      { title: 'Reporting against sales', body: 'Spend, leads, cost per lead and closed revenue on one dashboard, connected to the CRM rather than screenshotted from ad platforms.' },
    ],
    how: [
      { title: 'Audit what exists', body: 'Your site, ads, search presence, CRM and the numbers behind them. Usually there is money already leaking that we fix before spending more.' },
      { title: 'Write the plan', body: 'Channels, budget, content and targets for the quarter, in writing, signed off by you.' },
      { title: 'Run it weekly', body: 'Campaigns live, content shipping, tests running. A short written update every week.' },
      { title: 'Review monthly', body: 'What worked gets budget, what did not gets cut. The plan changes on evidence, not on mood.' },
    ],
    proof: ['vistatech', 'errormakesclever', 'agneljohn'],
    faqs: [
      { q: 'Can a team in India market to customers in Dubai, Singapore or London?', a: 'Yes, and the platforms do not care where the operator sits. What matters is understanding the buyer: we research each market before writing a word, and we use native reviewers for language and tone where a market needs it.' },
      { q: 'What does it cost?', a: 'A monthly retainer for the team, plus your ad spend paid directly to the platforms. We quote after the audit, because the right budget depends on what is already working.' },
      { q: 'Do we own the ad accounts and the content?', a: 'Always. Accounts are created in your name, or we are added to yours. If we part ways, nothing has to be rebuilt.' },
      { q: 'How soon will we see results?', a: 'Paid campaigns show signal within weeks. SEO takes months. We will tell you which parts of the plan are quick and which are slow, rather than promising everything in thirty days.' },
    ],
    related: ['outsourced-cmo', 'seo-services', 'performance-marketing'],
    markets: ['dubai', 'singapore', 'united-kingdom', 'united-states'],
  },
  {
    slug: 'outsourced-cmo',
    group: 'grow',
    name: 'Outsourced CMO',
    n: '09',
    seoTitle: 'Outsourced & Fractional CMO Services | Crewmate',
    description:
      'A fractional CMO who owns your marketing strategy, budget and numbers, with a crew to execute it. Senior marketing leadership without the full-time salary.',
    keywords:
      'outsourced CMO, fractional CMO, part time CMO, CMO as a service, fractional marketing director, virtual CMO India, fractional CMO Dubai, fractional CMO for startups, marketing leadership for small business',
    hero: ['A CMO,', { t: 'with a crew attached', i: true }],
    lede: 'Senior marketing leadership that sets the strategy and then has the team to actually run it.',
    intro:
      'A full-time CMO is a big hire for a business that is not yet sure what marketing should do for it. A fractional CMO answers that question first. The usual problem with fractional leaders is that they leave a strategy behind and nobody to execute it. Ours comes with a crew: the person who writes the plan sits with the people who build the pages, run the ads and set up the automation, so the strategy is tested in weeks rather than discussed for a quarter.',
    who: [
      'Founders who are still the head of marketing by default',
      'Businesses spending on marketing without anyone senior owning the result',
      'Companies preparing for a launch, a new market or a fundraise',
      'Teams with good executors and no strategic direction',
    ],
    included: [
      { title: 'Positioning and the offer', body: 'Who you are for, why they should pick you and what exactly they are buying. Most marketing problems are really offer problems.' },
      { title: 'A channel strategy', body: 'Which two or three channels deserve the budget, which ones to ignore, and why.' },
      { title: 'Budget ownership', body: 'Where every unit of spend goes, what it is expected to return and when to pull it.' },
      { title: 'A crew to execute', body: 'Designers, developers, performance marketers and writers, already working together, so the plan becomes campaigns in days.' },
      { title: 'Board-ready reporting', body: 'One honest page each month: spend, pipeline, revenue and what we are changing.' },
      { title: 'Hiring when you are ready', body: 'When it is time for an in-house team, we help you write the roles, interview and hand over.' },
    ],
    how: [
      { title: 'Diagnose', body: 'Two to three weeks to understand the business, the customers, the numbers and what has been tried.' },
      { title: 'Set the strategy', body: 'A written plan for the next two quarters, with targets and a budget.' },
      { title: 'Execute with the crew', body: 'Campaigns, pages, funnels and automation, built and run by the team behind the CMO.' },
      { title: 'Lead monthly', body: 'Reviews, decisions and course corrections, with the CMO answerable for the result.' },
    ],
    proof: ['errormakesclever', 'vistatech', 'insightconsulting'],
    faqs: [
      { q: 'What is the difference between a fractional CMO and an agency?', a: 'An agency executes the brief you give it. A CMO decides what the brief should be, owns the budget and answers for the outcome. Ours does both because the crew is attached.' },
      { q: 'How many days a month is it?', a: 'It depends on the stage. Most clients start with a few days a month of senior time plus the crew’s execution hours, and adjust as the plan takes hold.' },
      { q: 'Can a fractional CMO work across time zones?', a: 'Yes. Strategy and reviews happen in a fixed overlap window; execution runs while you sleep. For the Gulf and Southeast Asia the overlap is most of the day.' },
      { q: 'Will you replace our current agency?', a: 'Not necessarily. Sometimes the right move is to keep a specialist and give them a better brief. We will say which.' },
    ],
    related: ['digital-marketing-outsourcing', 'market-research', 'sales-funnel-setup'],
    markets: ['dubai', 'singapore', 'australia', 'bangalore'],
  },
  {
    slug: 'sales-funnel-setup',
    group: 'grow',
    name: 'Sales funnel setup',
    n: '10',
    seoTitle: 'Done-For-You Sales Funnel Setup, One-Time Build | Crewmate',
    description:
      'A one-time, done-for-you sales funnel: landing page, lead capture, CRM, WhatsApp and email follow-up, payments and tracking, built for your type of business.',
    keywords:
      'sales funnel setup, done for you sales funnel, sales funnel agency, marketing funnel setup, lead generation funnel, funnel building service, landing page and funnel, webinar funnel, course funnel, sales funnel India',
    hero: ['Built once,', { t: 'sells every day', i: true }],
    lede: 'A complete funnel from first click to paid customer, built in one go, handed over and yours to keep.',
    intro:
      'A funnel is not a landing page. It is the whole path: the ad or post that gets attention, the page that makes the offer, the form that captures the lead, the message that arrives in thirty seconds, the follow-ups over the next week, the payment, and the tracking that tells you where it leaks. Most businesses have two of those pieces and wonder why ads do not pay. We build all of it in one fixed-price project, shaped for your kind of business, because a coach, a clinic and a builder do not sell the same way.',
    who: [
      'Businesses running ads that bring clicks and no customers',
      'Coaches, trainers and course creators launching an offer',
      'Service businesses that need a steady, predictable flow of enquiries',
      'Anyone who wants a funnel they own, not a monthly retainer',
    ],
    included: [
      { title: 'Offer and page', body: 'The offer sharpened, then a fast, mobile-first landing page written to sell it.' },
      { title: 'Lead capture that qualifies', body: 'Forms that ask the right two or three questions, so sales talks to buyers rather than browsers.' },
      { title: 'Instant follow-up', body: 'WhatsApp and email within seconds of sign-up, then a sequence that runs on its own for days.' },
      { title: 'CRM pipeline', body: 'Every lead lands in a pipeline with stages, owners and reminders, not in someone’s inbox.' },
      { title: 'Payments and booking', body: 'Razorpay, Stripe or a calendar booking at the end of the path, so the funnel can close as well as capture.' },
      { title: 'Tracking end to end', body: 'Pixel, conversion API and analytics set up so you can see the cost per sale, not just the cost per click.' },
    ],
    how: [
      { title: 'Pick the funnel', body: 'We choose the shape that fits your business: webinar, consultation, free trial, site visit, booking or direct purchase.' },
      { title: 'Fixed scope and price', body: 'One written quote for the whole build. No retainer required.' },
      { title: 'Build in two to four weeks', body: 'Page, automations, CRM and tracking, tested end to end with real sign-ups before launch.' },
      { title: 'Hand over', body: 'Everything in your accounts, with a short video walkthrough. Optional support if you want us to run traffic to it.' },
    ],
    proof: ['agneljohn', 'vistatech', 'hrlearnershub'],
    faqs: [
      { q: 'Is it really a one-time cost?', a: 'The build is. You will pay the tools directly — hosting, CRM, WhatsApp API, email — and those are usually modest. Running ads or managing the funnel afterwards is optional and quoted separately.' },
      { q: 'Do you build funnels for my type of business?', a: 'We have funnel shapes for coaches, training institutes, real estate, clinics, restaurants, ecommerce, B2B services and venues. See the funnel pages for each.' },
      { q: 'Which tools do you use?', a: 'Whatever fits: a custom page on your own site, or tools like GoHighLevel, Systeme, HubSpot or Zoho. We prefer what you will keep using, and we avoid locking you into anything of ours.' },
      { q: 'Can you also bring the traffic?', a: 'Yes. Performance marketing and SEO are separate services and pair naturally with a funnel.' },
    ],
    related: ['performance-marketing', 'whatsapp-business-automation', 'digital-marketing-outsourcing'],
    markets: ['chennai', 'dubai', 'singapore', 'australia'],
  },
  {
    slug: 'seo-services',
    group: 'grow',
    name: 'SEO and AI search',
    n: '11',
    seoTitle: 'SEO Services & AI Search Optimisation (GEO) | Crewmate',
    description:
      'Technical, local and international SEO, plus optimisation for Google AI Overviews and ChatGPT search. Rankings that bring enquiries, not just traffic.',
    keywords:
      'SEO services, SEO company India, international SEO agency, local SEO services, generative engine optimization, GEO services, AI search optimization, ChatGPT SEO, Google AI Overviews optimization, SEO agency Dubai, SEO company Chennai, technical SEO audit',
    hero: ['Found on Google,', { t: 'and in the answer', i: true }],
    lede: 'Rankings on Google and citations in AI answers, for the searches that turn into enquiries.',
    intro:
      'Search changed. A growing share of Google results now open with an AI-written answer, and a growing share of buyers ask ChatGPT before they ask Google. Both still pull from websites, and both reward the same thing: pages that answer a specific question clearly, with facts, structure and evidence that other sites point to. We do classic SEO properly — technical health, local presence, content and links — and we write and mark up pages so AI engines can read, trust and cite them. This site is our own test bed.',
    who: [
      'Local businesses that need to own the map pack in their city',
      'Companies selling across borders who need to rank in more than one country',
      'Businesses whose traffic dropped after Google started showing AI answers',
      'Brands that want to be named when someone asks an AI for a recommendation',
    ],
    included: [
      { title: 'Technical SEO', body: 'Speed, crawlability, indexation, structured data and prerendering, so search engines see every page you built.' },
      { title: 'Local SEO', body: 'Google Business Profile, local pages, reviews and citations, because most local buying starts with “near me”.' },
      { title: 'International SEO', body: 'Market pages, hreflang where it is needed, and content written for each country rather than translated from one.' },
      { title: 'AI search optimisation (GEO)', body: 'Answer-first content, FAQ and entity markup, llms.txt and the facts and sources AI engines prefer to quote.' },
      { title: 'Content that earns rankings', body: 'Guides, comparison and cost pages written for buying intent, not word count.' },
      { title: 'Links and mentions', body: 'Directories, partner sites, digital PR and guest pieces. Earned, never bought from link farms.' },
    ],
    how: [
      { title: 'Audit', body: 'Technical crawl, keyword gaps, competitors, and where AI engines already mention you or your rivals.' },
      { title: 'Fix the foundations', body: 'Technical issues first, because content on a broken site does not rank.' },
      { title: 'Build the pages', body: 'A keyword and question map turned into pages, in priority order of commercial value.' },
      { title: 'Report on enquiries', body: 'Rankings, AI citations, traffic and, most importantly, the leads search produced.' },
    ],
    proof: ['vistatech', 'errormakesclever', 'narpaviproperties'],
    faqs: [
      { q: 'Is SEO dead because of AI answers?', a: 'No. AI answers are built from web pages, so the sites that rank and are clearly written are the ones that get cited. What has changed is that thin pages written for keywords now lose twice: in rankings and in citations.' },
      { q: 'How long does SEO take?', a: 'Technical fixes show within weeks. New pages usually take three to six months to rank for competitive terms, faster for local and long-tail searches. Anyone promising page one in a fortnight is selling something else.' },
      { q: 'Do you guarantee rankings?', a: 'No, and you should be wary of anyone who does. We commit to the work, the reporting and an honest read of what is and is not moving.' },
      { q: 'Can you do SEO for Dubai or Singapore from India?', a: 'Yes. Search is not local to the operator. We research each market’s queries and competitors separately, and use local business details and reviews where the client has them.' },
    ],
    related: ['market-research', 'digital-marketing-outsourcing', 'white-label-digital-marketing'],
    markets: ['chennai', 'dubai', 'singapore', 'united-kingdom'],
  },
  {
    slug: 'market-research',
    group: 'grow',
    name: 'Market and SEO research',
    n: '12',
    seoTitle: 'Market Research & SEO Keyword Research Services | Crewmate',
    description:
      'Creative market research before you spend: buyer interviews, competitor teardown, keyword and demand data, and the angle that makes your offer different.',
    keywords:
      'market research services, SEO keyword research service, competitor analysis agency, market research for startups, go to market research, customer research, market entry research India, market research Dubai, demand research',
    hero: ['Know the market', { t: 'before you pay for it', i: true }],
    lede: 'Research that tells you who buys, what they search, who you are up against and the angle nobody is using.',
    intro:
      'Most marketing budgets are spent testing guesses that a fortnight of research would have answered. Who actually buys this? What words do they use? What are competitors saying, and what are they not saying? Where is there demand with nobody serving it well? We combine search data, competitor teardowns, ad library research and real conversations with buyers, and turn it into decisions: the market to enter, the offer to lead with, the keywords to own and the creative angle to test first.',
    who: [
      'Businesses entering a new city or country',
      'Founders about to launch a product or a new offer',
      'Companies whose marketing works “a bit” and nobody knows why',
      'Agencies who need research behind a pitch',
    ],
    included: [
      { title: 'Demand and keyword data', body: 'What people search, how often, how hard it is to rank, and which searches signal buying intent.' },
      { title: 'Competitor teardown', body: 'Their sites, offers, prices, ads and reviews, read for the gaps they leave open.' },
      { title: 'Buyer interviews', body: 'Conversations with real customers and lost prospects, because the reasons people give are rarely the ones in the brief.' },
      { title: 'Ad and social listening', body: 'What competitors are running, what is getting engagement, and what audiences are complaining about.' },
      { title: 'Positioning and angles', body: 'Three to five creative angles worth testing, each tied to evidence from the research.' },
      { title: 'A plan you can act on', body: 'A short report ending in decisions and a first ninety days, not a hundred slides of charts.' },
    ],
    how: [
      { title: 'Set the question', body: 'One decision the research must support: which market, which offer, which channel.' },
      { title: 'Gather', body: 'Search data, competitor review, listening and interviews over two to three weeks.' },
      { title: 'Synthesise', body: 'Patterns, gaps and the angles they point to.' },
      { title: 'Decide', body: 'A working session to turn findings into a plan, and optionally our crew to run it.' },
    ],
    proof: ['vistatech', 'errormakesclever'],
    faqs: [
      { q: 'How is this different from a keyword report?', a: 'A keyword report tells you what people type. This tells you why they buy, who else they consider and what would make them pick you. Keywords are one input, not the output.' },
      { q: 'Can you research markets outside India?', a: 'Yes. The Gulf, Southeast Asia, the UK, Australia and North America are common. We use local search data for each, and recruit interviewees from the target market where the project needs them.' },
      { q: 'How long does it take?', a: 'Usually two to four weeks, depending on how many interviews and markets are involved.' },
      { q: 'Do we have to hire you to execute it?', a: 'No. The report is yours to use with anyone. Many clients do continue with us because the crew already understands the findings.' },
    ],
    related: ['outsourced-cmo', 'seo-services', 'guerrilla-marketing'],
    markets: ['dubai', 'singapore', 'saudi-arabia', 'united-states'],
  },
  {
    slug: 'guerrilla-marketing',
    group: 'grow',
    name: 'Guerrilla and unconventional marketing',
    n: '13',
    seoTitle: 'Guerrilla & Unconventional Marketing Agency | Crewmate',
    description:
      'Unconventional campaigns that get talked about: interactive microsites, stunts, creator collaborations and tiny-price offers, built and run by one crew.',
    keywords:
      'guerrilla marketing agency, unconventional marketing, guerrilla marketing ideas, viral marketing campaign, creative campaign agency, experiential marketing, influencer marketing campaign, low budget marketing ideas, guerrilla marketing India, guerrilla marketing Chennai, unconventional marketing agency Tamil Nadu, creative campaign agency Chennai, best marketing campaign India, guerrilla marketing Dubai',
    hero: ['Marketing people', { t: 'talk about', i: true }],
    lede: 'When you cannot outspend the competition, outthink it. Campaigns built to be shared, not scrolled past.',
    intro:
      'Guerrilla marketing is what you do when the budget is small and the competition is loud. The idea is to make something people want to pass on: a website that is a game, an offer so small it is irresistible, a stunt timed to a moment everybody is already talking about, a collaboration with the creators your buyers already trust. For Error Makes Clever we built Pookie Couple, a Valentine’s love-quiz site that couples played and shared, paired with a ₹14 workshop offer and an influencer push. The idea, the site and the campaign came from one crew, which is the only way an idea like that ships on a deadline.',
    who: [
      'Brands with a launch and a budget smaller than their ambition',
      'Education, consumer and lifestyle brands with a young audience',
      'Businesses tired of ads that look like everyone else’s',
      'Anyone with a calendar moment — a festival, a season, an event — worth owning',
    ],
    included: [
      { title: 'The idea', body: 'A concept built around a cultural moment, a shareable mechanic and a clear commercial goal. Creative that does not sell is a hobby.' },
      { title: 'Interactive microsites', body: 'Quizzes, generators, calculators and games that people play and forward, built fast and built to handle a spike.' },
      { title: 'Tiny-price and tripwire offers', body: 'An offer low enough to remove the decision, that starts a relationship you then grow.' },
      { title: 'Creator and influencer collaborations', body: 'Creators chosen for audience fit rather than follower count, with briefs that let them sound like themselves.' },
      { title: 'Street and real-world stunts', body: 'Physical activations, QR-led experiences and pop-ups that drive people online, planned with local partners where needed.' },
      { title: 'Tracking the buzz to sales', body: 'Every share, sign-up and purchase traced, so the campaign is judged on revenue as well as reach.' },
    ],
    how: [
      { title: 'Find the moment', body: 'A date, a trend or a tension in your market that the campaign can ride.' },
      { title: 'Pitch three ideas', body: 'Each with the mechanic, the offer and how it gets distributed. You pick one.' },
      { title: 'Build and seed', body: 'Site, creative and offer built; creators and early audiences lined up before launch.' },
      { title: 'Launch and amplify', body: 'Go live, watch the data hourly, push what spreads and cut what does not.' },
    ],
    proof: ['errormakesclever'],
    faqs: [
      { q: 'Is guerrilla marketing only for consumer brands?', a: 'No. B2B versions work too — a free tool, a provocative industry report, a stunt at a trade event. The principle is the same: give people a reason to talk about you.' },
      { q: 'What if the campaign does not go viral?', a: 'Plan for that. We build every campaign so it still works as a normal campaign — a good page, a good offer, paid amplification — if organic sharing is modest.' },
      { q: 'Can you run campaigns outside India?', a: 'Digital campaigns, yes, anywhere. Physical activations in the Gulf or Southeast Asia are run with local partners, which we arrange with you.' },
      { q: 'Do you run campaigns in Tamil?', a: 'Yes. We are a Chennai team, and Tamil-first campaigns — copy, creators and cultural moments like Pongal and Deepavali — are home ground for us. Vista Tech teaches live in Tamil, and we built its marketing for that audience.' },
      { q: 'Is it risky?', a: 'Unconventional is not the same as reckless. We check every idea for legal, cultural and brand risk before it goes anywhere near the public.' },
    ],
    related: ['market-research', 'performance-marketing', 'sales-funnel-setup'],
    markets: ['chennai', 'coimbatore', 'madurai', 'dubai', 'singapore', 'mumbai'],
  },
  {
    slug: 'white-label-digital-marketing',
    group: 'grow',
    name: 'White-label digital marketing',
    n: '14',
    seoTitle: 'White Label SEO, PPC & Social Media for Agencies | Crewmate',
    description:
      'White-label SEO, PPC, social media and funnels for agencies in the UK, US, Australia and the Gulf. Your brand, your client, our crew behind you.',
    keywords:
      'white label digital marketing, white label SEO, white label PPC, white label social media management, outsourced SEO for agencies, white label marketing agency India, SEO reseller India, white label Google Ads management',
    hero: ['Your agency,', { t: 'with more hands', i: true }],
    lede: 'SEO, ads, social and funnels delivered under your brand, so you can say yes to every client.',
    intro:
      'Agencies hit the same ceiling: clients want more channels than the team can staff, and every new hire is a bet on next quarter’s pipeline. A white-label marketing partner turns that fixed cost into a variable one. We deliver SEO, paid search, paid social, content and funnels under your brand and to your reporting template. Your client never meets us, you set the margin, and the work comes back on time.',
    who: [
      'Agencies in the UK, US, Australia and the Gulf scaling past their team',
      'Web design studios whose clients keep asking for SEO and ads',
      'Consultants who sell strategy and need a delivery arm',
      'Agencies who want to add a channel without hiring for it',
    ],
    included: [
      { title: 'White-label SEO', body: 'Audits, on-page, content, local and link building, reported in your branded template.' },
      { title: 'White-label PPC', body: 'Google Ads and Meta Ads built, managed and optimised in your client’s accounts.' },
      { title: 'Social media management', body: 'Calendars, design, copy and scheduling, approved by you before anything goes live.' },
      { title: 'Funnels and landing pages', body: 'Pages and automation built to convert the traffic you sell.' },
      { title: 'Your reports, your brand', body: 'Monthly reports and dashboards with your logo and none of ours.' },
      { title: 'Fixed wholesale pricing', body: 'A known cost per client, so you know your margin before you quote.' },
    ],
    how: [
      { title: 'Agree the playbook', body: 'Your standards, tools, approval steps and reporting format.' },
      { title: 'Send the client brief', body: 'We return a plan and a fixed price within two working days.' },
      { title: 'Deliver under your name', body: 'Work done in your client’s accounts, reviewed by you before it ships.' },
      { title: 'Report through you', body: 'Branded reports to you; you present them to the client.' },
    ],
    proof: ['vistatech', 'errormakesclever'],
    faqs: [
      { q: 'Will our clients find out?', a: 'Not from us. NDA as standard, no branding anywhere, and we never contact your clients unless you ask us to join a call as part of your team.' },
      { q: 'Which time zones do you cover?', a: 'The Gulf and Singapore overlap most of the day. UK mornings and US mornings overlap with our afternoon and evening, with written handovers in between.' },
      { q: 'Is there a minimum?', a: 'One client is enough to start. Most agencies test us on one account, then move more.' },
      { q: 'Do you also do white-label development?', a: 'Yes, websites, web apps and automation. See white-label development.' },
    ],
    related: ['white-label-development', 'seo-services', 'performance-marketing'],
    markets: ['united-kingdom', 'australia', 'united-states', 'dubai'],
  },
  {
    slug: 'performance-marketing',
    group: 'grow',
    name: 'Performance marketing',
    n: '15',
    seoTitle: 'Performance Marketing: Google Ads & Meta Ads | Crewmate',
    description:
      'Google Ads and Meta Ads managed against cost per sale, not cost per click. Creative, landing pages and tracking built by the same crew that runs the ads.',
    keywords:
      'performance marketing agency, Google Ads agency, Meta Ads agency, Facebook ads management, PPC management services, lead generation ads, performance marketing India, Google Ads agency Dubai, paid ads agency Singapore',
    hero: ['Ads that', { t: 'pay for themselves', i: true }],
    lede: 'Google and Meta campaigns judged on what they sell, with the page and the follow-up built by the same team.',
    intro:
      'Ads rarely fail because of the targeting. They fail because the landing page is slow, the offer is vague, the lead waits a day for a reply, or nobody can tell which campaign produced which sale. We run Google Ads and Meta Ads with all of that in our hands: the creative, the page, the follow-up automation and the tracking back to revenue. That is what lets us optimise for cost per sale rather than cost per click.',
    who: [
      'Businesses spending on ads without knowing what they get back',
      'Lead-generation businesses: education, real estate, clinics, services',
      'Ecommerce and D2C brands scaling past their first profitable campaign',
      'Companies whose agency reports clicks while sales stay flat',
    ],
    included: [
      { title: 'Account structure', body: 'Campaigns organised by intent and margin, so budget goes where buyers are, not where impressions are cheap.' },
      { title: 'Creative that is tested', body: 'Multiple angles, formats and hooks in rotation, with losers cut quickly.' },
      { title: 'Landing pages we control', body: 'Fast, focused pages built and changed by the same crew that runs the ads.' },
      { title: 'Lead follow-up', body: 'Instant WhatsApp and email replies, because a lead contacted in minutes is worth several contacted tomorrow.' },
      { title: 'Server-side tracking', body: 'Conversion API and offline conversion uploads, so the platforms optimise for real sales.' },
      { title: 'Weekly numbers', body: 'Spend, leads, cost per lead, sales and cost per sale, in plain language.' },
    ],
    how: [
      { title: 'Audit the account', body: 'Wasted spend, broken tracking and the quick wins, before anything new.' },
      { title: 'Fix tracking first', body: 'If the platforms cannot see sales, they cannot optimise for them.' },
      { title: 'Launch and test', body: 'Structured tests on offer, audience and creative, two to four weeks each.' },
      { title: 'Scale what works', body: 'Budget moves to the campaigns producing sales, week by week.' },
    ],
    proof: ['vistatech', 'agneljohn', 'narpaviproperties'],
    faqs: [
      { q: 'What budget do we need?', a: 'Enough to learn something within a month. For most local lead-generation businesses that is a modest daily spend; for competitive international markets it is more. We will recommend a number after the audit.' },
      { q: 'Do you charge a percentage of ad spend?', a: 'We prefer a fixed monthly fee, so we are never rewarded for spending more of your money than the results justify.' },
      { q: 'Do you run ads in Arabic or for Gulf audiences?', a: 'Yes, with native review for Arabic copy. Audiences, placements and costs differ from India, and the plan reflects that.' },
      { q: 'Can you work with our existing creative team?', a: 'Yes. We will brief them with what the data says is working.' },
    ],
    related: ['sales-funnel-setup', 'digital-marketing-outsourcing', 'whatsapp-business-automation'],
    markets: ['chennai', 'dubai', 'singapore', 'australia'],
  },
  {
    slug: 'hire-marketers',
    group: 'grow',
    name: 'Hire freelance marketers',
    n: '17',
    seoTitle: 'Hire Freelance Digital Marketers | Crewmate',
    description:
      'Hire us as your freelance marketers for SEO, ads, social, content or email. Book us like a freelancer and get a strategist, designer and writer with the job.',
    keywords:
      'hire freelance marketers, freelance digital marketer, hire digital marketer India, freelance SEO expert, freelance Facebook ads expert, freelance Google ads expert, freelance social media manager, freelance content writer, hire marketing freelancer, freelance marketer Dubai',
    hero: ['Your freelance marketers,', { t: 'and then some', i: true }],
    lede: 'Hire us like a freelancer for ads, SEO or social. Get a strategist, designer and writer working on it too.',
    intro:
      'Hiring a freelance marketer makes sense: you pay for the work, you talk to the person doing it, and you can start tomorrow. Hire us the same way. Tell us the job — run our Meta ads, fix our SEO, manage our Instagram, write our emails — and we take it on. What you get is more than one marketer. The person on your job has a strategist checking the plan, a designer making the creative and a writer on the copy, so the work looks and performs like it came from a full team, because it did.',
    who: [
      'Businesses that need ads, SEO or social handled starting this week',
      'Owners doing their own marketing who want to hand it to someone they can message',
      'Brands that want one go-to marketer for whatever comes up',
      'Agencies that need extra marketers delivering under their brand',
    ],
    included: [
      { title: 'Book us like a freelancer', body: 'By the job, the campaign or the month. No retainer you cannot get out of.' },
      { title: 'Talk straight to your marketer', body: 'WhatsApp, Slack or a call, with the person actually running your work.' },
      { title: 'Strategy comes with it', body: 'A senior marketer looks at every plan and result, so the work has direction, not just activity.' },
      { title: 'Design and copy included', body: 'Ads, posts and pages made by the crew’s designers and writers, not stock templates.' },
      { title: 'Any channel', body: 'SEO, Google Ads, Meta Ads, Instagram, LinkedIn, YouTube, email, WhatsApp and funnels.' },
      { title: 'Your accounts, your results', body: 'Everything runs in your accounts, with weekly numbers in plain language.' },
    ],
    how: [
      { title: 'Tell us the job', body: 'The channel, the goal and the budget, in a message or a short call.' },
      { title: 'Get a quote the same day', body: 'A fixed price for a campaign, or a monthly rate for ongoing work.' },
      { title: 'We get going', body: 'Live within days, with updates in the chat you already use.' },
      { title: 'Add more when you want', body: 'Another channel, a funnel, a website. Same crew, same chat.' },
    ],
    proof: ['vistatech', 'agneljohn', 'errormakesclever'],
    faqs: [
      { q: 'Are you freelancers or an agency?', a: 'You hire and work with us like freelancers: direct, quick and flexible. The work is done by a crew, so you get strategy, design and copy that a single freelancer would have to buy in.' },
      { q: 'Can I hire you for one campaign?', a: 'Yes. One launch, one month of ads or one SEO fix is a normal way to start.' },
      { q: 'Can you post in Arabic or Tamil?', a: 'Yes, with native review for the language.' },
      { q: 'How fast can you start?', a: 'Usually within the week. Ads and social can be running in days.' },
    ],
    related: ['digital-marketing-outsourcing', 'performance-marketing', 'hire-developers'],
    markets: ['chennai', 'dubai', 'singapore', 'australia'],
  },
];

export const solutions = solutionList;
export const solutionBySlug = Object.fromEntries(solutionList.map((s) => [s.slug, s]));

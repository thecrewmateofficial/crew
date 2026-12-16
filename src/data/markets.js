/**
 * Markets: one page per place Crewmate sells into.
 *
 * These exist to be found. Somebody in Coimbatore searching for a software
 * company, an agency in London looking for a white-label build partner and a
 * founder in Dubai pricing a SaaS team are three different people with three
 * different worries, and a single "we serve worldwide" line answers none of
 * them. Each entry below is written for its own reader.
 *
 * Rules for adding one, so these stay pages worth ranking rather than a wall
 * of near-duplicates:
 *   - `intro`, `edge` and `faqs` must be specific to the market. If the copy
 *     would read the same with the city name swapped, the page should not
 *     exist yet.
 *   - `proof` names real projects from ./portfolio.js. Never list work we did
 *     not do, and never imply a client is based somewhere they are not.
 *   - `presence` is 'clients' only where Crewmate genuinely has them today.
 *     Everywhere else it is 'remote': we can serve the market, and the page
 *     says so plainly instead of pretending to a local office.
 *
 * `tier` drives both the hub grouping and the order we care about: Tamil Nadu
 * first, then the rest of India, then the markets abroad.
 */

/*
 * `label` is the heading; `inPhrase` is the same region inside a sentence,
 * which is not always the same string — "across Middle East" is wrong and
 * "across the Middle East" is right.
 */
export const tiers = [
  { key: 'tamilnadu', label: 'Tamil Nadu', inPhrase: 'Tamil Nadu', blurb: 'Our home ground. On-site when it helps, and the same team either way.' },
  { key: 'india', label: 'India', inPhrase: 'India', blurb: 'Every major business hub, on Indian hours and Indian billing.' },
  { key: 'middleeast', label: 'Middle East', inPhrase: 'the Middle East', blurb: 'A workday that overlaps yours almost completely, from Dubai to Riyadh.' },
  { key: 'apac', label: 'Asia Pacific', inPhrase: 'Asia Pacific', blurb: 'Singapore, Malaysia, Australia and New Zealand, two to seven and a half hours ahead of our desks.' },
  { key: 'global', label: 'Europe & the Americas', inPhrase: 'Europe and the Americas', blurb: 'Overlapping mornings, written handovers and work that moves overnight.' },
];

const marketList = [
  /* ---------------------------------------------------------------- Tamil Nadu */
  {
    slug: 'chennai',
    tier: 'tamilnadu',
    name: 'Chennai',
    region: 'Tamil Nadu',
    country: 'India',
    countryCode: 'IN',
    presence: 'home',
    seoTitle: 'Software Development Company in Chennai | Crewmate',
    description:
      'Websites, custom software, CRM and AI automation for Chennai businesses, built by one connected team. Technology, marketing and operations together.',
    keywords:
      'software development company in Chennai, web development company Chennai, website design Chennai, digital marketing agency Chennai, guerrilla marketing Chennai, creative campaign agency Chennai, hire developers Chennai, CRM development Chennai, AI automation Chennai, app development Chennai, SEO company Chennai, IT company Chennai',
    hero: ['Your crew', { t: 'in Chennai', i: true }],
    lede: 'We are based here. Technology, marketing and automation for Chennai businesses, built by one team that you can sit down with.',
    intro:
      'Crewmate works out of Chennai, which means most of our clients are people we have met. We build for the businesses this city actually runs on: training institutes filling batches, builders selling plots, clinics and studios taking bookings, manufacturers and exporters whose orders still live in spreadsheets and WhatsApp. The work is the same whether you are in T. Nagar or Sholinganallur, and so is the team.',
    sectors: ['Edtech and training institutes', 'Real estate and construction', 'Hospitality, cafés and venues', 'Manufacturing and export', 'Clinics and professional services'],
    proof: ['vistatech', 'narpaviproperties', 'sarancastle'],
    working: [
      ['In person', 'We can meet at your office, and we do, especially at the start of a project.'],
      ['Language', 'Tamil and English, in meetings and in the handover.'],
      ['Billing', 'Indian rupees, GST invoice, UPI or bank transfer.'],
    ],
    edge: [
      { title: 'A team you can actually visit', body: 'Chennai clients get face-to-face kickoffs and review sessions. Nothing about the project lives only in a chat window.' },
      { title: 'Built for Tamil-speaking customers', body: 'Vista Tech teaches analytics live in Tamil. We have built the pages, forms and follow-ups that work for a Tamil-first audience.' },
      { title: 'Everything under one roof', body: 'The website, the CRM behind it, the ads that fill it and the automation that follows up, from one crew instead of four vendors.' },
    ],
    faqs: [
      { q: 'Where in Chennai are you based?', a: 'Crewmate is a Chennai-based team. We work with clients across the city and meet at your office or ours, whichever is easier for you.' },
      { q: 'Do you work with small businesses, not just funded startups?', a: 'Most of our clients are owner-run businesses: training institutes, builders, cafés, consultants. We scope the first project to what the business can justify, then grow it.' },
      { q: 'Can you handle both the website and the marketing?', a: 'Yes, and that is usually the point. A site we build feeds a CRM we set up, and the campaigns we run report against the sales that actually came out of it.' },
    ],
  },
  {
    slug: 'coimbatore',
    tier: 'tamilnadu',
    name: 'Coimbatore',
    region: 'Tamil Nadu',
    country: 'India',
    countryCode: 'IN',
    presence: 'remote',
    seoTitle: 'Software Development Company in Coimbatore | Crewmate',
    description:
      'Custom software, ERP, CRM and marketing for Coimbatore manufacturers, textile and engineering businesses. Order systems and export-facing websites.',
    keywords:
      'software development company in Coimbatore, web development Coimbatore, ERP software Coimbatore, CRM for manufacturers, website design Coimbatore, digital marketing agency Coimbatore, textile ERP, engineering company website',
    hero: ['Your crew', { t: 'in Coimbatore', i: true }],
    lede: 'Software for a city that makes things: order systems, dealer portals and marketing that reaches buyers outside Tamil Nadu.',
    intro:
      'Coimbatore businesses tend to have a different problem from Chennai ones. The company is often older, the product is physical, and the systems that run it grew one spreadsheet at a time. We build the order, dealer and production systems that replace them, and the English-language marketing that gets a Coimbatore manufacturer found by buyers in Delhi, Dubai or Dallas.',
    sectors: ['Textiles and garments', 'Pumps, motors and engineering', 'Manufacturing and export', 'Education and coaching', 'Healthcare and diagnostics'],
    proof: ['insightconsulting', 'narpaviproperties'],
    working: [
      ['Meetings', 'Video by default, on site for kickoffs and major reviews.'],
      ['Language', 'Tamil and English.'],
      ['Billing', 'Indian rupees, GST invoice.'],
    ],
    edge: [
      { title: 'Systems for physical businesses', body: 'Orders, dealers, dispatch, stock and approvals. The unglamorous software that decides whether a factory day goes smoothly.' },
      { title: 'Export-facing marketing', body: 'If your buyers are abroad, your website has to answer an importer, not a neighbour. We write and structure it for that reader.' },
      { title: 'One crew, not a vendor chain', body: 'No handing the website to one firm, the ERP to another and the ads to a third, then refereeing between them.' },
    ],
    faqs: [
      { q: 'Do you build ERP or do you customise existing ones?', a: 'Both. Where an off-the-shelf ERP fits, we configure and integrate it. Where your process is the advantage, we build around it rather than forcing you into someone else’s workflow.' },
      { q: 'Can you help us sell to buyers outside India?', a: 'Yes. That usually means a site that answers export questions directly, structured data so you appear in the right searches, and a lead pipeline that does not lose an enquiry across time zones.' },
      { q: 'We are not a tech company. Is that a problem?', a: 'No. Most of our clients are not. Our job is to translate how you already work into software, not to hand you a system you need a manual for.' },
    ],
  },
  {
    slug: 'madurai',
    tier: 'tamilnadu',
    name: 'Madurai',
    region: 'Tamil Nadu',
    country: 'India',
    countryCode: 'IN',
    presence: 'remote',
    seoTitle: 'Software & Website Development Company in Madurai | Crewmate',
    description:
      'Websites, booking systems and local search for Madurai businesses in education, healthcare, retail and hospitality. Built to be found and to reply fast.',
    keywords:
      'software company in Madurai, website development Madurai, digital marketing agency Madurai, booking system Madurai, hospital software Madurai, school management software, SEO Madurai',
    hero: ['Your crew', { t: 'in Madurai', i: true }],
    lede: 'Websites and systems for Madurai businesses, built to bring in enquiries and keep track of them.',
    intro:
      'Madurai businesses mostly compete for customers who are nearby and searching on a phone. That makes two things matter more than anything else: showing up in local search, and answering fast when someone does enquire. We build the site that gets found, and the automation that replies before your competitor does.',
    sectors: ['Schools, colleges and coaching', 'Hospitals and clinics', 'Hotels and tourism', 'Retail and wholesale', 'Textiles and jewellery'],
    proof: ['sarancastle', 'cutscoffeestudio'],
    working: [
      ['Meetings', 'Video calls, with on-site visits for larger projects.'],
      ['Language', 'Tamil and English.'],
      ['Billing', 'Indian rupees, GST invoice.'],
    ],
    edge: [
      { title: 'Found in local search', body: 'Google Business Profile, local schema, pages built around what people in Madurai actually type. Local visibility is the whole game here.' },
      { title: 'Enquiries that get answered', body: 'WhatsApp and call follow-up that fires the moment a form is filled, because a lead that waits overnight is usually a lost one.' },
      { title: 'Built for phones first', body: 'Nearly all of your traffic is mobile. We design for that screen and then scale up, not the other way round.' },
    ],
    faqs: [
      { q: 'Will my site show up for searches in Madurai?', a: 'That is what we build for: local structured data, a properly set up Google Business Profile, and pages written around real local search terms. We do not promise rankings, but we do the work that earns them.' },
      { q: 'Can patients or students book directly on the site?', a: 'Yes. Booking and enquiry flows that land in one place, with reminders so fewer people no-show.' },
      { q: 'Do you offer support after launch?', a: 'Yes. Every project includes an agreed maintenance period, and most clients keep us on to run and extend the system.' },
    ],
  },
  {
    slug: 'tiruchirappalli',
    tier: 'tamilnadu',
    name: 'Tiruchirappalli',
    region: 'Tamil Nadu',
    country: 'India',
    countryCode: 'IN',
    presence: 'remote',
    seoTitle: 'Software & Web Development Company in Trichy | Crewmate',
    description:
      'Student systems, admissions marketing, work-order software and websites for colleges, hospitals and engineering firms in Trichy, Tamil Nadu.',
    keywords:
      'software company in Trichy, web development Tiruchirappalli, college website development, student management system, digital marketing Trichy, CRM Trichy, app development Trichy',
    hero: ['Your crew', { t: 'in Trichy', i: true }],
    lede: 'Systems for Trichy’s colleges, hospitals and engineering firms, and the marketing that fills them.',
    intro:
      'Trichy runs on institutions: engineering colleges, hospitals, and the engineering and fabrication firms around BHEL. Their software problems are about volume and record-keeping, not storefronts. Admissions, attendance, placements, patients, work orders. We build systems that hold those records properly and sites that bring in the next intake.',
    sectors: ['Engineering colleges and institutions', 'Hospitals and diagnostics', 'Heavy engineering and fabrication', 'Coaching and training centres', 'Logistics and transport'],
    proof: ['townscholar', 'hrlearnershub'],
    working: [
      ['Meetings', 'Video calls, with on-site visits where the project needs them.'],
      ['Language', 'Tamil and English.'],
      ['Billing', 'Indian rupees, GST invoice.'],
    ],
    edge: [
      { title: 'Built for institutions', body: 'Admissions, attendance, fees, placements and reporting. Systems that hold up when hundreds of people use them in the same week.' },
      { title: 'Admissions marketing', body: 'Campaigns timed to the intake calendar, with every enquiry tracked from first click to confirmed seat.' },
      { title: 'Work-order systems', body: 'For engineering and fabrication firms: quotes, jobs, dispatch and billing in one place instead of five registers.' },
    ],
    faqs: [
      { q: 'Do you build student or college management systems?', a: 'Yes. Admissions, fee tracking, attendance, results and placement records, shaped around how your institution already works.' },
      { q: 'Can you integrate with software we already run?', a: 'Usually, yes. Most projects start by connecting what exists rather than replacing it. We will tell you plainly when replacing is genuinely the cheaper path.' },
      { q: 'How long does a project take?', a: 'It depends on the scope, and we give you a timeline in writing before anything starts rather than a number now. A focused site is a short project; a full system is a longer one, and we agree the stages either way.' },
    ],
  },
  {
    slug: 'salem',
    tier: 'tamilnadu',
    name: 'Salem',
    region: 'Tamil Nadu',
    country: 'India',
    countryCode: 'IN',
    presence: 'remote',
    seoTitle: 'Software & Website Development Company in Salem | Crewmate',
    description:
      'Stock, order and billing systems plus websites for Salem businesses in steel, textiles, poultry and retail. Built to keep orders and payments together.',
    keywords:
      'software company in Salem, website development Salem, inventory software Salem, digital marketing Salem, CRM Salem, steel industry software, poultry management software',
    hero: ['Your crew', { t: 'in Salem', i: true }],
    lede: 'Order, stock and billing systems for Salem’s trading and manufacturing businesses, plus the site that brings in new buyers.',
    intro:
      'Salem businesses are mostly trade and production: steel, textiles, poultry, agriculture. The money is made on margins and turnaround, and the software that matters is whatever stops stock, orders and payments drifting apart. We build that, and we build the web presence that lets a buyer two states away take you seriously.',
    sectors: ['Steel and metals trading', 'Textiles and handloom', 'Poultry and agriculture', 'Education and coaching', 'Retail and distribution'],
    proof: ['narpaviproperties', 'insightconsulting'],
    working: [
      ['Meetings', 'Video calls, on site for kickoffs on larger builds.'],
      ['Language', 'Tamil and English.'],
      ['Billing', 'Indian rupees, GST invoice.'],
    ],
    edge: [
      { title: 'Stock and order systems', body: 'One live picture of what you hold, what is owed and what has shipped, instead of three people reconciling notebooks.' },
      { title: 'Credible beyond the district', body: 'A proper site, real product information and structured data, so a distant buyer can check you out and believe what they find.' },
      { title: 'Automation that chases payments', body: 'Reminders, statements and follow-ups that go out on their own rather than when somebody remembers.' },
    ],
    faqs: [
      { q: 'Can you build something that works with Tally?', a: 'Yes. Integrating with the accounting you already run is a normal part of these projects; nobody should have to enter the same invoice twice.' },
      { q: 'We mostly sell on phone and WhatsApp. Is a website worth it?', a: 'For most Salem businesses the website is not the shop, it is the credibility check a new buyer runs before calling. It should also feed enquiries straight into the same place your calls land.' },
      { q: 'Do you work with businesses that have no in-house IT?', a: 'Almost all of ours have none. We handle hosting, security and maintenance, and we hand over documentation you can actually read.' },
    ],
  },

  /* --------------------------------------------------------------------- India */
  {
    slug: 'bangalore',
    tier: 'india',
    name: 'Bangalore',
    region: 'Karnataka',
    country: 'India',
    countryCode: 'IN',
    presence: 'remote',
    seoTitle: 'Software Development for Bangalore Startups | Crewmate',
    description:
      'MVPs, SaaS builds and dedicated engineering teams for Bangalore startups. An outsourced product crew that starts in weeks, not after a hiring cycle.',
    keywords:
      'software development company Bangalore, MVP development Bangalore, SaaS development company India, dedicated development team Bangalore, startup development partner, AI automation Bangalore, outsourced CTO Bangalore',
    hero: ['Your crew', { t: 'in Bangalore', i: true }],
    lede: 'An MVP, a product team or an outsourced CTO for founders who need to ship before the next raise.',
    intro:
      'Bangalore founders rarely need to be convinced that software matters. What they need is a team that can start this month, ship something real, and not disappear when the scope shifts. We work as the product and engineering crew for startups that are pre-first-hire, between hires, or carrying a backlog their in-house team cannot reach.',
    sectors: ['SaaS and B2B products', 'Fintech and payments', 'D2C and marketplaces', 'Edtech', 'Deep tech and AI startups'],
    proof: ['errormakesclever', 'vistatech', 'townscholar'],
    working: [
      ['Hours', 'Same time zone. Standups when you hold them.'],
      ['Engagement', 'Fixed-scope builds or a monthly dedicated team.'],
      ['Billing', 'Indian rupees, GST invoice.'],
    ],
    edge: [
      { title: 'From idea to shipped MVP', body: 'A first version that real users can hold, scoped to prove the thing that is actually uncertain rather than everything at once.' },
      { title: 'A team without the hiring cycle', body: 'Engineers on your product in days. No job posts, no notice periods, no severance when the roadmap changes.' },
      { title: 'An outsourced CTO', body: 'Architecture, security and the technology decisions a non-technical founder should not be making alone.' },
    ],
    faqs: [
      { q: 'Can you work alongside our in-house engineers?', a: 'Yes. We often take a defined slice — a module, an integration, the whole front end — so your team keeps the core product and we clear the queue beside them.' },
      { q: 'Who owns the code?', a: 'You do, in full, on final payment. You get the repository, the infrastructure and a handover session.' },
      { q: 'Can you build the MVP and then hand it to our team?', a: 'That is a common ending. We build it, document it, and hand it over when you hire. Some clients keep us on afterwards for the parts they would rather not staff.' },
    ],
  },
  {
    slug: 'hyderabad',
    tier: 'india',
    name: 'Hyderabad',
    region: 'Telangana',
    country: 'India',
    countryCode: 'IN',
    presence: 'remote',
    seoTitle: 'Software Development Company in Hyderabad | Crewmate',
    description:
      'Custom platforms, CRM and AI workflow automation for Hyderabad businesses that have outgrown their tools. One team for build, data and reporting.',
    keywords:
      'software development company Hyderabad, custom software Hyderabad, AI automation Hyderabad, SaaS development Hyderabad, CRM development, workflow automation company India, outsourced development team',
    hero: ['Your crew', { t: 'in Hyderabad', i: true }],
    lede: 'Custom platforms and AI automation for Hyderabad companies that have outgrown their tools.',
    intro:
      'A lot of Hyderabad businesses are at the stage where the tools that got them here are now the bottleneck: a CRM nobody updates, approvals living in email, reports rebuilt by hand every month. That is the work we do best. We map how the business actually runs, build the platform around it, and put automation on the repetitive parts.',
    sectors: ['Pharma and life sciences services', 'SaaS and IT services', 'Real estate and construction', 'Healthcare', 'Education and training'],
    proof: ['insightconsulting', 'hrlearnershub'],
    working: [
      ['Hours', 'Same time zone, same working week.'],
      ['Engagement', 'Project builds or a monthly retained team.'],
      ['Billing', 'Indian rupees, GST invoice.'],
    ],
    edge: [
      { title: 'Platforms, not point tools', body: 'One system where the customer record, the work and the reporting live together, instead of four subscriptions and a spreadsheet between them.' },
      { title: 'AI agents that do real work', body: 'Qualifying enquiries, answering routine questions, drafting the follow-up, moving data between systems. Measured by hours saved.' },
      { title: 'Compliance-aware builds', body: 'Audit trails, role-based access and data handling built in from the start, which matters when your clients are regulated.' },
    ],
    faqs: [
      { q: 'What does AI automation actually mean here?', a: 'Concretely: an agent that reads incoming enquiries and routes them, a bot that answers the twenty questions your team gets daily, or a workflow that moves data between systems without anyone copying it.' },
      { q: 'Can you integrate with Salesforce, Zoho or SAP?', a: 'Yes. Integration work is a large share of what we do, and we would rather connect a system you already pay for than sell you a replacement.' },
      { q: 'Do you sign NDAs?', a: 'Routinely, before we see anything sensitive.' },
    ],
  },
  {
    slug: 'mumbai',
    tier: 'india',
    name: 'Mumbai',
    region: 'Maharashtra',
    country: 'India',
    countryCode: 'IN',
    presence: 'remote',
    seoTitle: 'Web Development Company for Mumbai | Crewmate',
    description:
      'Ecommerce, campaign sites and CRM for Mumbai brands, plus white-label builds for Mumbai agencies. Launch-grade work, measured against real sales.',
    keywords:
      'web development company Mumbai, ecommerce development Mumbai, digital marketing agency Mumbai, D2C brand website, CRM development Mumbai, performance marketing Mumbai, white label development partner',
    hero: ['Your crew', { t: 'in Mumbai', i: true }],
    lede: 'Commerce, campaigns and the systems underneath them, for brands and agencies that move fast.',
    intro:
      'Mumbai is where the brand and the money sit, which means the work is usually consumer-facing and the deadline is usually a launch. We build the storefronts, campaign sites and customer systems behind D2C brands and media businesses, and we work white-label for Mumbai agencies that have sold more than their own team can deliver.',
    sectors: ['D2C and ecommerce', 'Media, film and entertainment', 'Financial services and fintech', 'Advertising and creative agencies', 'Real estate'],
    proof: ['errormakesclever', 'cutscoffeestudio'],
    working: [
      ['Hours', 'Same time zone, same deadlines.'],
      ['Engagement', 'Direct, or white-label under your agency’s brand.'],
      ['Billing', 'Indian rupees, GST invoice.'],
    ],
    edge: [
      { title: 'Launch-grade campaign sites', body: 'Built to hold up on the day the traffic arrives, and instrumented so you know what the spend actually bought.' },
      { title: 'Commerce that connects', body: 'Storefront, payments, inventory and CRM wired together, so a sale updates everything it should.' },
      { title: 'White-label for agencies', body: 'We build, you ship it under your name. Your client never has to know there was a second team.' },
    ],
    faqs: [
      { q: 'Do you work under NDA for agencies?', a: 'Yes. White-label is a normal arrangement for us: our name appears nowhere, and you own the relationship and the code.' },
      { q: 'Shopify, WooCommerce or custom?', a: 'Whichever is honestly right. Shopify for speed to market, custom when the catalogue, pricing or logistics do something a platform cannot.' },
      { q: 'Can you take over a half-finished build?', a: 'Often, yes. We will audit it first and tell you straight whether continuing or restarting is the better use of your money.' },
    ],
  },
  {
    slug: 'delhi-ncr',
    tier: 'india',
    name: 'Delhi NCR',
    region: 'Delhi, Gurugram and Noida',
    country: 'India',
    countryCode: 'IN',
    presence: 'remote',
    seoTitle: 'Software Development & Growth Company for Delhi NCR | Crewmate',
    description:
      'B2B portals, lead systems, SEO and automation for businesses in Delhi, Gurugram and Noida. Built so enquiries are found, captured and never dropped.',
    keywords:
      'software development company Delhi, web development Gurugram, software company Noida, B2B lead generation India, CRM development Delhi NCR, SEO company Delhi, AI automation Gurugram',
    hero: ['Your crew', { t: 'in Delhi NCR', i: true }],
    lede: 'B2B portals, lead systems and the search visibility that feeds them, across Delhi, Gurugram and Noida.',
    intro:
      'NCR businesses are mostly selling to other businesses, and a B2B sale is won long before anyone fills a form. That puts the weight on two things: being visible when someone is researching, and not losing the enquiry once it lands. We build the search presence, the portal or CRM behind it, and the follow-up that runs on its own.',
    sectors: ['B2B services and consulting', 'Manufacturing and industrial supply', 'Logistics and supply chain', 'Edtech and professional training', 'Travel and hospitality'],
    proof: ['insightconsulting', 'hrlearnershub', 'townscholar'],
    working: [
      ['Hours', 'Same time zone.'],
      ['Engagement', 'Project builds, retainers, or white-label.'],
      ['Billing', 'Indian rupees, GST invoice.'],
    ],
    edge: [
      { title: 'Search that brings buyers', body: 'Technical SEO, content built around how buyers actually research, and pages for the searches that sit closest to a purchase.' },
      { title: 'Portals for partners and dealers', body: 'Ordering, pricing, documents and support for the people who sell on your behalf.' },
      { title: 'Follow-up that never sleeps', body: 'Every enquiry acknowledged in seconds, routed to the right person and chased until somebody closes it.' },
    ],
    faqs: [
      { q: 'How long before SEO shows results?', a: 'Technical fixes can move things in weeks; content and authority take months. Anyone promising you page one by a fixed date is selling you something.' },
      { q: 'Can you build a dealer or partner portal?', a: 'Yes. Catalogues, pricing tiers, order history, documents and support requests, with the access rules you need.' },
      { q: 'Do you do the marketing as well as the build?', a: 'Yes, and we prefer to. Campaigns that report against the CRM tell you which spend produced revenue, not which produced clicks.' },
    ],
  },
  {
    slug: 'pune',
    tier: 'india',
    name: 'Pune',
    region: 'Maharashtra',
    country: 'India',
    countryCode: 'IN',
    presence: 'remote',
    seoTitle: 'Product Engineering & Software Development, Pune | Crewmate',
    description:
      'Dedicated engineering teams for Pune product companies and manufacturers. Capacity you can scale with the roadmap, without the hiring overhead.',
    keywords:
      'software development company Pune, dedicated development team Pune, product engineering India, SaaS development Pune, manufacturing software Pune, AI automation Pune, outsourced engineering team',
    hero: ['Your crew', { t: 'in Pune', i: true }],
    lede: 'A dedicated engineering team for product companies and manufacturers, without the hiring overhead.',
    intro:
      'Pune has an unusual mix: serious manufacturing on one side, a deep product and engineering bench on the other. Both end up with the same bottleneck, which is capacity. We work as a dedicated team you can point at a roadmap, whether that roadmap is a SaaS product or the plant systems that keep a factory honest.',
    sectors: ['Automotive and manufacturing', 'SaaS and product companies', 'Engineering services', 'Education', 'Logistics'],
    proof: ['errormakesclever', 'narpaviproperties'],
    working: [
      ['Hours', 'Same time zone, your sprint rhythm.'],
      ['Engagement', 'Monthly dedicated team or fixed-scope project.'],
      ['Billing', 'Indian rupees, GST invoice.'],
    ],
    edge: [
      { title: 'Capacity you can turn up and down', body: 'A team that scales with the roadmap instead of a headcount you have to justify for a year.' },
      { title: 'Shop-floor to dashboard', body: 'Production, quality and dispatch data captured where it happens and turned into something a manager can act on.' },
      { title: 'Engineers who write things down', body: 'Documentation, handover and readable code, because the point is that you are not dependent on us.' },
    ],
    faqs: [
      { q: 'How does a dedicated team work?', a: 'You get named engineers working only on your roadmap for a monthly fee, in your tools and your rhythm. You can scale it up or down with notice.' },
      { q: 'Can you work in our repository and our process?', a: 'Yes. Your repo, your branch rules, your review process, your standups.' },
      { q: 'What if we need to stop?', a: 'You give notice, we hand over documentation and access, and you keep everything. No lock-in beyond the notice period.' },
    ],
  },
  {
    slug: 'kochi',
    tier: 'india',
    name: 'Kochi',
    region: 'Kerala',
    country: 'India',
    countryCode: 'IN',
    presence: 'remote',
    seoTitle: 'Software & Website Development Company in Kochi | Crewmate',
    description:
      'Booking platforms, NRI-ready portals and multi-currency payments for Kochi and Kerala businesses in tourism, healthcare, education and export.',
    keywords:
      'software company in Kochi, web development Kerala, booking system development, tourism website development, healthcare software Kochi, digital marketing Kochi, NRI services platform',
    hero: ['Your crew', { t: 'in Kochi', i: true }],
    lede: 'Booking platforms, customer systems and marketing for Kerala businesses selling at home and abroad.',
    intro:
      'A great many Kerala businesses sell to people who are not in Kerala: tourists planning from another continent, NRI families buying property or care for parents, importers placing orders. That changes what a website has to do. It has to work across time zones, take payments in more than one currency, and answer someone who cannot simply walk in.',
    sectors: ['Tourism, resorts and houseboats', 'Healthcare and wellness', 'Education and overseas placement', 'Spices, seafood and export', 'Real estate and NRI services'],
    proof: ['sarancastle', 'cutscoffeestudio', 'narpaviproperties'],
    working: [
      ['Hours', 'Same time zone as you; we build for your customers’ time zones.'],
      ['Payments', 'Multi-currency and international payment gateways where you need them.'],
      ['Billing', 'Indian rupees, GST invoice.'],
    ],
    edge: [
      { title: 'Bookings that work abroad', body: 'Availability, deposits, confirmations and reminders that make sense to someone booking from Dubai or Doha at midnight.' },
      { title: 'Built for the NRI customer', body: 'Remote enquiries, document handling and updates for a buyer who cannot visit, which is most of them.' },
      { title: 'Search in more than one market', body: 'Content and structure aimed at the countries your customers actually search from.' },
    ],
    faqs: [
      { q: 'Can the site take international payments?', a: 'Yes. We integrate gateways that handle international cards and multiple currencies, and we handle the compliance paperwork that comes with them.' },
      { q: 'Do you build property portals for NRI buyers?', a: 'Yes: listings, document sharing, site-visit scheduling and progress updates for buyers who are abroad.' },
      { q: 'Will you handle the hosting and upkeep?', a: 'Yes, including monitoring and backups. For booking systems that matters more than for a brochure site.' },
    ],
  },

  {
    slug: 'ahmedabad',
    tier: 'india',
    name: 'Ahmedabad',
    region: 'Gujarat',
    country: 'India',
    countryCode: 'IN',
    presence: 'remote',
    seoTitle: 'Digital Marketing & Software Company for Ahmedabad | Crewmate',
    description:
      'Export-ready websites, B2B lead generation, CRM and digital marketing for Ahmedabad and Gujarat manufacturers, traders and D2C brands.',
    keywords:
      'digital marketing agency Ahmedabad, software company Ahmedabad, website development Gujarat, B2B lead generation Gujarat, export marketing India, CRM for manufacturers, D2C marketing Ahmedabad, SEO company Ahmedabad',
    hero: ['Your crew', { t: 'for Ahmedabad', i: true }],
    lede: 'Websites, CRM and marketing for Gujarat businesses that sell to trade buyers at home and abroad.',
    intro:
      'Ahmedabad runs on manufacturing, textiles, chemicals, pharma and trading, and a lot of it sells to buyers who will never visit Gujarat. For those businesses the website is the export catalogue, the trade-show stand and the first sales call at once. It has to rank for what an importer in Dubai or Rotterdam types, answer the technical questions, and pass every enquiry to someone who replies the same day. That is B2B marketing and a CRM, not a brochure.',
    sectors: ['Textiles and garments', 'Chemicals, pharma and engineering', 'Exporters and trading houses', 'D2C and consumer brands', 'Education and coaching'],
    proof: ['insightconsulting', 'vistatech', 'sarancastle'],
    working: [
      ['Hours', 'Same time zone, Indian working week.'],
      ['Language', 'English, with Gujarati and Hindi content reviewed by native speakers where needed.'],
      ['Billing', 'Indian rupees, GST invoice, UPI or bank transfer.'],
    ],
    edge: [
      { title: 'Export search, not just local', body: 'Product and industry pages built for the queries importers search in the Gulf, Europe and Africa.' },
      { title: 'Enquiries into a CRM', body: 'IndiaMART, website and trade-show leads in one pipeline, followed up on WhatsApp the same day.' },
      { title: 'Marketing and systems together', body: 'The catalogue, the ads that drive to it and the CRM that remembers the buyer, from one crew.' },
    ],
    faqs: [
      { q: 'Can you help us get export enquiries?', a: 'Yes, through international SEO on product pages, LinkedIn and targeted search ads in the markets you sell to, with follow-up that does not let a foreign enquiry wait.' },
      { q: 'We get IndiaMART leads. Can those go into the same system?', a: 'Yes. Marketplace, website and ad leads can land in one CRM so nobody keeps their own spreadsheet.' },
      { q: 'Do you work on-site in Gujarat?', a: 'We work remotely from Chennai, with video kick-offs and reviews. Most clients find that enough; we can visit for larger projects.' },
    ],
  },
  {
    slug: 'kolkata',
    tier: 'india',
    name: 'Kolkata',
    region: 'West Bengal',
    country: 'India',
    countryCode: 'IN',
    presence: 'remote',
    seoTitle: 'Digital Marketing & Web Development for Kolkata | Crewmate',
    description:
      'Websites, digital marketing, CRM and automation for Kolkata businesses in education, retail, FMCG distribution and professional services.',
    keywords:
      'digital marketing agency Kolkata, website development Kolkata, software company Kolkata, SEO services Kolkata, CRM for distributors, education marketing West Bengal, WhatsApp automation Kolkata',
    hero: ['Your crew', { t: 'for Kolkata', i: true }],
    lede: 'Marketing and the systems behind it for an old business city that is moving its customers online.',
    intro:
      'Kolkata has deep, long-standing family businesses, a large education sector and distribution networks that cover the whole east and north-east. Many still sell through relationships, phone calls and paper order books. The next customer, though, searches first. We help those businesses be found, reply faster and keep a proper record of every customer, without throwing away the relationships that built them.',
    sectors: ['Education and coaching', 'FMCG, distribution and wholesale', 'Retail and jewellery', 'Healthcare and diagnostics', 'Chartered accountants and professional services'],
    proof: ['insightconsulting', 'hrlearnershub', 'vistatech'],
    working: [
      ['Hours', 'Same time zone, Indian working week.'],
      ['Language', 'English, with Bengali content reviewed by native speakers where needed.'],
      ['Billing', 'Indian rupees, GST invoice.'],
    ],
    edge: [
      { title: 'Order books into systems', body: 'Dealer and distributor ordering moved from calls and paper into a simple portal and CRM.' },
      { title: 'Admissions that keep up', body: 'Demo-class funnels and counsellor follow-up for institutes whose enquiries outrun their staff.' },
      { title: 'Search first, then the relationship', body: 'Local SEO and Google Business Profile so new customers find you before they find someone else.' },
    ],
    faqs: [
      { q: 'Can you build a dealer ordering system?', a: 'Yes, from a simple order form with WhatsApp confirmations to a full portal with stock, schemes and credit limits.' },
      { q: 'Do you run Bengali-language campaigns?', a: 'Yes, with copy reviewed by native speakers. Regional-language ads are often cheaper and convert better.' },
      { q: 'Is remote delivery practical for us?', a: 'Yes. Same time zone, scheduled video reviews and a staging link you can open any time.' },
    ],
  },
  {
    slug: 'jaipur',
    tier: 'india',
    name: 'Jaipur',
    region: 'Rajasthan',
    country: 'India',
    countryCode: 'IN',
    presence: 'remote',
    seoTitle: 'Digital Marketing & Ecommerce for Jaipur Businesses | Crewmate',
    description:
      'Ecommerce, export marketing, booking systems and digital marketing for Jaipur handicraft, jewellery, textile, tourism and hospitality businesses.',
    keywords:
      'digital marketing agency Jaipur, ecommerce website Jaipur, handicraft export website, jewellery ecommerce India, hotel marketing Jaipur, tourism website development Rajasthan, SEO company Jaipur',
    hero: ['Your crew', { t: 'for Jaipur', i: true }],
    lede: 'For makers, jewellers and hoteliers who sell to the world from Rajasthan.',
    intro:
      'Jaipur sells craft — gems, jewellery, block prints, blue pottery, furniture — and hospitality to visitors from everywhere. Both depend on photography, trust and reaching a buyer who is not standing in the shop. We build stores that sell handmade products overseas, booking systems for heritage stays and tours, and the marketing that puts both in front of the right foreign and domestic buyers. We have done the handcraft version of this for Saran Castle.',
    sectors: ['Handicrafts and home décor exporters', 'Gems and jewellery', 'Textiles and block prints', 'Heritage hotels and tour operators', 'Wedding and event venues'],
    proof: ['sarancastle', 'cutscoffeestudio'],
    working: [
      ['Hours', 'Same time zone; campaigns scheduled for your buyers’ time zones.'],
      ['Payments', 'International cards and multi-currency checkout where you sell abroad.'],
      ['Billing', 'Indian rupees, GST invoice.'],
    ],
    edge: [
      { title: 'Stores built for overseas buyers', body: 'Shipping, duties, currency and size information answered on the page, so a buyer in the US can order without emailing first.' },
      { title: 'Direct bookings for stays', body: 'Booking engines and campaigns that win direct bookings back from the travel portals.' },
      { title: 'Wholesale and retail together', body: 'A trade enquiry path for importers alongside the retail store.' },
    ],
    faqs: [
      { q: 'Can you help us sell handicrafts abroad directly?', a: 'Yes: an international store, product SEO, and targeted ads in the countries that already buy your category.' },
      { q: 'Can a hotel reduce dependence on booking portals?', a: 'Partly. A good direct booking engine, Google Hotel listings, retargeting and a WhatsApp follow-up for enquiries usually move a share of bookings direct.' },
      { q: 'Do you photograph products?', a: 'We direct the shoot and work with local photographers, because product photos decide most online craft sales.' },
    ],
  },
  {
    slug: 'chandigarh',
    tier: 'india',
    name: 'Chandigarh',
    region: 'Chandigarh, Mohali and Panchkula',
    country: 'India',
    countryCode: 'IN',
    presence: 'remote',
    seoTitle: 'Digital Marketing & Lead Generation for Chandigarh | Crewmate',
    description:
      'Lead generation, websites and CRM for Chandigarh, Mohali and Punjab businesses: immigration consultants, education, real estate and healthcare.',
    keywords:
      'digital marketing agency Chandigarh, immigration consultant marketing, IELTS institute marketing, lead generation Mohali, website development Chandigarh, real estate marketing Punjab, SEO company Chandigarh',
    hero: ['Your crew', { t: 'for Chandigarh', i: true }],
    lede: 'Lead generation for the tricity’s most competitive categories, with follow-up that keeps up.',
    intro:
      'Chandigarh, Mohali and Panchkula have some of India’s most crowded local advertising categories: immigration and study-abroad consultants, IELTS and language institutes, real estate and private healthcare. In markets that crowded, the winner is rarely the one with the biggest budget. It is the one with the clearest page, the fastest reply and the most patient follow-up. That is the system we build.',
    sectors: ['Immigration and study-abroad consultants', 'IELTS, PTE and language institutes', 'Real estate', 'Hospitals and clinics', 'Startups in Mohali’s IT corridor'],
    proof: ['vistatech', 'hrlearnershub', 'narpaviproperties'],
    working: [
      ['Hours', 'Same time zone, Indian working week.'],
      ['Language', 'English, Hindi and Punjabi content reviewed by native speakers.'],
      ['Billing', 'Indian rupees, GST invoice.'],
    ],
    edge: [
      { title: 'Built for crowded categories', body: 'Clear offers, landing pages per service and tracking down to the cost per signed client.' },
      { title: 'Follow-up that does not stop', body: 'Leads contacted in seconds, then nurtured over weeks, because immigration and education decisions are slow.' },
      { title: 'Compliance-aware copy', body: 'Ad copy that stays within platform rules for immigration, finance and health claims.' },
    ],
    faqs: [
      { q: 'Our Google Ads costs are very high. Can you help?', a: 'Usually, by tightening keywords, building service-specific landing pages and fixing tracking so budget moves to what produces signed clients.' },
      { q: 'Can you build a student CRM?', a: 'Yes: enquiries, counselling stages, documents and follow-up in one system, connected to WhatsApp.' },
      { q: 'Do you work only remotely?', a: 'Yes, from Chennai, with scheduled video reviews. Many of our clients never need an in-person meeting.' },
    ],
  },

  /* --------------------------------------------------------------- Middle East */
  {
    slug: 'dubai',
    tier: 'middleeast',
    name: 'Dubai',
    region: 'Dubai',
    country: 'United Arab Emirates',
    countryCode: 'AE',
    presence: 'clients',
    seoTitle: 'Software Development Company for Dubai | Crewmate',
    description:
      'Websites, custom software, CRM and AI automation for Dubai and the UAE. A full crew on your hours, 90 minutes from your time zone. Existing UAE clients.',
    keywords:
      'software development company Dubai, web development company Dubai, outsource software development UAE, SaaS development Dubai, AI automation Dubai, CRM development UAE, offshore development team Dubai, white label development Dubai',
    hero: ['Your crew', { t: 'in Dubai', i: true }],
    lede: 'We already work with clients here. A full technology and growth team on your hours, at a fraction of local cost.',
    intro:
      'Dubai is one of the markets Crewmate already serves. The maths is straightforward: a developer in the UAE costs several times what the same engineer costs through us, and the time difference is ninety minutes. You get a full day of overlap, a team you can call in the morning, and work that is finished by the time you log off.',
    sectors: ['Real estate and property', 'Trading, logistics and freight', 'Hospitality, F&B and events', 'Professional services and consultancies', 'Retail and ecommerce'],
    proof: ['narpaviproperties', 'sarancastle', 'insightconsulting'],
    working: [
      ['Time zone', 'GST is 90 minutes behind IST. Your whole workday overlaps ours.'],
      ['Working week', 'We cover Monday to Friday, and keep Sunday cover where a project needs it.'],
      ['Billing', 'Invoiced in AED or USD by international transfer.'],
    ],
    edge: [
      { title: 'A full team for less than one local hire', body: 'Developers, designers, marketers and an account lead, for less than the loaded cost of a single mid-level developer in the UAE.' },
      { title: 'Ninety minutes, not twelve hours', body: 'You are not waiting overnight for an answer. Questions asked at 9am are answered at 9am.' },
      { title: 'Arabic-ready builds', body: 'Right-to-left layouts, bilingual content and local payment gateways handled properly rather than bolted on.' },
    ],
    faqs: [
      { q: 'Do you already work with UAE clients?', a: 'Yes. Dubai is an established market for us, which is why this page exists rather than a generic "we serve worldwide" line.' },
      { q: 'How do we contract and pay from the UAE?', a: 'A written scope and agreement first, then payment by international bank transfer against the schedule it sets out. We invoice in AED or USD.' },
      { q: 'Can you build bilingual Arabic and English sites?', a: 'Yes, with proper right-to-left layout, Arabic typography and a content structure that lets you keep both versions current.' },
      { q: 'Who owns the code and the hosting?', a: 'You do, in full, on final payment, including the infrastructure. We can host and maintain it for you, but it stays yours.' },
    ],
  },
  {
    slug: 'abu-dhabi',
    tier: 'middleeast',
    name: 'Abu Dhabi',
    region: 'Abu Dhabi',
    country: 'United Arab Emirates',
    countryCode: 'AE',
    presence: 'remote',
    seoTitle: 'Software Development Company for Abu Dhabi | Crewmate',
    description:
      'Portals, platforms and automation for Abu Dhabi organisations, built on UAE hours. Documented, handover-ready, with access and audit designed in.',
    keywords:
      'software development company Abu Dhabi, web development Abu Dhabi, outsource development UAE, enterprise portal development, CRM development Abu Dhabi, AI automation UAE',
    hero: ['Your crew', { t: 'in Abu Dhabi', i: true }],
    lede: 'Portals, platforms and automation for Abu Dhabi organisations, built on your working hours.',
    intro:
      'Abu Dhabi work tends to be heavier than Dubai work: larger organisations, longer procurement, more people who need access to the same system. That suits a team that documents what it builds. We work on your hours, we write things down, and we build systems that survive a handover to whoever comes next.',
    sectors: ['Energy and industrial services', 'Government-adjacent and institutional', 'Healthcare and education', 'Real estate and facilities management', 'Professional services'],
    proof: ['insightconsulting', 'narpaviproperties'],
    working: [
      ['Time zone', '90 minutes behind IST, so the overlap is effectively the whole day.'],
      ['Documentation', 'Written handover, architecture notes and access, as standard.'],
      ['Billing', 'AED or USD by international transfer.'],
    ],
    edge: [
      { title: 'Systems that outlive the project', body: 'Documented, handed over properly, and built so the next team can pick them up without starting again.' },
      { title: 'Access and audit built in', body: 'Role-based permissions and audit trails from the start, because retrofitting them into a live system is painful.' },
      { title: 'Bilingual by design', body: 'Arabic and English content handled as a first-class requirement, not a translation pass at the end.' },
    ],
    faqs: [
      { q: 'Can you work with our procurement process?', a: 'Yes. Written scopes, staged milestones and documented deliverables are how we work anyway.' },
      { q: 'Where will our data be hosted?', a: 'Wherever your policy requires, including UAE-region hosting. We will set it up and tell you what each option costs.' },
      { q: 'Do you provide ongoing support?', a: 'Yes, under an agreed support arrangement with defined response times.' },
    ],
  },
  {
    slug: 'saudi-arabia',
    tier: 'middleeast',
    name: 'Saudi Arabia',
    region: 'Riyadh, Jeddah and the Eastern Province',
    country: 'Saudi Arabia',
    countryCode: 'SA',
    presence: 'remote',
    seoTitle: 'Software Development Company for Saudi Arabia | Crewmate',
    description:
      'Arabic-first websites, ecommerce and automation for Riyadh, Jeddah and Saudi Arabia, on Gulf hours. Local payments and e-invoicing handled properly.',
    keywords:
      'software development company Saudi Arabia, web development Riyadh, Arabic website development, ecommerce development Saudi, digital transformation KSA, AI automation Saudi Arabia, offshore development team KSA',
    hero: ['Your crew', { t: 'in Saudi Arabia', i: true }],
    lede: 'Arabic-first builds for a market that is spending on digital faster than almost anywhere.',
    intro:
      'Saudi businesses are digitising quickly and local development capacity has not caught up with demand, which is exactly the gap an offshore team fills. We build Arabic-first, not English-first-then-translated, and we work 2.5 hours ahead of Riyadh, so our afternoon is your morning.',
    sectors: ['Retail and ecommerce', 'Construction and real estate', 'Logistics and transport', 'Healthcare and education', 'Professional services'],
    proof: ['narpaviproperties', 'errormakesclever'],
    working: [
      ['Time zone', 'IST is 2.5 hours ahead of AST, so mornings overlap comfortably.'],
      ['Language', 'Arabic and English delivery, with right-to-left done properly.'],
      ['Billing', 'SAR or USD by international transfer.'],
    ],
    edge: [
      { title: 'Arabic-first, genuinely', body: 'Right-to-left layout, Arabic typography and content structure designed from the start rather than mirrored at the end.' },
      { title: 'Local payments and invoicing', body: 'Mada, STC Pay, Apple Pay and the e-invoicing requirements, integrated rather than promised.' },
      { title: 'Speed without a local hire', body: 'A full crew spun up in weeks, at a cost that does not require a headcount approval.' },
    ],
    faqs: [
      { q: 'Can you handle ZATCA e-invoicing requirements?', a: 'Yes. Where a build touches invoicing we integrate against the current e-invoicing requirements and test it properly before launch.' },
      { q: 'Do you build in Arabic?', a: 'We build Arabic-first interfaces and work with native Arabic copywriters for the content itself. We do not pass machine translation off as localisation.' },
      { q: 'Have you worked in the Gulf before?', a: 'Yes, we have clients in the UAE. Saudi Arabia is a market we actively serve from the same team and the same hours.' },
    ],
  },
  {
    slug: 'qatar',
    tier: 'middleeast',
    name: 'Qatar',
    region: 'Doha',
    country: 'Qatar',
    countryCode: 'QA',
    presence: 'remote',
    seoTitle: 'Software & Web Development Company for Qatar | Crewmate',
    description:
      'Websites, booking systems, CRM and automation for Doha businesses, on Gulf hours. A full technology team without a local payroll or visa to carry.',
    keywords:
      'software development company Qatar, web development Doha, Arabic website design Qatar, CRM development Qatar, outsource software development Qatar, AI automation Doha',
    hero: ['Your crew', { t: 'in Qatar', i: true }],
    lede: 'A technology team for Doha businesses, on your hours and without a local payroll.',
    intro:
      'Qatar is a small market with high expectations, and hiring an in-house development team for a business of fifty people rarely makes sense. We act as that team from outside: building the site, the system behind it and the automation that keeps it moving, with a working day that overlaps yours almost completely.',
    sectors: ['Hospitality and events', 'Construction and contracting', 'Retail and ecommerce', 'Healthcare and clinics', 'Professional services'],
    proof: ['sarancastle', 'insightconsulting'],
    working: [
      ['Time zone', '2.5 hours behind IST; our afternoon is your morning.'],
      ['Language', 'Arabic and English.'],
      ['Billing', 'QAR or USD by international transfer.'],
    ],
    edge: [
      { title: 'No local payroll', body: 'A full crew without a visa, an office or a salary line that you carry whether or not there is work.' },
      { title: 'Events and bookings', body: 'Systems for venues, events and hospitality that hold up when everything happens in one week.' },
      { title: 'Bilingual sites', body: 'Arabic and English versions you can actually keep current, rather than one that quietly goes stale.' },
    ],
    faqs: [
      { q: 'How do meetings work across the time difference?', a: 'Two and a half hours is barely a difference. We take calls in your morning and you get answers the same day.' },
      { q: 'Can you support the site after launch?', a: 'Yes, under an agreed maintenance arrangement with defined response times.' },
      { q: 'Do you work with agencies in Qatar?', a: 'Yes, white-label. We build, you present it as your own.' },
    ],
  },

  {
    slug: 'oman',
    tier: 'middleeast',
    name: 'Oman',
    region: 'Muscat',
    country: 'Oman',
    countryCode: 'OM',
    presence: 'remote',
    seoTitle: 'Digital Marketing & Web Development for Oman | Crewmate',
    description:
      'Bilingual websites, digital marketing, CRM and WhatsApp automation for Muscat and Oman SMEs, on Gulf hours, 90 minutes from your time zone.',
    keywords:
      'digital marketing agency Oman, web development Muscat, Arabic website design Oman, SEO company Oman, social media marketing Muscat, software development Oman, WhatsApp automation Oman',
    hero: ['Your crew', { t: 'for Oman', i: true }],
    lede: 'Marketing and technology for Omani businesses, with a full working day of overlap.',
    intro:
      'Oman’s private sector is growing fast around tourism, logistics, trading and services, and many of its businesses are owner-run SMEs that cannot justify an in-house marketing or development team. Long trading ties with India make the arrangement familiar: we are ninety minutes away, we build bilingual sites properly, and we run the search, social and WhatsApp marketing that Omani customers actually respond to.',
    sectors: ['Tourism, hotels and tour operators', 'Trading and distribution', 'Logistics and ports', 'Clinics and healthcare', 'Education and training'],
    proof: ['sarancastle', 'insightconsulting', 'vistatech'],
    working: [
      ['Time zone', 'Gulf Standard Time is 90 minutes behind IST. Your whole workday overlaps ours.'],
      ['Language', 'Arabic and English, with native Arabic review.'],
      ['Billing', 'OMR or USD by international transfer.'],
    ],
    edge: [
      { title: 'Bilingual done properly', body: 'Right-to-left Arabic layouts, Arabic SEO and content you can keep current in both languages.' },
      { title: 'WhatsApp-first marketing', body: 'Customers in Oman message before they call. Instant replies and follow-ups make that work for you.' },
      { title: 'Small budgets, sharp targeting', body: 'Oman is a compact market, so campaigns are tight, local and measured on enquiries.' },
    ],
    faqs: [
      { q: 'Do you have clients in Oman?', a: 'Not yet named ones. We already work with clients in the UAE and serve Oman remotely on the same hours. We would rather say that plainly.' },
      { q: 'Can you run ads in Arabic?', a: 'Yes, with Arabic copy reviewed by native speakers and audiences targeted to Oman specifically.' },
      { q: 'How do we pay?', a: 'By international bank transfer against a written scope, invoiced in OMR or USD.' },
    ],
  },
  {
    slug: 'kuwait',
    tier: 'middleeast',
    name: 'Kuwait',
    region: 'Kuwait City',
    country: 'Kuwait',
    countryCode: 'KW',
    presence: 'remote',
    seoTitle: 'Digital Marketing & Software Development for Kuwait | Crewmate',
    description:
      'Instagram-first marketing, ecommerce, bilingual websites and CRM for Kuwait businesses, on Gulf hours and without a local payroll.',
    keywords:
      'digital marketing agency Kuwait, Instagram marketing Kuwait, ecommerce website Kuwait, web development Kuwait, Arabic website design Kuwait, software company Kuwait, SEO Kuwait',
    hero: ['Your crew', { t: 'for Kuwait', i: true }],
    lede: 'Instagram-first marketing and the store and systems behind it, two and a half hours from Kuwait City.',
    intro:
      'Kuwait has one of the most Instagram-driven consumer markets anywhere: home businesses, cafés, fashion, beauty and food brands often start and sell entirely through social media and WhatsApp. The step up is a proper store, payment links that work with local cards, delivery tracking and a customer list the brand owns rather than rents from a platform. We build that step, and run the marketing that feeds it.',
    sectors: ['Fashion, abayas and beauty', 'Cafés, restaurants and home food brands', 'Retail and ecommerce', 'Clinics and wellness', 'Contracting and trading'],
    proof: ['sarancastle', 'cutscoffeestudio'],
    working: [
      ['Time zone', '2.5 hours behind IST; our afternoon is your morning.'],
      ['Language', 'Arabic and English, with native Arabic review.'],
      ['Billing', 'KWD or USD by international transfer.'],
    ],
    edge: [
      { title: 'From Instagram shop to real store', body: 'A storefront with local payment gateways and delivery, connected to the Instagram and WhatsApp you already sell on.' },
      { title: 'Creative that fits the feed', body: 'Reels, product shoots and ads made for how Kuwaiti customers actually browse.' },
      { title: 'Own your customer list', body: 'Every buyer captured into your own CRM, so a platform change cannot take your business with it.' },
    ],
    faqs: [
      { q: 'Can you integrate local payment methods?', a: 'Yes, through payment gateways that support local cards and wallets, plus payment links for WhatsApp orders.' },
      { q: 'Do you have clients in Kuwait?', a: 'Not named ones yet. We serve Kuwait remotely, on Gulf hours, the same way we serve our UAE clients.' },
      { q: 'Can you manage our Instagram?', a: 'Yes: content calendar, design, reels, captions in Arabic and English, and paid campaigns.' },
    ],
  },
  {
    slug: 'bahrain',
    tier: 'middleeast',
    name: 'Bahrain',
    region: 'Manama',
    country: 'Bahrain',
    countryCode: 'BH',
    presence: 'remote',
    seoTitle: 'Web Development & Digital Marketing for Bahrain | Crewmate',
    description:
      'Websites, fintech-ready web apps, CRM and digital marketing for Bahrain startups and SMEs, on Gulf hours, with a full crew instead of a local hire.',
    keywords:
      'web development Bahrain, digital marketing agency Bahrain, software company Manama, fintech app development Bahrain, startup development Bahrain, SEO Bahrain, Arabic website Bahrain',
    hero: ['Your crew', { t: 'for Bahrain', i: true }],
    lede: 'A product and marketing team for Bahrain’s startups and SMEs, on your hours.',
    intro:
      'Bahrain punches above its size as a base for startups, fintech and regional services, with a regulator and an ecosystem that actively court new companies. Young companies there face the same problem as anywhere: they need a product built and a market reached before they can afford a full team. We act as both teams, two and a half hours away, at a cost that leaves runway for the rest of the plan.',
    sectors: ['Startups and fintech', 'Professional and financial services', 'Hospitality and F&B', 'Education and training', 'Retail and ecommerce'],
    proof: ['errormakesclever', 'insightconsulting', 'vistatech'],
    working: [
      ['Time zone', '2.5 hours behind IST; our afternoon is your morning.'],
      ['Language', 'Arabic and English.'],
      ['Billing', 'BHD or USD by international transfer.'],
    ],
    edge: [
      { title: 'MVP and go-to-market together', body: 'The product and the launch marketing planned by one crew, so the first version ships with customers waiting.' },
      { title: 'Built for compliance from day one', body: 'Audit trails, roles and data handling designed in, which regulated sectors will ask for early.' },
      { title: 'Runway-friendly', body: 'A full team for less than one senior local hire, scoped in stages so you can stop after each.' },
    ],
    faqs: [
      { q: 'Do you build fintech products?', a: 'We build the web and app layers, dashboards and integrations. Licensing and regulatory approval stay with you and your advisers; we build to the requirements they set.' },
      { q: 'Do you have clients in Bahrain?', a: 'Not named ones yet. We serve Bahrain remotely, on the same hours as our UAE clients.' },
      { q: 'Can you help with launch marketing?', a: 'Yes: positioning, the launch page, waiting list, PR angles and paid campaigns across the Gulf.' },
    ],
  },

  /* ----------------------------------------------------------------- Asia Pacific */
  {
    slug: 'singapore',
    tier: 'apac',
    name: 'Singapore',
    region: 'Singapore',
    country: 'Singapore',
    countryCode: 'SG',
    presence: 'clients',
    seoTitle: 'Offshore Development Team for Singapore | Crewmate',
    description:
      'An offshore development team for Singapore companies: SaaS builds, dedicated crews and automation, 2.5 hours away. Existing Singapore clients.',
    keywords:
      'offshore development team Singapore, software development company for Singapore, outsource software development Singapore, SaaS development partner, dedicated development team Singapore, AI automation Singapore, white label development Singapore',
    hero: ['Your crew', { t: 'in Singapore', i: true }],
    lede: 'We already work with clients here. A product team at a cost that makes sense from Singapore.',
    intro:
      'Singapore is one of the markets Crewmate already serves. Engineering salaries there are among the highest in Asia, and for most companies the choice is not offshore versus local, it is offshore versus not building the thing at all. We work 2.5 hours behind you, in English, with written handovers, so the gap costs you nothing.',
    sectors: ['SaaS and B2B technology', 'Fintech and financial services', 'Logistics and trade', 'Professional services and consultancies', 'Ecommerce and D2C'],
    proof: ['errormakesclever', 'vistatech', 'insightconsulting'],
    working: [
      ['Time zone', 'SGT is 2.5 hours ahead of IST, so your afternoon is our midday.'],
      ['Language', 'English throughout, in code, documentation and meetings.'],
      ['Billing', 'SGD or USD by international transfer.'],
    ],
    edge: [
      { title: 'A team, not a freelancer', body: 'Engineering, design, marketing and an account lead who owns the relationship, for less than one local junior hire.' },
      { title: 'Overlap that works', body: 'Two and a half hours is a short morning wait, not a lost day. Most clients get same-day answers on everything.' },
      { title: 'Documented and handover-ready', body: 'You own the code and the infrastructure, and the documentation is written to be read by someone who was not there.' },
    ],
    faqs: [
      { q: 'Do you already have Singapore clients?', a: 'Yes. Singapore is an established market for us, not an aspiration.' },
      { q: 'How do you handle data protection?', a: 'We build to the data-handling requirements you are subject to, including PDPA: access controls, retention rules and hosting in the region where that is required.' },
      { q: 'What does a dedicated team cost compared to hiring here?', a: 'A full Crewmate crew typically costs well under a single mid-level Singapore engineer, loaded. We will give you a written number against your actual scope rather than a range.' },
      { q: 'Can you work with our existing team?', a: 'Yes. We often take a defined area of the product while your team holds the core.' },
    ],
  },
  {
    slug: 'malaysia',
    tier: 'apac',
    name: 'Malaysia',
    region: 'Kuala Lumpur and Penang',
    country: 'Malaysia',
    countryCode: 'MY',
    presence: 'remote',
    seoTitle: 'Software Development & Digital Partner for Malaysia | Crewmate',
    description:
      'Ecommerce, business systems and automation for Kuala Lumpur, Penang and Malaysia. Multilingual builds and local payment rails, 2.5 hours away.',
    keywords:
      'software development company Malaysia, web development Kuala Lumpur, outsource software development Malaysia, ecommerce development Malaysia, CRM development KL, AI automation Malaysia',
    hero: ['Your crew', { t: 'in Malaysia', i: true }],
    lede: 'Commerce platforms, business systems and automation for Malaysian companies, two and a half hours away.',
    intro:
      'Malaysian businesses often sit between two states: too big for off-the-shelf tools, too lean to carry a development team. That is the gap we fill. We build the commerce platform, the internal system or the automation layer, and we are close enough in time that it feels like having the team down the corridor.',
    sectors: ['Ecommerce and retail', 'Manufacturing and electronics', 'Education and training', 'Tourism and hospitality', 'Professional services'],
    proof: ['errormakesclever', 'cutscoffeestudio', 'hrlearnershub'],
    working: [
      ['Time zone', 'MYT is 2.5 hours ahead of IST.'],
      ['Language', 'English, with multilingual builds where your customers need them.'],
      ['Billing', 'MYR or USD by international transfer.'],
    ],
    edge: [
      { title: 'Multilingual where it matters', body: 'English, Bahasa Malaysia and Chinese content handled as a structural decision rather than a plugin.' },
      { title: 'Local payment rails', body: 'FPX, e-wallets and the gateways your customers expect, integrated and tested.' },
      { title: 'Lean cost, full team', body: 'The whole crew for less than one senior local hire, with no recruitment cycle.' },
    ],
    faqs: [
      { q: 'Can you build in Bahasa Malaysia and Chinese?', a: 'Yes. We structure the site for multiple languages from the start and work with native copywriters for the content.' },
      { q: 'Which ecommerce platform do you recommend?', a: 'It depends on your catalogue and logistics. We will give you a straight recommendation and the reasoning, including when the cheaper platform is the right answer.' },
      { q: 'How do we start?', a: 'A call, then a written scope with a fixed price and a payment schedule. Once that is agreed, we begin.' },
    ],
  },
  {
    slug: 'australia',
    tier: 'apac',
    name: 'Australia',
    region: 'Sydney, Melbourne and Brisbane',
    country: 'Australia',
    countryCode: 'AU',
    presence: 'remote',
    seoTitle: 'Offshore Development Team for Australia | Crewmate',
    description:
      'An offshore development team for Australian businesses and agencies. Brief at close of business, review at 9am. White-label work under your brand.',
    keywords:
      'offshore development team Australia, outsource web development Australia, software development company for Australian business, white label web development Australia, dedicated developers Australia, AI automation Australia',
    hero: ['Your crew', { t: 'in Australia', i: true }],
    lede: 'Work that moves overnight: brief us at close of business, review it when you open.',
    intro:
      'Australian development rates are high enough that a lot of good projects never get built. We are four and a half to five and a half hours behind, depending on the season, which gives a genuine overlap in your afternoon and a build that progresses while you sleep. For agencies, that difference is the whole pitch: brief at 5pm, review at 9am.',
    sectors: ['Digital and creative agencies', 'Trades and home services', 'Professional services', 'Education and training', 'Ecommerce and retail'],
    proof: ['errormakesclever', 'narpaviproperties', 'cutscoffeestudio'],
    working: [
      ['Time zone', 'Four and a half to five and a half hours behind AEST, so your afternoon is our morning.'],
      ['Engagement', 'Direct, or white-label under your agency’s brand.'],
      ['Billing', 'AUD or USD by international transfer.'],
    ],
    edge: [
      { title: 'An overnight shift', body: 'Work handed over at your close of business is ready to review when you start. It is the closest thing to a longer day that exists.' },
      { title: 'White-label for agencies', body: 'We build under your brand, to your standards. Your client sees your team, and you keep the margin and the relationship.' },
      { title: 'Rates that let the project happen', body: 'Projects that do not clear an Australian quote often clear ours comfortably, at the same quality bar.' },
    ],
    faqs: [
      { q: 'How do you manage the time difference?', a: 'Written handovers at the end of each day and a standing overlap window in your afternoon. In practice the gap works for you rather than against you.' },
      { q: 'Do you work white-label for agencies?', a: 'Yes, routinely. Our name appears nowhere, and you own the code and the client relationship.' },
      { q: 'Can you provide ongoing support?', a: 'Yes, under a retainer with agreed response times, including cover inside your business hours.' },
    ],
  },

  {
    slug: 'new-zealand',
    tier: 'apac',
    name: 'New Zealand',
    region: 'Auckland, Wellington and Christchurch',
    country: 'New Zealand',
    countryCode: 'NZ',
    presence: 'remote',
    seoTitle: 'Outsourced Marketing & Development for New Zealand | Crewmate',
    description:
      'Outsourced digital marketing, white-label SEO and development for New Zealand businesses and agencies. Brief at the end of your day, review in the morning.',
    keywords:
      'outsource digital marketing New Zealand, white label SEO NZ, offshore web development New Zealand, outsourced marketing team Auckland, white label web development NZ, fractional CMO New Zealand',
    hero: ['Your crew', { t: 'for New Zealand', i: true }],
    lede: 'Marketing and development capacity for Kiwi businesses and agencies, working while you sleep.',
    intro:
      'New Zealand businesses face a small talent pool and high local rates, which is why so many agencies there run lean and say no to work. We are six and a half to seven and a half hours behind, depending on daylight saving, so your afternoon overlaps our morning and a brief sent at the end of your day is done by the time you are back. For agencies, that turns into white-label SEO, ads and development that let you take the work you would otherwise turn down.',
    sectors: ['Digital and creative agencies', 'Tourism and hospitality', 'Trades and home services', 'Education providers', 'Ecommerce and primary-sector exporters'],
    proof: ['errormakesclever', 'sarancastle', 'narpaviproperties'],
    working: [
      ['Time zone', 'Six and a half to seven and a half hours behind NZ time; your afternoon is our morning.'],
      ['Engagement', 'Direct, or white-label under your agency’s brand.'],
      ['Billing', 'NZD or USD by international transfer.'],
    ],
    edge: [
      { title: 'The overnight shift', body: 'Work handed over at your close of business is ready for review when you start the next day.' },
      { title: 'White-label for agencies', body: 'SEO, ads, funnels and builds under your brand, so you can grow without hiring ahead of the pipeline.' },
      { title: 'Rates that clear the budget', body: 'Projects that never made it past a local quote often fit comfortably within ours.' },
    ],
    faqs: [
      { q: 'How do you handle the time difference?', a: 'A fixed overlap in your afternoon and written handovers at the end of each day. In practice the gap gives you a longer working day.' },
      { q: 'Do you understand the NZ market?', a: 'We research each market’s search behaviour and competitors before starting, and for local SEO we work from your business details and reviews. We will not pretend to local knowledge we do not have.' },
      { q: 'Can we start small?', a: 'Yes. One project or one white-label client is the usual way to test us.' },
    ],
  },

  /* ---------------------------------------------------- Europe and the Americas */
  {
    slug: 'united-states',
    tier: 'global',
    name: 'the United States',
    shortName: 'United States',
    region: 'Nationwide',
    country: 'United States',
    countryCode: 'US',
    presence: 'remote',
    seoTitle: 'Offshore Software Development Team for US Companies | Crewmate',
    description:
      'An offshore development team for US startups and agencies: MVPs, SaaS, dedicated crews and white-label builds, with a fixed overlap in your morning.',
    keywords:
      'offshore software development company for US, outsource software development India, dedicated development team USA, MVP development offshore, white label development agency, hire offshore developers, AI automation agency',
    hero: ['Your crew', { t: 'in the US', i: true }],
    lede: 'An engineering team at a cost that leaves budget for everything else you have to pay for.',
    intro:
      'For a US founder or agency, the arithmetic is hard to argue with: a full Crewmate crew costs less than one junior US developer. The real question is whether the gap in hours ruins it. We run a fixed overlap in your morning, write everything down, and hand work over at the end of each day, which is why most of our US-facing work moves faster than the clock suggests.',
    sectors: ['SaaS and startups', 'Digital and marketing agencies', 'Professional services', 'Ecommerce and D2C', 'Education and coaching'],
    proof: ['errormakesclever', 'vistatech', 'townscholar'],
    working: [
      ['Overlap', 'A fixed window in your morning, every working day.'],
      ['Handover', 'Written end-of-day notes, so you wake up knowing exactly what moved.'],
      ['Billing', 'USD by international transfer.'],
    ],
    edge: [
      { title: 'A whole crew for one salary', body: 'Engineering, design, marketing and an account lead, for less than the loaded cost of a single junior hire.' },
      { title: 'White-label for agencies', body: 'Sell the work, we build it under your brand. You keep the client, the margin and the code.' },
      { title: 'The clock as an asset', body: 'A brief at the end of your day is work in progress by your morning. It only costs you something if nobody writes anything down. We do.' },
    ],
    faqs: [
      { q: 'How do you handle a ten-hour time difference?', a: 'A fixed overlap window in your morning and written end-of-day handovers. The difference is only a problem for teams that rely on ad-hoc chat; we do not.' },
      { q: 'Who owns the intellectual property?', a: 'You do, entirely, on final payment: code, infrastructure and documentation. We sign NDAs and IP assignment as standard.' },
      { q: 'Can you start with something small?', a: 'We prefer it. A small first project tells you whether we are worth a bigger one, and costs you very little to find out.' },
      { q: 'Do you work white-label for US agencies?', a: 'Yes. Your brand, your process, your client. We stay invisible.' },
    ],
  },
  {
    slug: 'united-kingdom',
    tier: 'global',
    name: 'the United Kingdom',
    shortName: 'United Kingdom',
    region: 'London and nationwide',
    country: 'United Kingdom',
    countryCode: 'GB',
    presence: 'remote',
    seoTitle: 'Outsourced Development Team for the UK | Crewmate',
    description:
      'Websites, software and SaaS for UK businesses and agencies. Your morning is our afternoon, GDPR-aware builds, and UK or EU hosting where you need it.',
    keywords:
      'outsource web development UK, offshore development team UK, software development company for UK business, white label web development UK, dedicated developers UK, AI automation agency UK, GDPR compliant development',
    hero: ['Your crew', { t: 'in the UK', i: true }],
    lede: 'Most of our day is your day. A full team at a cost that makes the project viable.',
    intro:
      'The UK is the easiest international market for us to serve well: we are five and a half hours ahead, so our afternoon covers your morning, and the whole relationship runs in English. For agencies, we are the build team you do not have to employ. For businesses, we are the development capacity that makes a project possible at all.',
    sectors: ['Digital and marketing agencies', 'Professional services and consultancies', 'Education and training', 'Ecommerce and retail', 'Property and lettings'],
    proof: ['errormakesclever', 'insightconsulting', 'narpaviproperties'],
    working: [
      ['Overlap', 'Five and a half hours ahead, so your morning is our afternoon.'],
      ['Data', 'GDPR-aware builds, with EU or UK hosting where you need it.'],
      ['Billing', 'GBP or USD by international transfer.'],
    ],
    edge: [
      { title: 'Half a day of overlap', body: 'Your morning is our afternoon. Calls, reviews and answers happen inside your working day without anyone staying late.' },
      { title: 'GDPR taken seriously', body: 'Lawful basis, retention, access and deletion designed in, with hosting in the UK or EU when that is what your policy requires.' },
      { title: 'White-label for agencies', body: 'A build team that never appears in front of your client, with your brand on the work.' },
    ],
    faqs: [
      { q: 'Are your builds GDPR compliant?', a: 'We build to GDPR requirements: consent handling, retention rules, access and deletion, and hosting in the UK or EU where that is required. Compliance is ultimately yours, and we make it straightforward to hold.' },
      { q: 'Do you work with UK agencies white-label?', a: 'Yes. We stay invisible, you keep the client and the margin.' },
      { q: 'Can we pay in pounds?', a: 'Yes, GBP or USD by international transfer, against a written scope.' },
    ],
  },
  {
    slug: 'canada',
    tier: 'global',
    name: 'Canada',
    region: 'Toronto, Vancouver and nationwide',
    country: 'Canada',
    countryCode: 'CA',
    presence: 'remote',
    seoTitle: 'Offshore Development Partner for Canada | Crewmate',
    description:
      'Offshore development, web and SaaS builds for Canadian startups, SMEs and agencies. A morning overlap, written handovers and privacy-aware hosting.',
    keywords:
      'offshore development Canada, outsource software development Canada, web development company for Canadian business, dedicated development team Toronto, white label development Canada, AI automation Canada',
    hero: ['Your crew', { t: 'in Canada', i: true }],
    lede: 'A development team that fits a Canadian SME budget, with a morning overlap and written handovers.',
    intro:
      'Canadian businesses face the same developer costs as US ones with smaller domestic markets to recover them from, which is exactly why offshore capacity makes the difference between building and shelving. We overlap your early mornings, hand over in writing every day, and keep the whole relationship in English.',
    sectors: ['SaaS and startups', 'Professional services', 'Trades and home services', 'Education and training', 'Ecommerce'],
    proof: ['errormakesclever', 'vistatech', 'cutscoffeestudio'],
    working: [
      ['Overlap', 'A fixed window in your morning, every working day.'],
      ['Handover', 'Written end-of-day notes on what moved and what is next.'],
      ['Billing', 'CAD or USD by international transfer.'],
    ],
    edge: [
      { title: 'Budget that stretches', body: 'A full crew for less than one local hire, which is often the difference between a project happening and not.' },
      { title: 'Privacy-aware builds', body: 'PIPEDA-aware data handling, with Canadian or US hosting where your policy requires it.' },
      { title: 'Overnight progress', body: 'Work moves while you sleep, and you get a written account of exactly what moved.' },
    ],
    faqs: [
      { q: 'Can our data stay in Canada?', a: 'Yes. We will host in the region your policy requires and tell you what each option costs.' },
      { q: 'How do we handle contracts across borders?', a: 'A written scope and agreement, NDA and IP assignment, with payment by international transfer. We have done this many times.' },
      { q: 'Do you work with Canadian agencies?', a: 'Yes, white-label, under your brand and your process.' },
    ],
  },
  {
    slug: 'europe',
    tier: 'global',
    name: 'Europe',
    region: 'Germany, the Netherlands, the Nordics and the wider EU',
    country: 'Europe',
    countryCode: 'EU',
    presence: 'remote',
    seoTitle: 'Offshore Software Development Partner for Europe | Crewmate',
    description:
      'An offshore development partner for European businesses: GDPR-aware builds, EU hosting and four to five hours of daily overlap, below nearshore rates.',
    keywords:
      'offshore software development Europe, outsource development Germany, nearshore alternative India, dedicated development team Europe, GDPR compliant development partner, white label development Europe, AI automation Europe',
    hero: ['Your crew', { t: 'in Europe', i: true }],
    lede: 'A GDPR-aware build team with four to five hours of daily overlap, at a cost nearshore cannot match.',
    intro:
      'European companies usually weigh offshore against nearshore, and nearshore wins on hours while losing on cost. We sit in a useful middle: four to five hours of overlap with Central European time, English-language delivery, GDPR-aware builds and EU hosting, at rates meaningfully below Central and Eastern Europe.',
    sectors: ['SaaS and B2B technology', 'Manufacturing and industrial', 'Ecommerce and D2C', 'Agencies and studios', 'Professional services'],
    proof: ['errormakesclever', 'insightconsulting', 'townscholar'],
    working: [
      ['Overlap', 'Four to five hours with CET, covering your whole morning.'],
      ['Data', 'GDPR-aware builds with EU-region hosting where you need it.'],
      ['Billing', 'EUR or USD by international transfer.'],
    ],
    edge: [
      { title: 'Cheaper than nearshore, close enough in hours', body: 'Rates below Central and Eastern Europe, with an overlap long enough that it rarely comes up.' },
      { title: 'GDPR designed in', body: 'Consent, retention, access and deletion handled as architecture, not a cookie banner added at the end.' },
      { title: 'English-language delivery', body: 'Code, documentation, meetings and handover, all in English, with no translation layer in between.' },
    ],
    faqs: [
      { q: 'Can you host inside the EU?', a: 'Yes. EU-region hosting is standard for European clients, and we will walk you through the data flows so you can document them.' },
      { q: 'How does this compare to a nearshore team in Poland or Portugal?', a: 'You lose two to three hours of overlap and gain a significant cost difference. For most projects that trade is worth it; for a team that needs constant live pairing, it may not be. We will say so.' },
      { q: 'Do you sign DPAs?', a: 'Yes, alongside the NDA and the main agreement.' },
    ],
  },
  {
    slug: 'ireland',
    tier: 'global',
    name: 'Ireland',
    region: 'Dublin, Cork and Galway',
    country: 'Ireland',
    countryCode: 'IE',
    presence: 'remote',
    seoTitle: 'Outsourced Development & Marketing for Irish Businesses | Crewmate',
    description:
      'Offshore development, white-label SEO and outsourced marketing for Irish SMEs, startups and agencies, with a morning overlap and GDPR-aware delivery.',
    keywords:
      'outsource software development Ireland, offshore development team Ireland, white label SEO Ireland, outsourced marketing Dublin, white label web development Ireland, digital marketing outsourcing Ireland, GDPR compliant development',
    hero: ['Your crew', { t: 'for Ireland', i: true }],
    lede: 'Development and marketing capacity for Irish businesses, at a cost Dublin rates make hard to match.',
    intro:
      'Ireland has a world-class tech scene and the salary levels to go with it, which leaves Irish SMEs, startups and agencies competing with global giants for the same developers and marketers. We give them a crew instead: four and a half to five and a half hours ahead, so your morning is our afternoon, with GDPR-aware handling of data and work that moves overnight. For agencies we work white-label; for startups we take the MVP and the launch marketing together.',
    sectors: ['Startups and SaaS', 'Digital and marketing agencies', 'Professional and financial services', 'Hospitality and tourism', 'Ecommerce and retail'],
    proof: ['errormakesclever', 'insightconsulting', 'townscholar'],
    working: [
      ['Time zone', 'Four and a half to five and a half hours ahead of Irish time; your morning is our afternoon.'],
      ['Data', 'GDPR-aware delivery, data processing agreements and EU hosting where you need it.'],
      ['Billing', 'EUR or USD by international transfer.'],
    ],
    edge: [
      { title: 'A team, not a bidding war', body: 'Skilled people without competing against multinational salaries for them.' },
      { title: 'GDPR by default', body: 'Consent, data minimisation and EU hosting built in rather than retrofitted.' },
      { title: 'White-label for agencies', body: 'SEO, PPC and builds under your brand, so your team sells and we deliver.' },
    ],
    faqs: [
      { q: 'Will you sign a data processing agreement?', a: 'Yes, as standard where we handle personal data, and we can host in EU regions.' },
      { q: 'How does the time difference work?', a: 'Your morning overlaps our afternoon, and written end-of-day handovers cover the rest.' },
      { q: 'Do you work with Irish agencies?', a: 'We work white-label for agencies across the UK and Europe, and Irish agencies fit the same model.' },
    ],
  },
];

/** Markets keyed by slug, for the route to look up. */
export const markets = marketList;
export const marketBySlug = Object.fromEntries(marketList.map((m) => [m.slug, m]));
export const marketsIn = (tier) => marketList.filter((m) => m.tier === tier);

/** How a market is named in a sentence: "in Chennai", "in the United States". */
export const marketLabel = (m) => m.shortName || m.name;

/**
 * Crewmate copy.
 *
 * Positioning: Crewmate is an extended technology and growth team for
 * businesses: Technology (the outsourced CTO), Growth (the outsourced CMO)
 * and Intelligence (the AI and automation team), working as one.
 *
 * Claims rule: describe what we build and how we work. No invented client
 * names, results, numbers, awards or company history.
 */

export const brand = {
  name: 'Crewmate',
  tagline: 'Your Business. Our Crew.',
  positioning: 'The team that builds and runs the systems behind growing businesses',
  short: 'Your technology, growth and AI team.',
  footer: 'We build the systems behind growing businesses.',
  promise:
    'We build your technology, bring in customers and automate the work behind your business, all through one connected team.',
};

export const hero = {
  eyebrow: 'Your outsourced technology, growth & AI team',
  lines: ['Your business needs more than an agency.', 'It needs', 'a crew.'],
  lede:
    'We build your technology, bring in customers and automate the work behind your business — all through one connected team.',
  primary: 'Let’s build together',
  secondary: 'Explore what we do',
  sign: ['Technology. Growth. Intelligence.', 'One crew. Everything connected.'],
};

/* ---------------- chapter 01 · the problem ---------------- */

export const problem = {
  label: 'The problem',
  title: 'You started a business. Not a full-time job managing vendors.',
  body:
    'One team builds your website. Another runs your marketing. Someone else manages your CRM. And when something needs fixing, you’re the one connecting the dots.',
  cta: 'Here’s a better way',
  /** Fragments of a typical business, drawn as disconnected systems. */
  fragments: [
    { key: 'marketing', label: 'Marketing agency', note: 'Campaigns that never see the sales data', fix: 'Campaigns learn from real sales' },
    { key: 'software', label: 'Software team', note: 'Built to a brief, then left alone', fix: 'Built, run and improved' },
    { key: 'sales', label: 'Sales tools', note: 'Leads that live in someone’s inbox', fix: 'Every lead in one CRM' },
    { key: 'ops', label: 'Manual operations', note: 'Work done by hand, again every day', fix: 'Workflows that run themselves' },
    { key: 'data', label: 'Customer data', note: 'Split across five different tools', fix: 'One record per customer' },
    { key: 'process', label: 'Repetitive processes', note: 'The same steps, repeated forever', fix: 'AI agents do the repeats' },
  ],
};

/* ---------------- chapter 02 · the realisation ---------------- */

export const realisation = {
  label: 'A better way',
  title: 'It needs one team that understands the whole picture.',
  body:
    'Your business doesn’t need more disconnected service providers. It needs the website, the marketing and the operations planned by one team, so a lead reaches your CRM on its own, a campaign learns from what actually sold and nobody has to connect the dots by hand.',
};

/* ---------------- chapter 03 · introducing Crewmate ---------------- */

export const intro = {
  label: 'Meet your new crew',
  title: 'Three capabilities. One team. A business that works better.',
  body: [
    'Most agencies focus on individual deliverables. We look at how everything works together.',
    'From the technology your business runs on to the marketing that drives demand and the automation that saves time, we bring the right capabilities together under one roof.',
  ],
  capabilities: [
    { n: '01', key: 'technology', title: 'Technology', body: 'Build the digital foundation.', to: '/technology' },
    { n: '02', key: 'growth', title: 'Growth', body: 'Turn attention into customers.', to: '/growth' },
    { n: '03', key: 'intelligence', title: 'Intelligence', body: 'Make everyday operations smarter.', to: '/ai-automation' },
  ],
  cta: 'Explore our capabilities',
};

/* ---------------- chapter 04 · three crews ---------------- */

export const crews = [
  {
    key: 'technology',
    n: '01',
    name: 'Technology',
    role: 'Your outsourced CTO',
    verb: 'Build the foundation.',
    to: '/technology',
    title: 'Build the technology your business will grow on.',
    lead: 'Your digital infrastructure should do more than look good. It should solve problems, support your operations and create room to scale.',
    body:
      'We design and develop websites, applications and custom business systems that turn complex requirements into simple, reliable experiences.',
    listTitle: 'What we build',
    points: ['Business websites and web applications', 'Custom software and platforms', 'CRM and ERP solutions', 'API integrations', 'Digital infrastructure and system development'],
    cta: 'Explore Technology',
    requirement: 'Technology: custom software, websites or platforms',
  },
  {
    key: 'growth',
    n: '02',
    name: 'Growth',
    role: 'Your outsourced CMO',
    verb: 'Build the demand.',
    to: '/growth',
    title: 'Turn your marketing into a real growth engine.',
    lead: 'More visibility is good. More qualified customers are better.',
    body:
      'We bring brand strategy, content, performance marketing and conversion optimisation together to help your business attract the right audience and turn attention into action.',
    listTitle: 'What we do',
    points: ['Brand strategy and positioning', 'Digital marketing', 'SEO and organic growth', 'Performance advertising', 'Content and social media', 'Landing pages and conversion funnels'],
    cta: 'Explore Growth',
    requirement: 'Growth: marketing, SEO or lead generation',
  },
  {
    key: 'intelligence',
    n: '03',
    name: 'Intelligence',
    role: 'Your AI & automation team',
    verb: 'Build the efficiency.',
    to: '/ai-automation',
    title: 'Let your business run smarter, not harder.',
    lead: 'Your team’s time is too valuable to spend on repetitive work.',
    body:
      'We connect your tools, automate everyday processes and build AI-powered workflows that help your business respond faster, operate efficiently and scale without unnecessary complexity.',
    listTitle: 'What we automate',
    points: ['AI agents and assistants', 'WhatsApp automation', 'Lead qualification and routing', 'CRM and workflow automation', 'Business process automation', 'System integrations'],
    cta: 'Explore AI & Automation',
    requirement: 'Intelligence: AI agents and automation',
  },
];

/* ---------------- chapter 05 · the ecosystem ---------------- */

export const ecosystem = {
  label: 'Everything works better together',
  title: 'The real advantage isn’t having three services. It’s having them work as one.',
  body:
    'Imagine a customer discovering your brand, visiting your website, submitting an enquiry, receiving an instant response and entering your sales pipeline — without your team manually connecting every step. That’s what happens when technology, growth and intelligence work together.',
  flow: ['Discover', 'Attract', 'Convert', 'Automate', 'Grow'],
  flowNote: 'One connected system, built around your business.',
  nodes: [
    { key: 'website', label: 'Website', crew: 'Technology', body: 'The front door. Fast, clear and built to turn visitors into enquiries, not just to look good.' },
    { key: 'leads', label: 'Leads', crew: 'Growth', body: 'Every enquiry from every channel lands in one place, tagged with where it came from.' },
    { key: 'crm', label: 'CRM', crew: 'Technology', body: 'One record for every customer, shaped around your process instead of a generic template.' },
    { key: 'sales', label: 'Sales', crew: 'Intelligence', body: 'Leads are qualified and routed to the right person, with follow-ups that never get forgotten.' },
    { key: 'payments', label: 'Payments', crew: 'Technology', body: 'Quotes, invoices and payments connected to the deal that created them.' },
    { key: 'finance', label: 'Finance', crew: 'Technology', body: 'Money in and out reconciled against real orders, so the books match the business.' },
    { key: 'comms', label: 'Customer communication', crew: 'Intelligence', body: 'WhatsApp, email and chat handled in your voice, with a person one tap away.' },
    { key: 'analytics', label: 'Analytics', crew: 'Growth', body: 'One view from the first click to the closed sale, so marketing learns from what actually sells.' },
  ],
  agentNote: 'Automations pass the information between these systems, so nobody types it twice.',
};

/* ---------------- chapter 06 · built around your business ---------------- */

export const builtAround = {
  label: 'How we work',
  title: 'No unnecessary complexity. Just a crew that gets things moving.',
  steps: [
    { n: '01', name: 'Understand', body: 'We learn about your business, your challenges and where you want to go.' },
    { n: '02', name: 'Identify', body: 'We find the gaps, opportunities and systems that need attention.' },
    { n: '03', name: 'Build', body: 'We create the right solutions around your actual business needs.' },
    { n: '04', name: 'Connect', body: 'We bring your tools, teams and workflows together.' },
    { n: '05', name: 'Improve', body: 'We monitor, refine and keep making things work better.' },
  ],
  cta: 'Let’s start a conversation',
};

/* ---------------- why Crewmate ---------------- */

export const why = {
  label: 'Why Crewmate',
  title: 'We don’t just deliver projects. We take ownership of the bigger picture.',
  points: [
    { title: 'One connected team', body: 'No juggling multiple agencies. Get the right expertise working together.' },
    { title: 'Built around your business', body: 'No unnecessary templates or one-size-fits-all solutions.' },
    { title: 'Business-first thinking', body: 'We focus on outcomes, not just deliverables.' },
    { title: 'Long-term partnership', body: 'We stay involved, keep improving and grow alongside your business.' },
    { title: 'Clear communication', body: 'Know what’s happening, what’s next and who’s responsible.' },
  ],
};

/* ---------------- chapter 07 · who we work with ---------------- */

export const audiences = [
  { key: 'startups', name: 'Startups', body: 'Founders who need a product, a brand and a first growth engine without hiring three teams.', needs: ['A first product or platform', 'A brand and a website', 'Early lead generation'] },
  { key: 'smes', name: 'Growing SMEs', body: 'Businesses that have outgrown spreadsheets and scattered tools and need their operations to scale.', needs: ['CRM and operations systems', 'Connected sales and finance', 'Automation of repeat work'] },
  { key: 'agencies', name: 'Agencies', body: 'Studios that want a technology and automation partner behind their own client work.', needs: ['Engineering capacity', 'Custom tools and integrations', 'Automation for delivery'] },
  { key: 'consultants', name: 'Consultants', body: 'Independent experts who want a professional presence and a system that runs the admin for them.', needs: ['A credible website', 'Booking and enquiry flows', 'Client communication automation'] },
  { key: 'established', name: 'Established businesses', body: 'Companies with working operations that need their systems modernised and connected.', needs: ['Legacy systems integrated', 'Internal platforms and portals', 'AI and automation layers'] },
];

/* ---------------- chapter 08 · proof of work ---------------- */

export const proof = {
  label: 'Selected work',
  title: 'Good work speaks. Here’s some of ours.',
  body: 'Every business has a different challenge. We build solutions that meet those challenges with the right mix of technology, creativity and strategy.',
  cta: 'Explore all projects',
};

/**
 * The project cards on the home page and the work page. Challenge and scope
 * come from the live sites and the case studies; no outcomes are claimed
 * here unless the client has published them.
 */
export const workNotes = {
  vistatech: { services: 'Technology · Growth', challenge: 'An unusual promise (pay half only after you are placed) that has to feel believable in seconds.', built: 'A programme landing page with placed students, hiring partners, the full syllabus and a short form that books a mentor call.' },
  errormakesclever: { services: 'Technology · Growth', challenge: 'Several bootcamps, each with its own student and goal, under one brand.', built: 'A multi-page site with a landing page for every course, each written for the student it serves.' },
  agneljohn: { services: 'Technology · Growth', challenge: 'A founder who scaled to ₹10 crore, selling his playbook on one page to people who already teach for a living.', built: 'A long-form landing page and enrolment flow that tells the story and takes the payment.' },
  narpaviproperties: { services: 'Technology', challenge: 'Land buyers who need to trust the title before they will even call.', built: 'A brand site that shows every project, its approvals and its location, with an enquiry on every page.' },
  sarancastle: { services: 'Technology', challenge: 'Custom handmade products, bulk orders and class bookings in one place.', built: 'An e-commerce store with class booking and a gallery of the work, run from one dashboard.' },
  insightconsulting: { services: 'Technology', challenge: 'A dry, technical service that stressed business owners must choose quickly.', built: 'A brand site with a clear service catalogue and an enquiry path from every service.' },
  cutscoffeestudio: { services: 'Technology', challenge: 'An editing studio and a course business that had to live under one creator brand.', built: 'A brand site and course storefront for Premiere Pro, Photoshop and Reels courses.' },
  hrlearnershub: { services: 'Technology · Growth', challenge: 'Convincing HR aspirants that a 60-day programme leads to a real job.', built: 'A brand site, programme page and enrolment flow led by mentors and outcomes.' },
  townscholar: { services: 'Technology · Growth', challenge: 'A creator programme that had to turn a podcast audience into enrolments.', built: 'A narrative course page that tells the founder’s story and captures every lead.' },
};

/* ---------------- FAQs ---------------- */

export const homeFaqs = [
  {
    q: 'What exactly does Crewmate do?',
    a: 'Crewmate is a technology, growth and AI automation partner. We help businesses build digital platforms, acquire customers and streamline operations through connected solutions.',
  },
  {
    q: 'Do I need to use all three services?',
    a: 'Not at all. You can work with us on a single project or bring us in as a long-term partner across multiple areas.',
  },
  {
    q: 'Do you work with startups or established businesses?',
    a: 'We work with businesses at different stages, particularly those looking to improve their technology, marketing and operations.',
  },
  {
    q: 'Can you work with our existing systems?',
    a: 'Yes. We can assess your current tools and identify ways to integrate, improve or extend them wherever technically feasible.',
  },
  {
    q: 'Do you offer ongoing support?',
    a: 'Yes. Depending on the engagement, we can provide maintenance, optimisation, marketing management and ongoing automation support.',
  },
  {
    q: 'How do we get started?',
    a: 'Tell us about your business and what you’re trying to achieve. We’ll understand your requirements and recommend the right way forward.',
  },
  {
    q: 'Who owns what you build?',
    a: 'You do. After final payment, the code, designs and data belong to you.',
  },
  {
    q: 'Do you work with businesses outside India?',
    a: 'Yes. We are based in Tamil Nadu and work with businesses across India and abroad, over calls, shared documents and a staging link you can open at any time.',
  },
];

/* ---------------- service pages ---------------- */

/** One entry per service page. `art` picks the illustration. */
export const servicePages = {
  technology: {
    key: 'technology',
    n: '01',
    name: 'Technology',
    role: 'Your outsourced CTO',
    path: '/technology',
    title: 'Technology, built around your business',
    seoTitle: 'Outsourced CTO, SaaS & Custom Software Development | Crewmate',
    seoKeywords: 'outsourced CTO, CTO as a service, SaaS development company, custom software development, web development company Chennai, web app development India, mobile app development, CRM development, ERP, API integrations, Crewmate',
    headline: 'Build the technology your business will grow on.',
    forWho: [
      'Businesses running on spreadsheets and tools that don’t talk to each other',
      'Founders who need a website or platform built properly the first time',
      'Teams that need a CRM, portal or internal system shaped around how they work',
      'Companies with software that needs integrating, extending or modernising',
    ],
    work: ['narpaviproperties', 'sarancastle', 'insightconsulting'],
    description: 'Custom software, websites, applications, CRM, ERP and integrations, designed and run as your outsourced CTO. The foundation your business runs on.',
    hero: ['Your', { t: 'outsourced', i: true }, 'CTO'],
    lede: 'Your digital infrastructure should do more than look good. We design and develop websites, applications and custom business systems that turn complex requirements into simple, reliable experiences.',
    problemTitle: 'Most businesses run on tools that were never meant to work together.',
    problemBody: 'A website here, a CRM there, a spreadsheet holding the real process together. Technology decisions get made one tool at a time, and nobody is responsible for how the pieces fit. A CTO’s job is to own that picture. We do it for you.',
    capabilities: [
      { name: 'Custom software', body: 'Applications built around your process, not a template that makes you change it.' },
      { name: 'Websites and web apps', body: 'Fast, clear, well-structured sites and applications designed to turn visitors into customers.' },
      { name: 'Business platforms', body: 'Internal systems for operations, approvals, reporting and client or partner portals.' },
      { name: 'CRM and ERP', body: 'One record for every customer and every order, shaped around how you sell and deliver.' },
      { name: 'Integrations', body: 'Payments, accounting, calendars and the tools you already use, connected properly.' },
      { name: 'Digital infrastructure', body: 'Hosting, security, monitoring and a roadmap, so the foundation stays sound as you grow.' },
    ],
    connects: 'Technology is where the other two crews plug in. Growth sends its leads into your CRM, and Intelligence automates the work between your systems.',
    faqs: [
      { q: 'Do you only build from scratch?', a: 'No. Many projects start by connecting or improving what already exists. We build custom where it creates an advantage and use proven tools where they are the better answer.' },
      { q: 'Which technologies do you use?', a: 'React and Next.js on the front end, Node.js, Python or Java on the back end, PostgreSQL and MySQL for data. We choose per project for speed, security and long-term cost rather than by habit.' },
      { q: 'What happens after launch?', a: 'You get the source code, a handover session and an agreed maintenance period. Many businesses then keep us on to run and extend the system.' },
    ],
    requirement: 'Technology: custom software, websites or platforms',
    art: 'technology',
  },
  growth: {
    key: 'growth',
    n: '02',
    name: 'Growth',
    role: 'Your outsourced CMO',
    path: '/growth',
    title: 'Growth, joined to the systems behind it',
    seoTitle: 'Outsourced CMO, SEO & Performance Marketing | Crewmate',
    seoKeywords: 'outsourced CMO, digital marketing agency Chennai, SEO services India, performance marketing, Meta ads, Google Ads, lead generation, marketing funnel, growth marketing, Crewmate',
    headline: 'Turn your marketing into a real growth engine.',
    forWho: [
      'Businesses with a good offer but not enough qualified enquiries',
      'Course creators, training businesses and service firms launching something new',
      'Teams spending on ads without knowing which ones turn into sales',
      'Brands that need a clear position before they spend more on marketing',
    ],
    work: ['vistatech', 'agneljohn', 'errormakesclever'],
    description: 'Brand strategy, content, SEO, performance marketing, lead generation and conversion optimisation, run as your outsourced CMO and connected to your technology.',
    hero: ['Your', { t: 'outsourced', i: true }, 'CMO'],
    lede: 'More visibility is good. More qualified customers are better. We bring brand strategy, content, performance marketing and conversion optimisation together to turn attention into action.',
    problemTitle: 'Marketing that can’t see sales is guessing.',
    problemBody: 'When campaigns run in one place and leads land in another, nobody knows what is working. Reports measure clicks, the business needs customers. We run growth on top of connected systems, so each decision is made from what actually happened.',
    capabilities: [
      { name: 'Brand strategy', body: 'A clear position, voice and story, so the business is easy to understand and hard to confuse with another.' },
      { name: 'Content', body: 'Writing, design and video that answer real customer questions at every stage.' },
      { name: 'SEO', body: 'Technical foundations, content structure and links that earn steady, compounding visibility.' },
      { name: 'Performance marketing', body: 'Paid search and social campaigns tied to leads and sales, not only to clicks.' },
      { name: 'Lead generation', body: 'Funnels, landing pages and forms that bring enquiries into one place, tagged by source.' },
      { name: 'Conversion optimisation', body: 'Testing and refining the journey so more of the visitors you already have take the next step.' },
    ],
    connects: 'Growth works best with the other crews. Technology gives it a CRM to feed, and Intelligence follows up every lead the moment it arrives.',
    faqs: [
      { q: 'Do you promise rankings or lead numbers?', a: 'No. Marketing results depend on your market, offer and budget, and we do not promise outcomes we cannot control. We commit to the work, the measurement and honest reporting.' },
      { q: 'Can you work with our existing marketing?', a: 'Yes. We start by reviewing what is running, keep what works and connect it to your lead and sales data.' },
      { q: 'Do you run ads as well as SEO?', a: 'Yes. Search, content and paid campaigns are planned together, so each supports the others.' },
    ],
    requirement: 'Growth: marketing, SEO or lead generation',
    art: 'growth',
  },
  intelligence: {
    key: 'intelligence',
    n: '03',
    name: 'AI & Automation',
    role: 'Your AI and automation team',
    path: '/ai-automation',
    title: 'AI agents and automation for your business',
    seoTitle: 'AI Automation, AI Agents & WhatsApp Automation | Crewmate',
    seoKeywords: 'AI automation company, AI agents for business, AI agent development, WhatsApp automation, chatbot development, workflow automation, business process automation, AI consulting India, Crewmate',
    headline: 'Let your business run smarter, not harder.',
    forWho: [
      'Teams answering the same questions on WhatsApp and email every day',
      'Businesses losing leads because follow-up depends on someone remembering',
      'Owners copying data between forms, sheets and the CRM by hand',
      'Growing teams that want to scale without adding admin headcount',
    ],
    work: [],
    description: 'Custom AI agents, workflow automation, WhatsApp and email automation and connected systems, built by Crewmate as your AI and automation team.',
    hero: ['Your', { t: 'AI & automation', i: true }, 'team'],
    lede: 'Your team’s time is too valuable to spend on repetitive work. We connect your tools, automate everyday processes and build AI-powered workflows that help your business respond faster and scale without unnecessary complexity.',
    problemTitle: 'Too much of the day goes to work a system could do.',
    problemBody: 'Copying a lead between tools. Replying to the same question for the fiftieth time. Chasing a follow-up that slipped. This is the work automation is for. We find it, build the agent or workflow, and connect it to the rest of your system.',
    capabilities: [
      { name: 'Custom AI agents', body: 'Agents trained on your products, pricing and policies, speaking in your voice and following your rules.' },
      { name: 'Workflow automation', body: 'Approvals, reminders, routing and reports that run on their own across your tools.' },
      { name: 'WhatsApp automation', body: 'Replies, reminders and follow-ups on the official WhatsApp Business platform.' },
      { name: 'Email automation', body: 'Sequences and notifications triggered by what customers actually do.' },
      { name: 'Connected systems', body: 'Agents and automations wired into your CRM, payments and analytics so nothing is re-typed.' },
      { name: 'Intelligent operations', body: 'Monitoring and reporting that surface what needs attention before it becomes a problem.' },
    ],
    connects: 'Intelligence is the thread between the other crews: it moves a lead from Growth into the CRM Technology built, and keeps the whole system moving.',
    faqs: [
      { q: 'Is our data safe with an AI agent?', a: 'Agents only see the knowledge and systems you approve, conversations are logged for you to review, and sensitive actions are routed to a person. Your data is never used to train someone else’s product.' },
      { q: 'Will the agent replace my team?', a: 'No. It handles the repeatable work and hands over to your team, with the whole conversation attached, the moment a person should take it.' },
      { q: 'Are there extra costs?', a: 'Third-party fees such as WhatsApp Business messaging and AI model usage are billed by those providers. We name them in the scope so there are no surprises.' },
    ],
    requirement: 'Intelligence: AI agents and automation',
    art: 'intelligence',
  },
};

/* ---------------- about ---------------- */

export const about = {
  title: 'Why Crewmate exists',
  body: [
    'Most businesses grow by adding vendors. A web agency, a marketing freelancer, a software tool for each department. Each one does its job, and the owner is left holding the pieces together.',
    'We think a business should be able to bring in one crew that understands it end to end: the technology it runs on, the growth that feeds it and the automation that keeps it moving.',
    'That is Crewmate. Not another website agency, but an extended team that builds, connects and manages the systems behind your business.',
  ],
  principles: [
    { title: 'You own what we build', body: 'After final payment, the code, the designs and the data are yours.' },
    { title: 'Scope in writing', body: 'What we build, by when and for how much, agreed before work starts.' },
    { title: 'One accountable crew', body: 'Technology, growth and automation under one roof. No vendor ping-pong.' },
    { title: 'Built to evolve', body: 'Systems designed to grow with the business instead of being rebuilt in two years.' },
  ],
};

/** Client logos in /public/logos. */
export const logoWall = [
  { id: 'errormakesclever', name: 'Error Makes Clever' },
  { id: 'vistatech', name: 'Vista Tech' },
  { id: 'narpaviproperties', name: 'Narpavi Properties' },
  { id: 'insightconsulting', name: 'Insight Consulting' },
  { id: 'sarancastle', name: 'Saran Castle' },
  { id: 'cutscoffeestudio', name: 'Cuts Coffee Studio' },
  { id: 'townscholar', name: 'Town Scholar', dark: true },
  { id: 'hrlearnershub', name: 'HR Learners Hub' },
];

/**
 * Project id -> its logo in /public/logos, or null when we have no logo file
 * for that client, so the markup can skip the <img> instead of rendering a
 * broken one. `logoWall` is the list of logos we actually hold.
 */
export const logoSrc = (id) => (logoWall.some((l) => l.id === id) ? `/logos/${id}.webp` : null);

/** Projects featured on the home page, by id from ./portfolio.js. */
export const featuredWork = ['agneljohn', 'errormakesclever', 'vistatech', 'narpaviproperties', 'insightconsulting', 'cutscoffeestudio', 'hrlearnershub', 'townscholar', 'sarancastle'];

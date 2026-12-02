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
  positioning: 'Your CTO, your CMO and your AI team, under one crew',
  promise:
    'Instead of hiring three leaders and five vendors, you bring in one crew from India that plans, builds and runs the technology, the marketing and the automation behind your business.',
};

export const hero = {
  eyebrow: 'Technology · Growth · Intelligence',
  lede:
    'Crewmate gives your business a CTO, a CMO and an AI and automation team in one crew: the software, the marketing and the automation, planned together and run as one system.',
};

/* ---------------- chapter 01 · the problem ---------------- */

export const problem = {
  title: 'Growing a business shouldn’t mean managing ten different teams.',
  body:
    'One agency for marketing. Another team for software. A separate tool for sales. Spreadsheets for everything in between. Each piece works on its own and none of them talk to each other, so the owner ends up being the integration.',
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
  title: 'What if everything worked together?',
  body:
    'A lead from your website should reach your CRM without anyone copying it. A sale should update your finance. A campaign should learn from what actually closed. Technology, marketing and operations are not separate departments, they are one system, and they should be built like one.',
};

/* ---------------- chapter 03 · introducing Crewmate ---------------- */

export const intro = {
  title: 'Meet the team behind your next stage of growth.',
  statement: 'Your business deserves a crew, not a list of vendors.',
  body:
    'Crewmate is an extended team that sits beside yours. We plan the technology, build the growth engine and automate the repetitive work, and we stay to run it. You get one accountable crew that understands how your business operates, not just how to build software.',
  philosophy: [
    { title: 'Systems, not projects', body: 'A website or a campaign is a piece. We build the whole system the piece belongs to.' },
    { title: 'Your business first', body: 'We study how you sell, serve and operate before we choose a single tool.' },
    { title: 'One crew', body: 'Technology, growth and automation are planned together so nothing falls between teams.' },
  ],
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
    title: 'The foundation your business runs on.',
    body:
      'Custom software, websites, applications and business platforms, designed around how your team actually works and connected into one digital infrastructure.',
    points: ['Custom software and web applications', 'Websites and business platforms', 'CRM and ERP systems', 'Integrations and digital infrastructure'],
    requirement: 'Technology: custom software, websites or platforms',
  },
  {
    key: 'growth',
    n: '02',
    name: 'Growth',
    role: 'Your outsourced CMO',
    verb: 'Build the demand.',
    to: '/growth',
    title: 'The engine that brings the right customers in.',
    body:
      'Brand, content, SEO and performance marketing, plus the funnels behind them: ads, landing pages, WhatsApp and email campaigns, tracked from first click to closed sale.',
    points: ['Marketing funnel setup', 'WhatsApp and email campaigns', 'SEO and performance ads', 'Brand strategy and content'],
    requirement: 'Growth: marketing, SEO or lead generation',
  },
  {
    key: 'intelligence',
    n: '03',
    name: 'Intelligence',
    role: 'Your AI & automation team',
    verb: 'Build the efficiency.',
    to: '/ai-automation',
    title: 'The work that should never need a person.',
    body:
      'Workflow automations and AI steps that capture every enquiry, qualify it, route it and follow up across your CRM, WhatsApp, email and sheets, so nothing is copied by hand.',
    points: ['Workflow automation', 'Lead routing and follow-up', 'CRM and sheet sync', 'AI steps where they help'],
    requirement: 'Intelligence: AI agents and automation',
  },
];

/* ---------------- chapter 05 · the ecosystem ---------------- */

export const ecosystem = {
  title: 'Your business, as one connected system.',
  body:
    'Every business already has these pieces. The difference is whether they are connected. Select a part of the system to see what it does, and how our AI agents and automations keep it moving.',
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
  agentNote: 'AI agents travel the links between these systems, moving information and doing the repeat work.',
};

/* ---------------- chapter 06 · built around your business ---------------- */

export const builtAround = {
  title: 'We don’t force your business into our software.',
  body:
    'Every business sells, serves and operates differently. So we start with yours, find where it leaks time and money, and build the platform that fits. Where a tool you already use works well, we connect it instead of replacing it.',
  generic: [
    'The same software for every business',
    'Your process bent to fit the tool',
    'New tools stacked on old ones',
    'Nobody owns the whole picture',
  ],
  custom: [
    'Platforms shaped around how you work',
    'Software that follows your process',
    'Existing tools connected, not discarded',
    'One crew accountable for the whole system',
  ],
  steps: [
    { n: '01', name: 'Understand', body: 'We learn how your business sells, serves and operates, and who does what.' },
    { n: '02', name: 'Find the gaps', body: 'We map where work is repeated, leads are lost and systems don’t connect.' },
    { n: '03', name: 'Build it custom', body: 'We design and build the platforms and automations your business actually needs.' },
    { n: '04', name: 'Connect what exists', body: 'Your current tools are wired into the system so nothing is thrown away needlessly.' },
    { n: '05', name: 'Keep improving', body: 'We stay on to measure, refine and extend the ecosystem as the business grows.' },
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
  title: 'Real businesses. Real systems. Live right now.',
  body: 'Every project below is a working business. Open any of them and judge the work yourself.',
};

/* ---------------- FAQs ---------------- */

export const homeFaqs = [
  {
    q: 'What does Crewmate do?',
    a: 'Crewmate is an extended technology and growth team for businesses. We build custom software, websites and business platforms (Technology), run brand, content, SEO and performance marketing (Growth), and build AI agents and workflow automation (Intelligence), as one connected system rather than three separate vendors.',
  },
  {
    q: 'How is this different from a website or marketing agency?',
    a: 'An agency delivers a piece: a website, a campaign. We build and connect the whole system around it, so your website feeds your CRM, your marketing learns from your sales and repetitive work is automated. You deal with one crew instead of managing several teams.',
  },
  {
    q: 'Do we have to replace the tools we already use?',
    a: 'No. We start by understanding how your business works and keep what is working. Existing tools such as payment gateways, accounting software or a current CRM can be connected into the system, and we say so plainly when a ready-made tool is the better answer.',
  },
  {
    q: 'Can you build AI agents for WhatsApp and our website?',
    a: 'Yes. We build AI agents trained on your products, pricing and policies that answer enquiries, qualify leads, book appointments and follow up on WhatsApp, website chat and email, and hand the conversation to your team when a person should step in. WhatsApp Business messaging is billed by Meta and its providers, and we name that cost in the scope.',
  },
  {
    q: 'Who owns what you build?',
    a: 'You do. After final payment, the code, designs and data belong to you.',
  },
  {
    q: 'How does a project start, and what does it cost?',
    a: 'It starts with a conversation about your business, then a written scope, timeline and cost, agreed before any work begins. Every project is custom, so we do not publish fixed prices.',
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
    description: 'Custom software, websites, applications, CRM, ERP and integrations, designed and run as your outsourced CTO. Crewmate builds the digital foundation your business runs on.',
    hero: ['Your', { t: 'outsourced', i: true }, 'CTO'],
    lede: 'Custom software, websites, business platforms and the integrations between them: the foundation every other part of your business stands on.',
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
    description: 'Brand strategy, content, SEO, performance marketing, lead generation and conversion optimisation, run as your outsourced CMO and connected to your technology.',
    hero: ['Your', { t: 'outsourced', i: true }, 'CMO'],
    lede: 'Brand, content, search and paid marketing, built on the same systems as the rest of your business so every lead can be followed to a sale.',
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
    description: 'Custom AI agents, workflow automation, WhatsApp and email automation and connected systems, built by Crewmate as your AI and automation team.',
    hero: ['Your', { t: 'AI & automation', i: true }, 'team'],
    lede: 'Custom AI agents and automations that answer, qualify, route and follow up, so your team spends its time on the work that needs a person.',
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
  { id: 'townscholar', name: 'Town Scholar' },
  { id: 'thelearnershub', name: 'The Learners Hub' },
];

/** Projects featured on the home page, by id from ./portfolio.js. */
export const featuredWork = ['vistatech', 'errormakesclever', 'narpaviproperties', 'sarancastle', 'insightconsulting', 'cutscoffeestudio'];

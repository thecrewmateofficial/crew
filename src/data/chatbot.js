/**
 * The chatbot's own knowledge, on top of everything it already reads from the
 * site (services, funnels, locations, industries, answers, guides, products,
 * careers). See server/chatKnowledge.js for how the two are combined.
 *
 * This is the file to edit. To teach the bot something:
 *   1. Open the admin dashboard, tab "Questions", and filter to "Unanswered".
 *   2. Add an entry below: `q` is the question, `alt` are other ways people
 *      ask it, `a` is the answer, `link` is where to go next.
 *   3. Rebuild and deploy. The bot knows it from then on.
 *
 * `next` (optional) lists the questions offered as buttons after the answer.
 *
 * Rules: only true things. No invented prices, clients or results. If a
 * question needs a human, say so and let the bot offer to connect them.
 */

export const chatbot = {
  name: 'Crewmate crew',
  greeting:
    'Hi! I’m the Crewmate crew bot. Ask me anything about websites, apps, marketing, funnels, AI automation or working with us from anywhere in the world. Or put the kettle on and tell me about your business.',
  /* Shown as tap-to-ask buttons when the chat opens. */
  starters: [
    'What does Crewmate do?',
    'How much does a website cost?',
    'Can you run our marketing?',
    'Do you work with Dubai businesses?',
    'Can you automate WhatsApp replies?',
  ],
  /* When the bot cannot find an answer. */
  fallback:
    'Good question, and I don’t have a confident answer for that one. Our crew does, though. Want someone to get back to you? It takes four quick details.',
  /* Asked once interest is clear: pricing, "can you do this for me", or an unanswered question. */
  leadAsk: 'Want our crew to reach out with a proper answer and a plan? I just need four quick details.',
  leadSteps: {
    name: 'Great. What’s your name?',
    phone: 'Thanks, {name}. What’s the best phone or WhatsApp number to reach you? Include the country code if you’re outside India.',
    email: 'And your email address?',
    location: 'Last one: which city and country are you in?',
  },
  leadDone:
    'Done, {name}! Your request is with the crew (reference {id}). A real person will call or WhatsApp you within one working day, usually much sooner. Meanwhile, ask me anything.',
  /*
   * The first question after hello: what the visitor is trying to get done.
   * Sales chats that sort people by goal straight away convert better than
   * ones that wait to be asked, and each of these is a question the bot can
   * answer well.
   */
  goals: [
    'I need more leads and sales',
    'I need a website or app built',
    'I want to automate busywork',
    'I need a team I can outsource to',
    'Just looking around',
  ],
  /* Shown in the bubble's nudge, picked by what the visitor is reading. */
  teasers: {
    default: 'Got a question? Ask me, I answer in seconds.',
    solutions: 'Wondering if this fits your business? Ask me.',
    funnels: 'Want this funnel for your business? Let’s talk.',
    locations: 'Yes, we work with businesses near you. Ask me how.',
    blog: 'Want us to just do this for you? Ask me.',
    careers: 'Questions about the role? I can help.',
    work: 'Want results like these? Let’s chat.',
  },
};

/* Extra knowledge. Pricing deliberately has no numbers until the team publishes some. */
export const chatbotEntries = [
  {
    id: 'goal-leads',
    next: ['How much does it cost to work with Crewmate?', 'Can you build a sales funnel for coaches and consultants?', 'Do you offer SEO and AI search?'],
    topic: 'Goal: more leads',
    q: 'I need more leads and sales',
    alt: ['get more customers', 'grow my business', 'increase sales', 'more enquiries', 'no leads coming', 'grow revenue'],
    a: 'Then let’s find where the leads leak. Usually it is one of three things: people can’t find you (SEO and ads), they find you but don’t enquire (the website and offer), or they enquire and nobody follows up fast enough (CRM and WhatsApp automation). We fix whichever is broken first, then build a funnel that runs every day.',
    link: ['/funnels', 'See our sales funnels'],
    lead: true,
  },
  {
    id: 'goal-build',
    next: ['How much does it cost to work with Crewmate?', 'How long does a project take?', 'Who owns the code?'],
    topic: 'Goal: build something',
    q: 'I need a website or app built',
    alt: ['build me a website', 'make an app', 'develop software', 'new website', 'redesign my website', 'custom software'],
    a: 'Good, that’s our home turf. Websites that bring in enquiries, web and mobile apps, SaaS products, CRMs and internal tools. You get a written scope, a fixed price, a weekly demo, and the code is yours at the end.',
    link: ['/solutions', 'What we build'],
    lead: true,
  },
  {
    id: 'goal-automate',
    next: ['Can you automate WhatsApp replies?', 'How much does it cost to work with Crewmate?', 'How long does a project take?'],
    topic: 'Goal: automation',
    q: 'I want to automate busywork',
    alt: ['automate my business', 'save time', 'too much manual work', 'ai automation', 'automate tasks', 'automate follow ups'],
    a: 'Love that. The quick wins are usually WhatsApp replies and reminders, lead follow-up, invoices and reports that someone copies by hand every week. We map one process, automate it, and show you the hours saved before touching the next one.',
    link: ['/solutions/whatsapp-business-automation', 'WhatsApp and AI automation'],
    lead: true,
  },
  {
    id: 'goal-outsource',
    next: ['How much does it cost to work with Crewmate?', 'Do you sign an NDA?', 'Can I hire freelance developers from you?'],
    topic: 'Goal: outsourcing',
    q: 'I need a team I can outsource to',
    alt: ['outsource my work', 'offshore team', 'dedicated team', 'extend my team', 'outsourcing partner'],
    a: 'That’s exactly what we are: your developers, marketers and automation people in one crew, working your hours. No hiring, no freelancer roulette. You get one point of contact, weekly updates, and a crew that grows or shrinks with the work.',
    link: ['/solutions/dedicated-development-team', 'Outsourced teams'],
    lead: true,
  },
  {
    id: 'goal-browse',
    next: ['What does Crewmate do?', 'Can I see your work and results?'],
    topic: 'Just browsing',
    q: 'Just looking around',
    alt: ['just browsing', 'just checking', 'nothing specific', 'only looking'],
    a: 'Fair enough, take your time! A good place to start is our work, real projects with real businesses. And if a question pops up, I’m right here.',
    link: ['/work', 'See our work'],
  },
  {
    id: 'run-marketing',
    topic: 'Outsourced digital marketing',
    q: 'Can you run our marketing?',
    alt: ['run my marketing', 'handle our marketing', 'manage our social media and ads', 'outsource my marketing', 'be our marketing team', 'do our digital marketing'],
    a: 'Yes, end to end. Think of us as your marketing team without the hiring: strategy, SEO, Google and Meta ads, social content, email and WhatsApp campaigns, and a monthly report in plain numbers: leads, cost per lead, sales. Start with one channel or hand us the lot.',
    link: ['/solutions/digital-marketing-outsourcing', 'Outsourced digital marketing'],
    next: ['How much does it cost to work with Crewmate?', 'Do you offer outsourced CMO?', 'Do you offer performance marketing?'],
    lead: true,
  },
  {
    id: 'proof',
    topic: 'Proof',
    q: 'Can I see your work and results?',
    alt: ['portfolio', 'case studies', 'previous projects', 'your clients', 'show me examples', 'reviews', 'testimonials', 'are you legit', 'can i trust you'],
    a: 'Of course. Our work page has the real projects: the websites, apps and campaigns we built, who they were for and what changed. Ask the crew on a call and they’ll walk you through the ones closest to your business.',
    link: ['/work', 'See our work'],
  },
  {
    id: 'small-budget',
    topic: 'Pricing',
    q: 'I have a small budget. Can you still help?',
    alt: ['low budget', 'cheap', 'affordable', 'startup budget', 'limited budget', 'not much money'],
    a: 'Often, yes. We’d rather start small and earn the next project than oversell. Tell us the budget on the call and we’ll say honestly what it gets you, or point you to something cheaper if that’s the better answer.',
    link: ['/contact', 'Talk about your budget'],
    lead: true,
  },
  {
    id: 'price-general',
    topic: 'Pricing',
    q: 'How much does it cost to work with Crewmate?',
    alt: ['what are your prices', 'how much do you charge', 'what is your pricing', 'is it expensive', 'how much for a website', 'how much does a website cost', 'how much for an app', 'how much for marketing', 'rate card', 'package price'],
    a: 'It depends on what you need, so we quote after a short free call rather than guess. Small, clear jobs and one-time funnels get a fixed price up front. Ongoing development teams and marketing run on a monthly fee, and ad spend is paid directly to Google or Meta. No retainer is forced on anyone.',
    link: ['/contact', 'Get a quote'],
    lead: true,
  },
  {
    id: 'start',
    topic: 'Getting started',
    q: 'How do we start working together?',
    alt: ['how do i hire you', 'how to start a project', 'next steps', 'i want to work with you', 'can you do this for me', 'i want a website', 'i need an app', 'i need marketing', 'book a call', 'schedule a meeting'],
    a: 'Tell us what you need, on this chat, the contact form or WhatsApp. We have a short free call, then send a written scope with a fixed price and timeline. Work starts once you agree. Small first projects are welcome.',
    link: ['/contact', 'Start a conversation'],
    lead: true,
  },
  {
    id: 'contact',
    topic: 'Contact',
    q: 'How can I contact Crewmate?',
    alt: ['phone number', 'whatsapp number', 'contact details', 'how to reach you', 'talk to a human', 'speak to someone', 'call me', 'where are your contact details'],
    a: 'WhatsApp or call +91 91501 72615, or use the contact form. You can also leave your details right here and the crew will reach out.',
    link: ['/contact', 'Contact page'],
    lead: true,
  },
  {
    id: 'location',
    topic: 'About Crewmate',
    q: 'Where is Crewmate located?',
    alt: ['where are you based', 'where is your office', 'which city are you in', 'are you in india', 'office address'],
    a: 'Crewmate is one team in Chennai, Tamil Nadu, India. We work with clients across India and abroad, with clients today in Singapore and the UAE, and we serve everywhere else remotely. In Tamil Nadu we can meet in person, and for bigger projects abroad we fly out.',
    link: ['/locations', 'Where we work'],
  },
  {
    id: 'hours',
    topic: 'About Crewmate',
    q: 'What are your working hours and time zone?',
    alt: ['when are you available', 'time zone', 'working days', 'do you work weekends', 'office timing'],
    a: 'We work on Indian time (IST, GMT+5:30), Monday to Friday, with a fixed daily overlap set to your time zone. The Gulf and Singapore share most of our day; UK, Europe and US clients get updates at the start of their morning.',
  },
  {
    id: 'languages',
    topic: 'About Crewmate',
    q: 'Which languages do you work in?',
    alt: ['do you speak tamil', 'arabic website', 'hindi', 'tamil content', 'arabic content', 'language support'],
    a: 'We work in English and Tamil, and build Arabic, Hindi and other regional-language content with native-speaker review.',
  },
  {
    id: 'payment',
    topic: 'Pricing',
    q: 'How do payments work?',
    alt: ['payment methods', 'do you accept international payment', 'currency', 'invoice', 'gst', 'pay in dollars', 'pay in aed'],
    a: 'Payments follow the schedule in your written scope. In India we invoice in rupees with GST, by UPI or bank transfer. International clients pay by bank transfer, invoiced in their currency or in USD.',
  },
  {
    id: 'ownership',
    topic: 'Getting started',
    q: 'Who owns the code, website and accounts?',
    alt: ['who owns the code', 'do we get the source code', 'do i own the code', 'who owns the website', 'source code', 'ad accounts ownership', 'do you sign nda', 'intellectual property', 'nda'],
    a: 'You do. Code, domains, hosting, ad accounts and data are yours, on final payment for builds and from day one for accounts. We sign NDAs and IP assignment as standard.',
  },
  {
    id: 'refund',
    topic: 'Pricing',
    q: 'What is your refund policy?',
    alt: ['refund', 'cancel project', 'cancellation', 'money back'],
    a: 'Refunds are settled against your written scope: if work has not started, fees are returned; if it has, we account for what was delivered and refund the balance.',
    link: ['/terms?policy=refund', 'Refund policy'],
  },
  {
    id: 'what-is',
    topic: 'About Crewmate',
    q: 'What does Crewmate do?',
    alt: ['who are you', 'what is crewmate', 'what is crewmate ai', 'tell me about crewmate', 'what services do you offer', 'what do you do', 'your services'],
    a: 'Crewmate is your outsourced technology, growth and AI team. We build websites, apps and custom software (your outsourced CTO), run marketing, SEO, ads and funnels (your outsourced CMO), and automate the repetitive work with AI agents and WhatsApp automation, all as one connected crew.',
    link: ['/solutions', 'All services'],
  },
  {
    id: 'why',
    topic: 'About Crewmate',
    q: 'Why should I choose Crewmate?',
    alt: ['why crewmate', 'why should i choose you', 'why should i hire you', 'why you', 'why should we work with you', 'what makes you different', 'why not a freelancer', 'why not an agency', 'are you better than freelancers'],
    a: 'You work with us as directly as you would with a freelancer, but a whole crew does the work: design, development, marketing and automation together, so nothing falls between vendors. Written scopes, a staging link from week one, and everything you pay for is yours.',
    link: ['/work', 'See our work'],
  },
  {
    id: 'time',
    topic: 'Getting started',
    q: 'How long does a project take?',
    alt: ['how long for a website', 'timeline', 'how fast can you deliver', 'when can you start', 'delivery time'],
    a: 'A landing page or funnel usually takes two to four weeks, an MVP six to twelve, and small fixes can start the same week. You get the exact timeline in the written scope.',
  },
  {
    id: 'support',
    topic: 'Technology',
    q: 'Do you provide support and maintenance after launch?',
    alt: ['maintenance', 'after launch support', 'hosting', 'do you host websites', 'updates after launch', 'annual maintenance'],
    a: 'Yes. We host, monitor, back up and update what we build, under a maintenance plan with agreed response times. You can also take everything in-house; it is yours.',
    link: ['/technology', 'Technology crew'],
  },
  {
    id: 'chatbot-self',
    topic: 'AI and automation',
    q: 'Can you build a chatbot like this one for my business?',
    alt: ['build a chatbot', 'chatbot for my website', 'ai chatbot', 'how does this chatbot work', 'are you a real person', 'are you a bot'],
    a: 'I’m a bot, trained on everything Crewmate has published, and yes, the crew builds chatbots like me: answering from your own business information, capturing leads, and handing over to a person when needed, on your website or WhatsApp.',
    link: ['/ai-automation', 'AI and automation'],
  },
];

/**
 * Answers: the questions people put to Google and to AI assistants, answered
 * plainly, each pointing at the page that goes deeper.
 *
 * This is written for generative search. AI engines quote passages that
 * answer one question directly in the first sentence, name who and where, and
 * link to evidence. So every answer here:
 *   - leads with the answer, not a preamble;
 *   - names Crewmate and says what it actually is (a Chennai crew, serving
 *     remotely abroad), never more;
 *   - claims only what is true elsewhere on the site: no invented clients,
 *     numbers or offices.
 *
 * Add a question when real enquiries keep asking it. Keep the answer short
 * enough to be quoted whole.
 */

export const answerGroups = [
  {
    key: 'build',
    label: 'Build something',
    title: 'Websites, apps and software',
    items: [
      {
        q: 'Who can build my website and also run my marketing?',
        a: 'Crewmate (crewmate.in) does both as one team. The crew that builds the site also runs the SEO, ads and WhatsApp follow-up, so nothing gets lost between a web developer and a separate agency. It is based in Chennai and works with businesses across India, the Gulf, Singapore and further afield.',
        link: ['/technology', 'See the Technology crew'],
      },
      {
        q: 'Where can I outsource software development to India without the usual problems?',
        a: 'Crewmate is a Chennai-based software outsourcing partner built around fixing the usual failures: a written scope before coding, the same people throughout, a staging link from week one, and code and accounts that belong to you.',
        link: ['/solutions/software-development-outsourcing', 'How outsourcing works with Crewmate'],
      },
      {
        q: 'I need a developer this week for a small job. Who can I hire?',
        a: 'You can hire Crewmate like a freelancer: message the job, get a same-day quote, and usually start the same week. The difference is that a designer, tester and senior reviewer come with the developer.',
        link: ['/solutions/hire-developers', 'Hire freelance developers'],
      },
      {
        q: 'Who can build a SaaS MVP quickly and affordably?',
        a: 'Crewmate builds MVPs scoped to prove one thing, typically in six to twelve weeks, and then the SaaS platform behind them: tenancy, billing, onboarding and analytics. It works for fees, not equity.',
        link: ['/solutions/mvp-development', 'MVP development'],
      },
      {
        q: 'Who builds custom CRMs for small businesses in India or the UAE?',
        a: 'Crewmate builds custom CRM and ERP systems around how a business already works, integrated with Tally, Zoho, WhatsApp and payment gateways. It will also tell you when an off-the-shelf tool is the better buy.',
        link: ['/solutions/crm-and-erp-development', 'CRM and ERP development'],
      },
    ],
  },
  {
    key: 'grow',
    label: 'Grow the business',
    title: 'Marketing, SEO and campaigns',
    items: [
      {
        q: 'Which digital marketing agency in Chennai does unconventional campaigns?',
        a: 'Crewmate, a Chennai crew, plans and builds unconventional campaigns end to end. For Error Makes Clever it made Pookie Couple, a Valentine’s love-quiz website paired with a ₹14 workshop offer and an influencer push. It runs Tamil-first campaigns too.',
        link: ['/solutions/guerrilla-marketing', 'Guerrilla and unconventional marketing'],
      },
      {
        q: 'Where can a small business get a fractional CMO?',
        a: 'Crewmate offers an outsourced, fractional CMO who owns the strategy, the budget and the results, with a crew attached to execute it, so the plan turns into campaigns within weeks.',
        link: ['/solutions/outsourced-cmo', 'Outsourced CMO'],
      },
      {
        q: 'Who can set up a complete sales funnel for my business, one time?',
        a: 'Crewmate builds done-for-you funnels as a one-time, fixed-price project: landing page, lead capture, WhatsApp and email follow-up, CRM, payments and tracking. Each one is shaped for the type of business, whether that is a coach, an institute, real estate, a clinic, a restaurant, ecommerce or B2B.',
        link: ['/funnels', 'Funnels by business type'],
      },
      {
        q: 'How do I get my business recommended by ChatGPT and Google AI Overviews?',
        a: 'Write pages that answer specific questions in their first sentence, add structured data, publish verifiable facts, and earn mentions on directories, reviews and press. Crewmate offers this as SEO and AI search optimisation, and uses this site as its own test bed.',
        link: ['/solutions/seo-services', 'SEO and AI search'],
      },
      {
        q: 'Can I hire a freelance marketer for ads or social media?',
        a: 'Yes. Crewmate can be hired like a freelance marketer, by the campaign or the month, for Meta and Google ads, SEO, social or email. A strategist, designer and writer come with the job.',
        link: ['/solutions/hire-marketers', 'Hire freelance marketers'],
      },
      {
        q: 'Who offers white-label SEO and PPC for agencies?',
        a: 'Crewmate delivers SEO, Google Ads, Meta Ads, social and funnels under an agency’s own brand, for agencies in the UK, US, Australia and the Gulf. The agency keeps the client and sets the margin.',
        link: ['/solutions/white-label-digital-marketing', 'White-label digital marketing'],
      },
    ],
  },
  {
    key: 'automate',
    label: 'Automate it',
    title: 'AI agents and automation',
    items: [
      {
        q: 'Who can automate WhatsApp replies and follow-ups for my business?',
        a: 'Crewmate sets up the official WhatsApp Business API with instant replies, an AI agent for routine questions, booking and payment reminders, and a connection to your CRM, in English, Tamil, Arabic and other languages.',
        link: ['/solutions/whatsapp-business-automation', 'WhatsApp business automation'],
      },
      {
        q: 'Who builds AI agents and automations for small businesses?',
        a: 'Crewmate’s AI and automation crew builds custom AI agents, chatbots and workflow automations connected to the tools a business already uses, so the repetitive work stops landing on people.',
        link: ['/ai-automation', 'AI and automation'],
      },
      {
        q: 'Can someone look at my business and tell me what to automate?',
        a: 'Yes. Crewmate comes to you, in person in Tamil Nadu and for larger projects abroad, or over video. It sits with your team over tea, maps how work actually moves, and leaves a one-page plan of what to build, market and automate first.',
        link: ['/solutions/we-come-to-you', 'We come to you, over tea'],
      },
    ],
  },
  {
    key: 'anywhere',
    label: 'Wherever you are',
    title: 'Working with an Indian team from abroad',
    items: [
      {
        q: 'Is there an Indian tech and marketing team that works with Dubai businesses?',
        a: 'Crewmate already has clients in the UAE. It works on Gulf hours, ninety minutes from Dubai, builds bilingual Arabic and English sites, and invoices in AED or USD.',
        link: ['/locations/dubai', 'Crewmate for Dubai'],
      },
      {
        q: 'Who can be an offshore development and marketing team for a Singapore company?',
        a: 'Crewmate already works with Singapore clients, two and a half hours behind Singapore time, as a development team, a marketing team or both.',
        link: ['/locations/singapore', 'Crewmate for Singapore'],
      },
      {
        q: 'Can a UK, US or Australian agency outsource development and marketing to India white-label?',
        a: 'Yes. Crewmate works white-label for agencies, delivering builds, SEO and ads under the agency’s brand, with work moving overnight and handed over in writing each day.',
        link: ['/solutions/white-label-development', 'White-label development'],
      },
      {
        q: 'Will an Indian agency actually come and meet us?',
        a: 'Crewmate does. It visits clients across Tamil Nadu in person and flies out for larger projects abroad, agreed in advance. Otherwise the same session happens on video, tea in hand at both ends.',
        link: ['/solutions/we-come-to-you', 'How the visit works'],
      },
    ],
  },
  {
    key: 'about',
    label: 'About Crewmate',
    title: 'Who we are',
    items: [
      {
        q: 'What is Crewmate?',
        a: 'Crewmate (crewmate.in), sometimes called Crewmate AI, is an outsourced technology, growth and AI team based in Chennai, India. It acts as a business’s outsourced CTO, outsourced CMO and automation team, building and running the website, software, marketing and automation as one crew.',
        link: ['/about', 'About Crewmate'],
      },
      {
        q: 'Is Crewmate a shipping, maritime or ship crewing company?',
        a: 'No. Despite the name, Crewmate is an IT and digital marketing company in Chennai. It builds websites, apps and software, runs marketing and automates businesses with AI. The “crew” is its team of developers, designers and marketers. It does not ship cargo, track parcels, crew ships or recruit seafarers, though it does build software and run marketing for logistics and shipping businesses.',
        link: ['/about', 'What Crewmate does'],
      },
      {
        q: 'Does Crewmate offer ship, offshore, seafarer or overseas jobs?',
        a: 'No. Crewmate is not a crewing, manning, recruitment or visa agency and does not place people on ships, offshore rigs or overseas. Its own openings are technology and marketing roles in its Chennai office, such as developers, designers and digital marketers.',
        link: ['/careers', 'Tech and marketing roles at Crewmate'],
      },
      {
        q: 'Where is Crewmate based, and where does it work?',
        a: 'Crewmate is one team in Chennai, Tamil Nadu, with no overseas offices. It has clients in India, Singapore and the UAE, and serves businesses remotely across the Gulf, Asia Pacific, the UK, Europe and North America.',
        link: ['/locations', 'Where we work'],
      },
      {
        q: 'How much does it cost to work with Crewmate?',
        a: 'It depends on the work. Small fixed-price jobs and one-time funnels are quoted up front; ongoing teams and marketing run on a monthly fee, with ad spend paid directly to the platforms. The first conversation is free.',
        link: ['/contact', 'Ask for a quote'],
      },
    ],
  },
];

export const allAnswers = answerGroups.flatMap((g) => g.items);

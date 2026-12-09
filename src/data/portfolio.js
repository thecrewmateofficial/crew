/**
 * Project content.
 *
 * Facts, metrics and quotes here were taken from the live client sites.
 * `founder.quote` is only filled in where the client has published the words
 * themselves — no invented testimonials. `founder.image: null` falls back to a
 * monogram rather than a stand-in face.
 *
 * `pages` lets one client cover several builds. The first page is the one the
 * card shows by default.
 */

export const studio = {
  name: 'Crewmate',
  location: 'Tamil Nadu, India',
};

const projectList = [
  {
    id: 'vistatech',
    name: 'Vista Tech',
    domain: 'analyst.vistatech.org',
    url: 'https://analyst.vistatech.org/',
    category: 'Edtech · Analytics training',
    year: '2026',
    status: 'live',
    accent: '#F25C3B',
    accentInk: '#2A0E1E',
    tagline: 'Learn analytics in 60 days. Pay half after you get the job.',
    description:
      'Vista Tech trains people in Chennai to become data and business analysts in 60 days, taught live in Tamil. Their offer is unusual (half the fee is paid only after placement), so the page has to make that promise clear and believable: placed students up front, the hiring partners, the full nine-module syllabus, and a short enquiry form that books a call with a mentor.',
    pages: [{ shot: 'vistatech', label: 'Analyst programme', url: 'https://analyst.vistatech.org/' }],
    details: [
      ['Scope', 'Programme landing page · Lead capture · Syllabus'],
      ['Programme', 'Excel · SQL · Python · Power BI · Tableau'],
      ['Audience', 'Freshers and career switchers in Tamil Nadu'],
      ['Status', 'Live'],
    ],
    metrics: [
      ['60 days', 'Live programme'],
      ['9', 'Modules + capstone'],
      ['6.7 LPA', 'Highest package cracked'],
    ],
    founder: { name: 'Dhanush Priya', role: 'Founder', initials: 'DP', image: '/people/dhanushpriya.webp', quote: null },
    trust: {
      label: 'Hiring through their placement partners',
      logos: ['Kyndryl', 'Wipro', 'Cognizant', 'Fujitsu', 'ZoomInfo', 'CAPCO'],
    },
  },

  {
    id: 'errormakesclever',
    name: 'Error Makes Clever',
    domain: 'errormakesclever.com',
    url: 'https://www.errormakesclever.com/',
    category: 'Edtech',
    year: '2024 to 2025',
    status: 'live',
    accent: '#F5A524',
    accentInk: '#1A1206',
    tagline: 'Making tech simple.',
    description:
      'Error Makes Clever teaches development and design in Tamil. We have worked across their platform rather than on a single page: the main site, plus a dedicated landing page for each bootcamp they run. The two course pages here are the ones that do the heavy lifting: explain the programme, show the outcome, get the right person to apply.',
    pages: [
      { shot: 'emc-uiux', label: 'UI/UX Course', url: 'https://www.errormakesclever.com/ui-ux' },
      { shot: 'emc-fullstack', label: 'Full Stack Course', url: 'https://www.errormakesclever.com/fullstack-course' },
      { shot: 'errormakesclever', label: 'Main site', url: 'https://www.errormakesclever.com/' },
    ],
    details: [
      ['Scope', 'Multi-page build · Course landing pages'],
      ['Stack', 'Next.js · React · Tailwind'],
      ['Pages', 'Main site · UI/UX · Full Stack · Workshops'],
      ['Status', 'Live, ongoing'],
    ],
    metrics: [
      ['5,000+', 'Students taught'],
      ['47M+', 'Views on their content'],
      ['15 LPA', 'Highest package'],
    ],
    founder: {
      name: 'Agnel John',
      role: 'Founder',
      image: '/people/agnel.webp',
      initials: 'AJ',
      quote: 'I scaled to ₹10 crore in three years.',
    },
    trust: {
      label: 'Their students now work at',
      logos: ['Accenture', 'Infosys', 'Microsoft', 'Tech Mahindra', 'Tata', 'Eurofins'],
    },
  },

  {
    id: 'agneljohn',
    name: 'Agnel John',
    domain: 'agneljohn.in',
    url: 'https://agneljohn.in/',
    category: 'Personal brand · Course',
    year: '2025',
    status: 'live',
    accent: '#E0D9CB',
    accentInk: '#14120D',
    tagline: 'The Only Choice Playbook.',
    description:
      'Agnel John sells a book and video course to people running education businesses. This is a single page with a single decision at the end of it, so the order matters: his story, who it is for, the six sections, the results, then three ways to buy. Soft light and tactile buttons keep a long page from feeling like a sales letter.',
    pages: [{ shot: 'agneljohn', label: 'Landing page', url: 'https://agneljohn.in/' }],
    details: [
      ['Scope', 'Landing page · Enrolment flow'],
      ['Stack', 'React · Vite'],
      ['Offer', 'Book · Video course · 1:1 call'],
      ['Status', 'Live'],
    ],
    metrics: [
      ['₹10 Cr', 'Scaled in 3 years'],
      ['6', 'Course sections'],
      ['3', 'Access tiers'],
    ],
    founder: {
      name: 'Agnel John',
      role: 'Founder, Error Makes Clever',
      image: '/people/agnel.webp',
      initials: 'AJ',
      quote: 'Learn how to position your course as the only choice.',
    },
    trust: {
      label: 'Written for',
      logos: ['Course creators', 'Edtech founders', 'Training institutes'],
    },
  },

  {
    id: 'townscholar',
    name: 'Town Scholar',
    domain: 'townscholar.netlify.app',
    url: 'https://townscholar.netlify.app/',
    category: 'Creator course',
    year: '2026',
    status: 'developing',
    accent: '#38BDF8',
    accentInk: '#04141F',
    tagline: '0 to 1.5M followers in two years.',
    description:
      'A long page for a creator selling what he learned building an audience. It reads as one story (the job he left, the system he used, the five modules) with the sign-up form sitting where someone is ready for it rather than at the top shouting.',
    pages: [{ shot: 'townscholar', label: 'Landing page', url: 'https://townscholar.netlify.app/' }],
    details: [
      ['Scope', 'Narrative page · Lead capture'],
      ['Stack', 'React · Vite · Netlify'],
      ['Programme', '₹5,999 · 25 seats'],
      ['Status', 'In development'],
    ],
    metrics: [
      ['1.5M+', 'Followers in 2 years'],
      ['30+', 'Brand collaborations'],
      ['500+', 'Creators enrolled'],
    ],
    founder: {
      name: 'Epaphra T',
      role: 'Founder · Storyteller · Podcast host',
      image: '/people/epaphra.webp',
      initials: 'ET',
      quote:
        'I quit my job when I had 70K followers, not because I went viral, but because I had a system that worked.',
    },
    trust: {
      label: 'He has collaborated with',
      logos: ['Apple', 'Zoho', 'Groww', 'Lenskart', 'MakeMyTrip', 'Acko', 'Hostinger', 'Kent'],
    },
  },

  {
    id: 'cutscoffeestudio',
    name: 'CutsCoffeeStudio',
    domain: 'cutscoffeestudio.com',
    url: 'https://www.cutscoffeestudio.com/',
    category: 'Creator studio · Courses',
    year: '2025',
    status: 'live',
    accent: '#4FD1C5',
    accentInk: '#04191A',
    tagline: 'Video editing courses and a studio for creators.',
    description:
      'Shyam runs a rental studio and sells three editing courses in Tamil. Two businesses, one site. We kept it dark and close to the work itself, so the course pages sit beside the studio without either one getting buried.',
    pages: [{ shot: 'cutscoffeestudio', label: 'Main site', url: 'https://www.cutscoffeestudio.com/' }],
    details: [
      ['Scope', 'Brand site · Course storefront'],
      ['Stack', 'Next.js · React'],
      ['Courses', 'Premiere Pro · Photoshop · Reels'],
      ['Status', 'Live'],
    ],
    metrics: [
      ['25,000+', 'Videos edited'],
      ['1,000+', 'Students taught'],
      ['8 yrs', 'Editing experience'],
    ],
    founder: {
      name: 'Shyam',
      role: 'Founder & lead editor',
      image: '/people/shyam.webp',
      initials: 'SH',
      quote:
        'I founded a rental-based studio that supports content creators by giving them a space to produce reels and YouTube videos.',
    },
    trust: {
      label: 'Who the studio is for',
      logos: ['YouTubers', 'Reel creators', 'Podcasters', 'Brand teams'],
    },
  },


  {
    id: 'hrlearnershub',
    name: 'HR Learners Hub',
    domain: 'hrlearnershub.com',
    url: 'https://hrnavin.netlify.app/',
    category: 'Edtech · HR training',
    year: '2026',
    status: 'developing',
    accent: '#3B5BFF',
    accentInk: '#050A1F',
    tagline: 'Become a job-ready IT HR in 60 days.',
    description:
      'Placement-focused HR training for people breaking into IT recruitment. The whole site argues one point, that theory and certificates are not what gets you hired, so it leads with the outcome, names the six mentors behind it, and puts the real Google reviews where the doubt lands. Currently being rebuilt ahead of the move to hrlearnershub.com.',
    pages: [{ shot: 'hrlearnershub', label: 'Main site', url: 'https://hrnavin.netlify.app/' }],
    details: [
      ['Scope', 'Brand site · Programme page · Enrolment'],
      ['Stack', 'React · Vite · ImageKit'],
      ['Programme', 'Training · Internship · Placement support'],
      ['Status', 'In development'],
    ],
    metrics: [
      ['60 days', 'To job-ready'],
      ['6', 'Industry mentors'],
      ['5 / 5', 'Google reviews'],
    ],
    founder: {
      name: 'Navin',
      role: 'IT recruitment & career coaching',
      image: '/people/navin.jpg',
      initials: 'NV',
      quote: null,
    },
    trust: {
      label: 'What the programme covers',
      logos: ['IT recruitment', 'Sourcing & screening', 'Payroll & compliance', 'AI tools for HR', 'Internship'],
    },
  },

  {
    id: 'insightconsulting',
    name: 'Insight Consulting',
    domain: 'insightconsulting.info',
    url: 'https://insightconsulting.info/',
    category: 'Professional services',
    year: '2026',
    status: 'live',
    accent: '#F0552B',
    accentInk: '#1C0803',
    tagline: 'Where clarity meets growth.',
    description:
      'Registrations, GST, income tax, MCA filings and CFO support, handled by one team. Compliance is a dry sell, so the page leads with the enquiry form, groups every service by category in the nav, and spends the middle of the page explaining what usually goes wrong and how they fix it.',
    pages: [{ shot: 'insightconsulting', label: 'Main site', url: 'https://insightconsulting.info/' }],
    details: [
      ['Scope', 'Brand site · Service catalogue · Enquiry'],
      ['Stack', 'React · Vite · ImageKit'],
      ['Services', 'Registration · GST · Tax · MCA · CFO'],
      ['Status', 'Live'],
    ],
    metrics: [
      ['1,000+', 'Business owners'],
      ['400+', 'Clients served'],
      ['10k+', 'Filings handled'],
    ],
    founder: {
      name: 'Revathy Bhalaaji',
      role: 'FCA, ACMA · Certified Independent Director',
      image: '/people/revathy.webp',
      initials: 'RB',
      quote: null,
    },
    trust: {
      label: 'Everything under one roof',
      logos: ['Registration', 'GST', 'Income tax', 'MCA compliance', 'CFO services'],
    },
  },

  {
    id: 'narpaviproperties',
    name: 'Narpavi Properties',
    domain: 'narpaviproperties.com',
    url: 'https://narpaviproperties.com/',
    category: 'Real estate',
    year: '2025',
    status: 'live',
    accent: '#34A186',
    accentInk: '#04180F',
    tagline: 'Nilam + Nambikai = Narpavi.',
    description:
      'DTCP-approved villa plots outside Chennai. Everyone who lands here is asking the same three things: is the title clear, can I see it, will you help with the paperwork. So the site answers those first and keeps the project galleries and the FAQ close behind.',
    pages: [{ shot: 'narpaviproperties', label: 'Main site', url: 'https://narpaviproperties.com/' }],
    details: [
      ['Scope', 'Brand site · Project showcase · Enquiry'],
      ['Stack', 'React · Vite · ImageKit'],
      ['Projects', 'Padmavathi Nagar · ECR · Singhvi Emerald'],
      ['Status', 'Live'],
    ],
    metrics: [
      ['20+', 'Projects delivered'],
      ['4,000+', 'Customers'],
      ['5,000+', 'Reviews'],
    ],
    founder: {
      name: 'Narpavi Properties',
      role: 'Leadership team',
      image: null,
      initials: 'NP',
      quote: null,
    },
    trust: {
      label: 'What buyers ask about',
      logos: ['DTCP approved', 'RERA compliant', 'Clear title', 'Loan assistance'],
    },
  },

  {
    id: 'sarancastle',
    name: 'Saran Castle',
    domain: 'sarancastle.com',
    url: 'https://sarancastle.com/',
    category: 'Handcraft commerce',
    year: '2025',
    status: 'live',
    accent: '#A855F7',
    accentInk: '#150720',
    tagline: 'Crafting memories, inspiring creators.',
    description:
      'Saranya makes miniature shadow boxes and resin art, and teaches people to make them. The site had to hold both: nine product themes, bulk corporate orders, and class booking for online and in-person sessions, without turning into a catalogue nobody reads.',
    pages: [{ shot: 'sarancastle', label: 'Main site', url: 'https://sarancastle.com/' }],
    details: [
      ['Scope', 'E-commerce · Class booking · Gallery'],
      ['Stack', 'React · ImageKit'],
      ['Catalogue', 'Miniatures · Resin · Clay · Gifting'],
      ['Status', 'Live'],
    ],
    metrics: [
      ['500+', 'Students taught'],
      ['9', 'Product themes'],
      ['2', 'Class formats'],
    ],
    founder: {
      name: 'Saranya Durairajan',
      role: 'Founder',
      image: '/people/saranya.webp',
      initials: 'SD',
      quote:
        'My mission is to empower women through creativity. By sharing my knowledge, I hope to inspire others to build their own paths to success.',
    },
    trust: {
      label: 'Who they serve',
      logos: ['Wedding clients', 'Corporate gifting', 'School events', 'Bulk orders'],
    },
  },
];

/** Display order drives the numbering, so reordering the list is enough. */
export const projects = projectList.map((p, i) => ({
  ...p,
  index: String(i + 1).padStart(2, '0'),
}));

/** Normalised page list — every project has at least one. */
export const pagesOf = (p) =>
  p.pages?.length ? p.pages : [{ shot: p.id, label: 'Main site', url: p.url }];

/**
 * The four steps. `accent` tints the drawn artwork that follows the cursor when
 * a step is hovered (see StepArt), and renders inline under it on touch.
 */
export const capabilities = [
  {
    n: '01',
    title: 'Work out what you sell',
    body: 'Before any layout, we get clear on what the business actually sells and who is buying it. Every decision after that is easier.',
    items: ['Discovery', 'Messaging', 'Page structure'],
    accent: '#8B5CF6',
  },
  {
    n: '02',
    title: 'Design the whole thing',
    body: 'Screens, states, empty cases and motion, drawn before we write code. Fewer surprises halfway through the build.',
    items: ['UI design', 'Prototypes', 'Motion'],
    accent: '#38BDF8',
  },
  {
    n: '03',
    title: 'Build it to be fast',
    body: 'React and Next.js front-ends, built to load quickly on the phones your customers are actually using.',
    items: ['Next.js · React', 'CMS & commerce', 'Performance'],
    accent: '#34A186',
  },
  {
    n: '04',
    title: 'Stay after launch',
    body: 'Analytics, fixes and the small changes that come once real people start using the site.',
    items: ['Analytics', 'Iteration', 'Support'],
    accent: '#F5A524',
  },
];

export const services = [
  'Web design',
  'Front-end development',
  'Course & commerce platforms',
  'Landing pages',
  'Ongoing support',
];

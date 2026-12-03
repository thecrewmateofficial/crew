/**
 * Crewmate's own products. Copy comes from each product's own site; nothing
 * here claims user numbers, ratings or results.
 */
export const products = [
  {
    key: 'logicqr',
    name: 'LogicQR',
    host: 'logicqr.com',
    url: 'https://logicqr.com',
    kind: 'Customer feedback and reviews',
    line: 'Every table, bill and counter becomes a place to hear from customers.',
    body: 'LogicQR gives a business its own QR code and review link. Customers scan it and leave feedback in seconds, with no app to download. The owner sees every response on one dashboard and knows what to fix next.',
    points: [
      'One scan to the feedback page',
      'Print it, or share it on WhatsApp, email and social media',
      'Every response on one dashboard',
      'Nothing for customers to install',
    ],
    steps: [
      { title: 'Get your QR code', body: 'Register the business and download its own QR code from the dashboard.' },
      { title: 'Share it anywhere', body: 'Print it for tables, bills and counters, or send the link on WhatsApp, email and social media.' },
      { title: 'Track and improve', body: 'Watch feedback arrive on the dashboard and use it to improve the service.' },
    ],
    forWho: ['Restaurants and cafés', 'Hotels', 'Clinics', 'Retail stores', 'Service businesses'],
    shots: ['/product-media/logicqr-how.jpg', '/product-media/logicqr-features.jpg'],
  },
  {
    key: 'buildfree',
    name: 'buildfree',
    host: 'buildfree.dev',
    url: 'https://buildfree.dev',
    kind: 'A ready-made back office for websites',
    line: 'Build the site. buildfree keeps the products, messages, posts and sign-ups.',
    body: 'Every website has things to keep: products, posts, orders, sign-ups. buildfree keeps them safe and hands the site one link to show them. No servers to run, no database to look after, and the owner can change a price from their phone.',
    points: [
      'Collections you edit like a spreadsheet',
      'Forms that land in one inbox',
      'One link per collection, with keys you can revoke',
      'Works with React, Next.js, Webflow, Framer and AI builders',
    ],
    steps: [
      { title: 'Name it', body: 'Say what you are keeping, like products with a name, price and photo. That is a collection.' },
      { title: 'Fill it', body: 'Add items like a spreadsheet. Change a price from your phone at midnight.' },
      { title: 'Paste it', body: 'Every collection gets a link. Drop it into any site, app or AI builder.' },
      { title: 'Hear back', body: 'Forms land in one inbox. No extra tool, no extra bill.' },
    ],
    forWho: ['Shop owners', 'AI and no-code builders', 'Agencies and freelancers', 'Developers'],
    worksWith: ['React', 'Next.js', 'HTML', 'Webflow', 'Framer', 'Flutter', 'Lovable', 'Bolt', 'v0', 'Cursor'],
    shots: ['/product-media/buildfree-services.jpg', '/product-media/buildfree-steps.jpg'],
  },
];

/** Why running our own products matters to the businesses we build for. */
export const productLessons = [
  { title: 'We run what we build', body: 'Our products have real users, real support messages and real bills. The same habits go into every client system.' },
  { title: 'We feel the bugs first', body: 'When something breaks at night, it is our phone that rings. That is why we test, monitor and keep things simple.' },
  { title: 'What we learn, you get', body: 'Every lesson from launching and growing our own products shapes the way we plan, build and market yours.' },
];

/**
 * Company-site content shared across pages: contact channels, navigation and
 * the policy pages. Page copy lives next to the page that renders it
 * (see ./brand.js), and client work lives in ./portfolio.js.
 */

/** Prefilled on every WhatsApp link, so the first message already has context. */
export const WHATSAPP_MESSAGE =
  'Hi Crewmate, I came from your website and want to talk about my business.';

/**
 * Contact channels. These are the studio's existing, working channels, kept
 * in one place so they can be swapped in a single edit.
 */
export const contact = {
  /*
   * No public email address. The domain has no mailbox behind it, so printing
   * one only collects scrapers and bounces; enquiries come through the form,
   * WhatsApp or the phone. Put a working address back here and every channel
   * below returns on its own — each place that shows it already checks.
   */
  email: null,
  phone: '+91 91501 72615',
  phoneHref: 'tel:+919150172615',
  whatsapp: `https://wa.me/919150172615?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`,
  /* Instagram and LinkedIn links come back once Crewmate's own pages are up. */
  location: 'Chennai, Tamil Nadu, India',
};

/** The production origin, used for canonical URLs and structured data. */
export const SITE_URL = 'https://crewmate.in';

/* The logo is the way home, so "Home" is not listed (the menu adds it). */
export const navLinks = [
  { to: '/technology', label: 'Technology' },
  { to: '/growth', label: 'Growth' },
  { to: '/ai-automation', label: 'AI & Automation' },
  { to: '/work', label: 'Our Work' },
  { to: '/solutions', label: 'How We Work' },
  { to: '/funnels', label: 'Sales Funnels' },
  { to: '/answers', label: 'Ask Us Anything' },
  { to: '/industries', label: 'Industries' },
  { to: '/locations', label: 'Where We Work' },
  { to: '/products', label: 'Products' },
  { to: '/campaigns/pookie-couple', label: 'Campaigns' },
  { to: '/about', label: 'About' },
  { to: '/careers', label: 'Careers' },
  { to: '/blog', label: 'Insights' },
  { to: '/contact', label: 'Contact' },
];

export const policies = [
  {
    id: 'terms',
    label: 'Terms and Conditions',
    intro:
      'Crewmate provides technology, growth and automation services. Every engagement runs on a written proposal or agreement made with you, and these terms sit behind it. Where the two differ, your agreement is what counts.',
    blocks: [
      {
        title: 'Scope of work',
        body: 'What we will deliver is set out in the written scope agreed for your project. Anything outside it is quoted separately and goes ahead only once you have approved it, so the price never moves without your say-so.',
      },
      {
        title: 'Fees and payment',
        body: 'Fees, the payment schedule and any milestones are agreed in writing before work starts, and we invoice against the stages set out there. Taxes are charged as applicable.',
      },
      {
        title: 'Timelines',
        body: 'Each project has its own timeline, agreed with you before we begin. Timelines assume we receive the content, access and approvals we have asked for; where a date depends on something from your side, we will say so at the time.',
      },
      {
        title: 'Client responsibilities',
        body: 'Please give us accurate project details and respond to questions and approvals within a reasonable time. Delays on either side are discussed openly and the schedule adjusted rather than quietly missed.',
      },
      {
        title: 'Support after delivery',
        body: 'Projects include a support period agreed as part of the engagement. Ongoing maintenance, hosting and development beyond that are available under a separate arrangement.',
      },
      {
        title: 'Ownership',
        body: 'Once fees for the work are settled, the deliverables are yours: content, code and the infrastructure set up for you. We may feature completed work in our portfolio unless you ask us not to, and we never do so for white-label projects.',
      },
      {
        title: 'Confidentiality',
        body: 'Anything you share with us about your business stays confidential, and we are happy to sign a non-disclosure agreement before we see anything sensitive.',
      },
      {
        title: 'Agreements and law',
        body: 'Each engagement is governed by the agreement signed for it and by the laws of India, with courts in Chennai, Tamil Nadu having jurisdiction, unless your agreement with us says otherwise.',
      },
    ],
  },
  {
    id: 'privacy',
    label: 'Privacy Policy',
    intro:
      'Your privacy is important to us. We collect your personal details (name, email, payment information) and project information to manage your account and deliver services.',
    blocks: [
      {
        title: 'Data security',
        body: 'Your information is held on secure, access-controlled infrastructure, and only the people who need it to deliver your project can reach it.',
      },
      {
        title: 'Website chat',
        body: 'When you use the chat on this website, the messages you send and the replies you get are saved, along with the page you were on and an approximate country and city from your connection. If you choose to leave your name, phone, email and location, our team uses them only to get back to you about your enquiry. The chat answers from our own website content and is not sent to any outside AI service. Ask us and we will delete a conversation.',
      },
      {
        title: 'Data use',
        body: 'We do not sell or rent your information. Your data is only shared as necessary to complete the project (e.g., with payment processors).',
      },
      {
        title: 'Retention',
        body: 'We retain your data for as long as needed for service delivery and legal purposes.',
      },
      {
        title: 'User rights',
        body: 'You may request access, correction, or deletion of your personal information at any time.',
      },
    ],
  },
  {
    id: 'refund',
    label: 'Cancellation / Refund Policy',
    intro:
      'We would rather sort a problem out than hold on to money for work you did not get. Cancellations and refunds are handled against the written scope agreed for your project.',
    blocks: [
      {
        title: 'Cancellation',
        body: 'You can ask to cancel an engagement at any point. Get in touch through the Crewmate contact form or on WhatsApp and we will confirm where the project stands and what happens next.',
      },
      {
        title: 'Refunds',
        body: 'What is refundable depends on how much of the agreed work has been done, and is settled against the written scope for your project. Where work has not yet started, fees paid are returned. Where it has, we account for what has been delivered and refund the balance. Approved refunds are processed promptly to the original payment method.',
      },
      {
        title: 'Work already delivered',
        body: 'Work that has been completed and handed over is not refundable, but it is still yours to keep and use. If something we delivered is not what was agreed, tell us and we will put it right rather than argue about it.',
      },
    ],
  },
];

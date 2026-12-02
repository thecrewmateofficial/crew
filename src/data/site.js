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
  email: 'info@webzspot.com',
  studioEmail: 'webzspotcorp@gmail.com',
  phone: '+91 91501 82615',
  phoneHref: 'tel:+919150182615',
  whatsapp: `https://wa.me/919150182615?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`,
  instagram: 'https://www.instagram.com/webzspot/',
  linkedin: 'https://www.linkedin.com/company/webzspot/',
  location: 'Chennai · Trichy, Tamil Nadu, India',
};

/** The production origin, used for canonical URLs and structured data. */
export const SITE_URL = 'https://crewmate.in';

/* The logo is the way home, so "Home" is not listed (the menu adds it). */
export const navLinks = [
  { to: '/technology', label: 'Technology' },
  { to: '/growth', label: 'Growth' },
  { to: '/ai-automation', label: 'AI & Automation' },
  { to: '/work', label: 'Our Work' },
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
      'At Crewmate, we provide technology, growth and automation services. By using our services, you agree to the following terms:',
    blocks: [
      {
        title: 'Payment',
        body: 'A 30% advance payment is required to begin the project. The project will take 45 days to complete, which includes a unique UI/UX design, dedicated server setup, and a secure database.',
      },
      {
        title: 'Maintenance',
        body: 'Free maintenance is provided for a specified period after project delivery, as agreed upon during final delivery.',
      },
      {
        title: 'Client responsibilities',
        body: 'You must provide accurate project details and respond promptly. Delays may affect the project timeline.',
      },
      {
        title: 'Ownership',
        body: 'After full payment, all website content and code belong to you. We reserve the right to feature completed projects in our portfolio unless otherwise agreed.',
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
        body: 'Your information is protected on a dedicated server and secure database to prevent unauthorized access.',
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
      'At Crewmate, we are committed to providing quality services. However, we understand that cancellations may occur under certain circumstances.',
    blocks: [
      {
        title: 'Cancellation',
        body: 'Clients may request a cancellation before the project begins. To submit a cancellation request, please send an email to info@webzspot.com or contact us through our Crewmate contact form.',
      },
      {
        title: 'Refunds',
        body: 'Refund requests will be processed within 3 to 5 business days after the cancellation request is received. If the project has not yet begun, a full refund will be issued. Please note that no refunds will be issued for projects that have been fully completed and delivered.',
      },
    ],
  },
];

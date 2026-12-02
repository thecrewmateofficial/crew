/**
 * Enquiry form rules, shared by the browser form and the server function so
 * both validate against exactly the same lists and limits.
 *
 * Pure JavaScript only: no DOM, no Node APIs.
 */

/* Order is the order shown in the form. The complete ecosystem is listed
   first on purpose: it is the offer the site leads with. The three after it
   are the three pillars on the home and services pages. */
export const REQUIREMENTS = [
  'Complete business ecosystem',
  'Technology: custom software, websites or platforms',
  'Growth: marketing, SEO or lead generation',
  'Intelligence: AI agents and automation',
  'Ongoing technology and growth partnership',
  'Not sure yet, need guidance',
];

export const INDUSTRIES = [
  'Education and coaching',
  'Real estate',
  'Professional services',
  'E-commerce and retail',
  'Agency or service company',
  'Healthcare',
  'Manufacturing',
  'Other',
];

/* TODO(owner): these ranges are qualifying options on the form, not published
   prices. Adjust them to match how you actually quote. */
export const BUDGETS = {
  project: ['Under ₹50,000', '₹50,000 to ₹1.5 lakh', '₹1.5 lakh to ₹5 lakh', 'Above ₹5 lakh', 'Not sure yet'],
  monthly: ['Under ₹10,000 a month', '₹10,000 to ₹25,000 a month', '₹25,000 to ₹60,000 a month', 'Above ₹60,000 a month', 'Not sure yet'],
};

export const TIMELINES = ['As soon as possible', 'Within a month', 'In 1 to 3 months', 'Just exploring'];

export const TECH_OWNERS = ['Nobody right now', 'Freelancers', 'An agency', 'An in-house person'];

export const COUNTRY_CODES = ['+91', '+971', '+1', '+44', '+65', '+61', '+60', '+966', '+974', '+94'];

/** A partnership enquiry is budgeted per month; everything else per project. */
export const budgetKind = (requirement) =>
  requirement === 'Ongoing technology partnership' ? 'monthly' : 'project';

// eslint-disable-next-line no-control-regex
const CONTROL = /[\u0000-\u001F\u007F]+/g;
// eslint-disable-next-line no-control-regex
const CONTROL_KEEP_NEWLINES = /[\u0000-\u0008\u000B-\u001F\u007F]+/g;

export const clean = (value, max = 200) =>
  String(value ?? '').replace(CONTROL, ' ').replace(/\s+/g, ' ').trim().slice(0, max);

/** Keeps line breaks, for the free-text explanation. */
export const cleanText = (value, max = 2000) =>
  String(value ?? '').replace(CONTROL_KEEP_NEWLINES, ' ').replace(/[ \t]+/g, ' ').trim().slice(0, max);

export const digits = (value) => String(value ?? '').replace(/\D+/g, '');

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Accepts "example.com" and returns "https://example.com", or '' if not a URL. */
export function normaliseUrl(value) {
  const v = clean(value, 300);
  if (!v) return '';
  const candidate = /^https?:\/\//i.test(v) ? v : `https://${v}`;
  try {
    const u = new URL(candidate);
    return u.hostname.includes('.') ? u.toString() : '';
  } catch {
    return '';
  }
}

/** The fields that make a lead (the email gets the visitor's confirmation). Returns { values, errors }. */
export function validateQuick(input = {}) {
  const values = {
    requirement: clean(input.requirement, 60),
    name: clean(input.name, 100),
    company: clean(input.company, 100),
    countryCode: clean(input.countryCode, 5) || '+91',
    phone: digits(input.phone).slice(0, 15),
    email: clean(input.email, 254).toLowerCase(),
  };
  const errors = {};
  if (!REQUIREMENTS.includes(values.requirement)) errors.requirement = 'Choose what you need help with.';
  if (!EMAIL.test(values.email)) errors.email = 'Enter your email so we can send your confirmation.';
  if (values.name.length < 2) errors.name = 'Enter your name.';
  if (values.company.length < 2) errors.company = 'Enter your business name.';
  if (!COUNTRY_CODES.includes(values.countryCode)) errors.countryCode = 'Choose a country code.';
  const min = values.countryCode === '+91' ? 10 : 6;
  const max = values.countryCode === '+91' ? 10 : 12;
  if (values.phone.length < min || values.phone.length > max) {
    errors.phone = values.countryCode === '+91' ? 'Enter a 10-digit mobile number.' : 'Enter a valid phone number.';
  }
  return { values, errors };
}

/** Step 2: optional detail that makes the lead easier to qualify. */
export function validateDetails(input = {}) {
  const values = {
    email: clean(input.email, 254).toLowerCase(),
    website: clean(input.website, 300),
    industry: clean(input.industry, 60),
    budget: clean(input.budget, 60),
    timeline: clean(input.timeline, 60),
    techOwner: clean(input.techOwner, 60),
    details: cleanText(input.details, 2000),
  };
  const errors = {};
  if (values.email && !EMAIL.test(values.email)) errors.email = 'Check the email address.';
  if (values.website) {
    const url = normaliseUrl(values.website);
    if (!url) errors.website = 'Check the website address.';
    else values.website = url;
  }
  if (values.industry && !INDUSTRIES.includes(values.industry)) errors.industry = 'Choose an industry from the list.';
  const budgets = [...BUDGETS.project, ...BUDGETS.monthly];
  if (values.budget && !budgets.includes(values.budget)) errors.budget = 'Choose a budget from the list.';
  if (values.timeline && !TIMELINES.includes(values.timeline)) errors.timeline = 'Choose a timeline from the list.';
  if (values.techOwner && !TECH_OWNERS.includes(values.techOwner)) errors.techOwner = 'Choose an option from the list.';
  return { values, errors };
}

/**
 * Column headers of the "Leads" sheet, in order. The Apps Script writes each
 * value under the header of the same name, so the team can reorder columns in
 * the sheet without breaking anything.
 */
export const SHEET_HEADERS = [
  'Lead ID', 'Date and time', 'Full name', 'Email', 'Phone', 'Company', 'Website URL', 'Industry',
  'Requirement category', 'Requirement details', 'Budget', 'Timeline', 'Landing page', 'Referrer',
  'UTM source', 'UTM medium', 'UTM campaign', 'UTM content', 'UTM term',
  'Status', 'Assigned to', 'Last contacted', 'Next follow-up', 'Notes',
  'Engagement', 'Submission key',
];

export const LEAD_STATUSES = [
  'New', 'Contacted', 'Qualified', 'Meeting Scheduled', 'Proposal Sent', 'Negotiation', 'Won', 'Lost', 'Follow-up',
];

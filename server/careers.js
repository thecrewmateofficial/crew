/**
 * Job application rules, shared by the careers form in the browser and the
 * Cloudflare function that receives it, so both check exactly the same thing.
 *
 * Pure JavaScript only: no DOM, no Node APIs.
 */
import { clean, cleanText, digits } from '../src/lib/lead.js';

export const EXPERIENCE = ['Fresher', '0 to 1 year', '1 to 2 years', '3 to 5 years', '5 to 10 years', 'More than 10 years'];
export const NOTICE = ['Can join immediately', '15 days', '30 days', '60 days', '90 days'];

/** Always accepted, for a CV sent without a specific opening. */
export const OPEN_APPLICATION = 'Open application';

export const RESUME_TYPES = {
  'application/pdf': 'pdf',
  'application/msword': 'doc',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document': 'docx',
};
export const RESUME_MAX_BYTES = 5 * 1024 * 1024;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Returns { values, errors }. `roles` is the list of titles that can be applied for. */
export function validateApplication(input = {}, roles = []) {
  const values = {
    role: clean(input.role, 80),
    name: clean(input.name, 100),
    email: clean(input.email, 254).toLowerCase(),
    phone: digits(input.phone).slice(0, 15),
    city: clean(input.city, 80),
    degree: clean(input.degree, 120),
    yearPassed: clean(input.yearPassed, 4),
    experience: clean(input.experience, 40),
    notice: clean(input.notice, 40),
    currentSalary: clean(input.currentSalary, 40),
    expectedSalary: clean(input.expectedSalary, 40),
    portfolio: clean(input.portfolio, 300),
    note: cleanText(input.note, 1200),
  };
  const errors = {};
  if (roles.length && ![...roles, OPEN_APPLICATION].includes(values.role)) errors.role = 'Choose the role you are applying for.';
  if (values.name.length < 2) errors.name = 'Enter your full name.';
  if (!EMAIL.test(values.email)) errors.email = 'Enter a valid email address.';
  if (values.phone.length < 10 || values.phone.length > 13) errors.phone = 'Enter a valid mobile number.';
  if (values.city.length < 2) errors.city = 'Enter the city you live in.';
  if (values.degree.length < 2) errors.degree = 'Enter your highest qualification.';
  if (!/^(19|20)\d{2}$/.test(values.yearPassed)) errors.yearPassed = 'Enter the year you graduated.';
  if (!EXPERIENCE.includes(values.experience)) errors.experience = 'Choose your experience.';
  if (values.experience !== 'Fresher' && values.notice && !NOTICE.includes(values.notice)) errors.notice = 'Choose your notice period.';
  if (!values.expectedSalary) errors.expectedSalary = 'Tell us what you expect to earn.';
  return { values, errors };
}

/** Checks the uploaded CV. `file` is a File or Blob with name, type and size. */
export function checkResume(file) {
  if (!file || typeof file === 'string' || !file.size) return 'Attach your CV.';
  if (!RESUME_TYPES[file.type]) return 'Upload your CV as a PDF or Word file.';
  if (file.size > RESUME_MAX_BYTES) return 'Your CV must be under 5 MB.';
  return '';
}

import { FaWhatsapp } from 'react-icons/fa6';
import { LuPhone, LuMail, LuMapPin } from 'react-icons/lu';
import LeadForm from '../lead/LeadForm';
import { Display, Label } from '../x/Blocks';
import { contact } from '../../data/site';
import PageMeta from '../seo/PageMeta';
import { useEditorial } from '../../lib/editorial';

const NEXT = [
  'WhatsApp opens with your message already written. Press send.',
  'Our crew replies there to understand how your business works.',
  'You get a written scope, timeline and cost before any work starts.',
];

/**
 * Contact page. The form is the same one the "Start a project" sheet uses
 * (see ../lead/LeadForm, unchanged), so every enquiry follows one path: a
 * WhatsApp chat for the conversation and a row in the lead register.
 */
const Contact = () => {
  useEditorial();
  return (
  <div className="e">
    <PageMeta
      path="/contact"
      title="Contact Crewmate | Start a Software or Marketing Project"
      description="Tell us about your business. A few details, and our crew replies with a straight answer and a written scope. India, the Gulf and worldwide."
      socialTitle="Talk to Our Crew | Crewmate"
    />
    <section className="epage epage--contact" data-chapter="Start a project" aria-labelledby="econtact-title">
      <div className="ewrap ecenter epage__in">
        <Display as="h1" id="econtact-title" boot className="edisplay--page" lines={['Talk to', { t: 'our crew.', i: true }]} />
        <p className="elede epage__lede" data-split>Tell us about your business and what you want it to do next. A few details are enough to begin.</p>
      </div>
    </section>

    <section className="esec econtact" data-chapter="Reach us">
      <div className="ewrap econtact__grid">
        <div className="econtact__form" data-rise>
          <p className="econtact__h">The brief</p>
          <LeadForm source="Contact page" />
        </div>

        <aside className="econtact__side">
          <Label n="01">Reach us directly</Label>
          <a className="echan" href={contact.whatsapp} target="_blank" rel="noopener noreferrer" data-cursor="hover" data-rise>
            <span className="echan__icon"><FaWhatsapp /></span>
            <span><b>WhatsApp</b><small>{contact.phone}</small></span>
          </a>
          <a className="echan" href={contact.phoneHref} data-cursor="hover" data-rise>
            <span className="echan__icon"><LuPhone /></span>
            <span><b>Call</b><small>{contact.phone}</small></span>
          </a>
          {contact.email && (
            <a className="echan" href={`mailto:${contact.email}`} data-cursor="hover" data-rise>
              <span className="echan__icon"><LuMail /></span>
              <span><b>Email</b><small>{contact.email}</small></span>
            </a>
          )}
          <p className="echan echan--plain" data-rise>
            <span className="echan__icon"><LuMapPin /></span>
            <span><b>Studio</b><small>{contact.location}. Working with businesses worldwide.</small></span>
          </p>

          <Label n="02">What happens next</Label>
          <ol className="enext">
            {NEXT.map((t, i) => <li key={t} data-rise><span>( {String(i + 1).padStart(2, '0')} )</span>{t}</li>)}
          </ol>
        </aside>
      </div>
    </section>
  </div>
  );
};

export default Contact;

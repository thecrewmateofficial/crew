import { useEffect, useRef, useState } from 'react';
import { ecosystem } from '../../data/brand';
import { Label } from './Blocks';
import {
  PiBrowserDuotone, PiMagnetDuotone, PiAddressBookDuotone, PiHandshakeDuotone,
  PiCurrencyInrDuotone, PiReceiptDuotone, PiChatsCircleDuotone, PiChartLineUpDuotone, PiLightningFill,
  PiArrowLeftBold, PiArrowRightBold,
} from 'react-icons/pi';
import {
  SiGoogle, SiShopify, SiWordpress, SiMeta, SiGoogleads, SiInstagram, SiZoho, SiHubspot, SiSalesforce,
  SiWhatsapp, SiGmail, SiGooglecalendar, SiRazorpay, SiPhonepe, SiGooglepay, SiQuickbooks, SiGooglesheets,
  SiGoogleanalytics, SiLooker,
} from 'react-icons/si';
import { Window, SiteMock, LeadsMock, ContactMock, PipelineMock, InvoiceMock, LedgerMock, ChatMock, DashMock } from './Mocks';

/*
 * Chapter 05: the business ecosystem.
 *
 * Eight systems of a business on one rail, from the website to analytics.
 * Each one opens the screen it actually is: the site with its enquiry form,
 * the leads inbox, the customer record, the pipeline, the invoice, the
 * reconciliation, the WhatsApp chat and the dashboard. The rail moves on by
 * itself while the section is in view, until someone picks a system.
 */

const SHORT = ['Website', 'Leads', 'CRM', 'Sales', 'Payments', 'Finance', 'Messaging', 'Analytics'];

const ICONS = {
  website: PiBrowserDuotone,
  leads: PiMagnetDuotone,
  crm: PiAddressBookDuotone,
  sales: PiHandshakeDuotone,
  payments: PiCurrencyInrDuotone,
  finance: PiReceiptDuotone,
  comms: PiChatsCircleDuotone,
  analytics: PiChartLineUpDuotone,
};

const SCREEN = {
  website: ['yourbusiness.com', SiteMock],
  leads: ['app.yourbusiness.com/enquiries', LeadsMock],
  crm: ['app.yourbusiness.com/contacts/kavya', ContactMock],
  sales: ['app.yourbusiness.com/pipeline', PipelineMock],
  payments: ['pay.yourbusiness.com/invoice/1042', InvoiceMock],
  finance: ['app.yourbusiness.com/accounts', LedgerMock],
  comms: ['WhatsApp Business', ChatMock],
  analytics: ['app.yourbusiness.com/overview', DashMock],
};

/* The real tools each system usually lives in. */
const TOOLS = {
  website: [[SiGoogle, '#4285F4'], [SiShopify, '#7AB55C'], [SiWordpress, '#21759B']],
  leads: [[SiMeta, '#0081FB'], [SiGoogleads, '#FBBC04'], [SiInstagram, '#E1306C']],
  crm: [[SiZoho, '#E42527'], [SiHubspot, '#FF7A59'], [SiSalesforce, '#00A1E0']],
  sales: [[SiWhatsapp, '#25D366'], [SiGmail, '#EA4335'], [SiGooglecalendar, '#4285F4']],
  payments: [[SiRazorpay, '#3395FF'], [SiPhonepe, '#5F259F'], [SiGooglepay, '#4285F4']],
  finance: [[SiQuickbooks, '#2CA01C'], [SiZoho, '#E42527'], [SiGooglesheets, '#34A853']],
  comms: [[SiWhatsapp, '#25D366'], [SiGmail, '#EA4335'], [SiInstagram, '#E1306C']],
  analytics: [[SiGoogleanalytics, '#E37400'], [SiLooker, '#4285F4'], [SiMeta, '#0081FB']],
};

/*
 * What happens in each system: the event that starts it, and the
 * notification that tells the team it is done. Sample data throughout.
 */
const EVENT = {
  website: { when: [SiGoogle, '#4285F4', 'A visitor from Google asks for a quote'], then: [SiGmail, '#EA4335', 'Gmail', 'New enquiry from your website', 'Kavya R. · tagged Google search'] },
  leads: { when: [SiInstagram, '#E1306C', 'A new lead comes in from an Instagram ad'], then: [SiZoho, '#E42527', 'Zoho CRM', 'Lead created automatically', 'Kavya R. · Course enquiry · Instagram'] },
  crm: { when: [SiWhatsapp, '#25D366', 'The customer calls back a week later'], then: [SiHubspot, '#FF7A59', 'CRM', 'Full history opened for the call', '3 visits · 1 quote · 2 chats'] },
  sales: { when: [SiZoho, '#E42527', 'The lead is qualified'], then: [SiGooglecalendar, '#4285F4', 'Calendar', 'Demo booked with Kavya R.', 'Thu 11:30 · assigned to Arun'] },
  payments: { when: [SiGooglepay, '#4285F4', 'The invoice is paid by UPI'], then: [SiRazorpay, '#3395FF', 'Razorpay', 'Payment received ₹4,484', 'Invoice #1042 · receipt sent'] },
  finance: { when: [SiRazorpay, '#3395FF', 'The payment is settled'], then: [SiQuickbooks, '#2CA01C', 'Accounts', 'Matched to order #1042', 'GST invoice filed under March'] },
  comms: { when: [SiWhatsapp, '#25D366', 'A customer messages at 11 pm'], then: [SiWhatsapp, '#25D366', 'WhatsApp Business', 'Reply sent in your voice', '“Yes, Saturday has 4 seats left.”'] },
  analytics: { when: [SiRazorpay, '#3395FF', 'A sale closes'], then: [SiGoogleanalytics, '#E37400', 'Analytics', 'Sale credited to its campaign', '₹24,000 · Instagram · March batch'] },
};

/** A phone-style notification with the real app's icon. */
function Toast({ t }) {
  const [I, c, app, title, text] = t;
  return (
    <span className="xeco__toast">
      <span className="xeco__app" style={{ '--c': c }}><I /></span>
      <span className="xeco__tt">
        <span className="xeco__tapp"><b>{app}</b><em>now</em></span>
        <b>{title}</b>
        <small>{text}</small>
      </span>
    </span>
  );
}

const STEP_MS = 5200;

export default function Ecosystem() {
  const { nodes, label, title, body, flow, flowNote, agentNote } = ecosystem;
  const N = nodes.length;
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const [inView, setInView] = useState(false);
  const [paused, setPaused] = useState(false);
  const stageRef = useRef(null);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setAuto(false); return undefined; }
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!auto || !inView || paused) return undefined;
    const t = setTimeout(() => setActive((a) => (a + 1) % N), STEP_MS);
    return () => clearTimeout(t);
  }, [auto, inView, paused, active, N]);

  const pick = (i) => { setAuto(false); setActive((i + N) % N); };
  const cur = nodes[active];
  const [url, Screen] = SCREEN[cur.key];
  const prev = nodes[(active - 1 + N) % N];
  const [prevUrl, Prev] = SCREEN[prev.key];
  const ev = EVENT[cur.key];
  const [WI, wc, wt] = ev.when;
  const [TI, tc, , tt] = ev.then;
  const Icon = ICONS[cur.key];
  const running = auto && inView && !paused;

  return (
    <section className="esec cm-eco xeco" id="ecosystem" data-chapter="The ecosystem" aria-labelledby="cm-eco-title">
      <div className="ewrap ewrap--narrow ecenter">
        <Label n="05" className="elabel--light">{label}</Label>
        <h2 className="etitle etitle--xl" id="cm-eco-title" data-split>{title}</h2>
        <p className="elede" data-split data-delay="0.1">{body}</p>
        <p className="xflow" data-rise>
          {flow.map((w, i) => <span key={w}>{i > 0 && <i aria-hidden="true" />}{w}.</span>)}
        </p>
        <p className="xflow__note" data-rise>{flowNote}</p>
      </div>

      <div
        className="ewrap xeco__wrap"
        ref={stageRef}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <ol className="xeco__rail" style={{ '--p': active / (N - 1) }} aria-label="Systems of a business">
          {nodes.map((n, i) => {
            const I = ICONS[n.key];
            return (
              <li key={n.key}>
                <button
                  type="button"
                  className={`xeco__node${i === active ? ' is-active' : ''}${i < active ? ' is-past' : ''}`}
                  aria-pressed={i === active}
                  onClick={() => pick(i)}
                  data-cursor="hover"
                >
                  <span className="xeco__ico" aria-hidden="true"><I /></span>
                  <span className="xeco__name">{SHORT[i]}</span>
                  <span className="xeco__tools" aria-hidden="true">{TOOLS[n.key].map(([T, c], k) => <span key={k} style={{ '--c': c }}><T /></span>)}</span>
                  {i === active && running && <i className="xeco__timer" style={{ '--d': `${STEP_MS}ms` }} aria-hidden="true" />}
                </button>
              </li>
            );
          })}
        </ol>

        <div className="xeco__grid">
          <div className="xeco__screen" aria-hidden="true">
            <div className="xeco__prev" key={`p-${prev.key}`}>
              <Window url={prevUrl}><Prev /></Window>
            </div>
            <div className="xeco__view" key={cur.key}>
              <Window url={url}><Screen /></Window>
            </div>
            <Toast key={`t-${cur.key}`} t={EVENT[cur.key].then} />
            <p className="xeco__sample">Sample screens</p>
          </div>

          <aside className="xeco__detail" aria-live="polite">
            <p className="xeco__crew"><span>{String(active + 1).padStart(2, '0')} / {String(N).padStart(2, '0')}</span>{cur.crew} crew</p>
            <h3 key={`h-${cur.key}`}><span className="xeco__hico" aria-hidden="true"><Icon /></span>{cur.label}</h3>
            <p className="xeco__body">{cur.body}</p>
            <ol className="xeco__ex" key={`e-${cur.key}`}>
              <li><span className="xeco__app" style={{ '--c': wc }} aria-hidden="true"><WI /></span><span><em><PiLightningFill aria-hidden="true" />When</em>{wt}</span></li>
              <li><span className="xeco__app" style={{ '--c': tc }} aria-hidden="true"><TI /></span><span><em>Then</em>{tt}</span></li>
            </ol>
            <div className="xeco__nav">
              <button type="button" onClick={() => pick(active - 1)} aria-label="Previous system" data-cursor="hover"><PiArrowLeftBold /></button>
              <button type="button" onClick={() => pick(active + 1)} aria-label="Next system" data-cursor="hover"><PiArrowRightBold /></button>
              <span>{agentNote}</span>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

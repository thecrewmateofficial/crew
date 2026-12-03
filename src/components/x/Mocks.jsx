/**
 * Product mockups, drawn in code: dashboards, a CRM pipeline, analytics, a
 * SaaS table, a chat, an invoice and more. They show the kind of systems the
 * crew builds without passing anyone else's design off as our work, and
 * every number in them is sample data for "Your business".
 *
 * Everything is sized in em, so a mock scales with the font-size of the box
 * it sits in (see .mk in mocks.css).
 */
import {
  PiSquaresFourFill, PiChartLineUpFill, PiUsersThreeFill, PiGearSixFill, PiTrayFill, PiMagnifyingGlass,
  PiArrowUpRightBold, PiPhoneFill, PiEnvelopeSimpleFill,
  PiCalendarBlankFill, PiStarFill, PiChecksBold, PiPaperPlaneRightFill, PiGitBranchBold,
} from 'react-icons/pi';
import { SiWhatsapp, SiInstagram, SiGoogle, SiMeta, SiRazorpay, SiGmail, SiGooglesheets, SiOpenai, SiVercel } from 'react-icons/si';
import { Mark } from '../layout/BrandMark';

/** A stack of phone notifications from real apps (sample data). */
export function NotifStack({ items, className = '' }) {
  return (
    <span className={`xnf ${className}`}>
      {items.map((n, k) => (
        <span key={n.app + n.title} className="xnf__item" style={{ '--k': k }}>
          <span className="xnf__app" style={{ '--c': n.c }}><n.icon /></span>
          <span className="xnf__t"><span className="xnf__top"><b>{n.app}</b><em>{n.ago}</em></span><b>{n.title}</b><small>{n.text}</small></span>
        </span>
      ))}
    </span>
  );
}

/** Browser window chrome around a mock. */
export function Window({ url = 'yourbusiness.com', children, className = '' }) {
  return (
    <div className={`mk-win ${className}`.trim()}>
      <div className="mk-win__bar"><i /><i /><i /><span>{url}</span></div>
      <div className="mk-win__body">{children}</div>
    </div>
  );
}

function Side({ active = 0 }) {
  const items = [PiSquaresFourFill, PiChartLineUpFill, PiUsersThreeFill, PiTrayFill, PiGearSixFill];
  return (
    <aside className="mk-side">
      <span className="mk-side__logo"><Mark /></span>
      {items.map((I, i) => <span key={i} className={i === active ? 'is-on' : undefined}><I /></span>)}
    </aside>
  );
}

const AREA = 'M0 62 C 14 58, 22 44, 36 46 S 60 30, 74 34 S 98 18, 112 22 S 136 10, 150 12 L150 80 L0 80 Z';
const LINE = 'M0 62 C 14 58, 22 44, 36 46 S 60 30, 74 34 S 98 18, 112 22 S 136 10, 150 12';
const LINE2 = 'M0 70 C 16 68, 26 60, 40 62 S 64 52, 78 55 S 102 44, 116 46 S 138 36, 150 38';

/** Analytics overview: KPIs, a traffic chart and the sources behind it. */
export function DashMock({ compact = false }) {
  return (
    <div className={`mk mk-dash${compact ? ' mk--compact' : ''}`}>
      <Side active={1} />
      <div className="mk-main">
        <header className="mk-head"><b>Overview</b><span className="mk-chip">Last 30 days</span><span className="mk-chip mk-chip--ghost">Sample data</span></header>
        <div className="mk-kpis">
          <div><small>Enquiries</small><b>248</b><em className="up"><PiArrowUpRightBold />18%</em></div>
          <div><small>Conversion</small><b>6.2%</b><em className="up"><PiArrowUpRightBold />1.4</em></div>
          {!compact && <div><small>Revenue</small><b>₹12.4L</b><em className="up"><PiArrowUpRightBold />22%</em></div>}
        </div>
        <div className="mk-chart">
          <svg viewBox="0 0 150 80" preserveAspectRatio="none" aria-hidden="true">
            {[20, 40, 60].map((y) => <line key={y} x1="0" x2="150" y1={y} y2={y} className="mk-grid" />)}
            <path d={AREA} className="mk-area" />
            <path d={LINE2} className="mk-line2" pathLength="1" />
            <path d={LINE} className="mk-line" pathLength="1" />
            <circle cx="112" cy="22" r="2.4" className="mk-dot" />
          </svg>
          <span className="mk-tip"><b>42</b> enquiries · Tue</span>
        </div>
        {!compact && (
          <div className="mk-src">
            {[[SiGoogle, 'Google search', 78, '#4285F4'], [SiInstagram, 'Instagram ads', 61, '#E1306C'], [SiWhatsapp, 'WhatsApp', 44, '#25D366'], [PiUsersThreeFill, 'Referrals', 26, '#8B5CF6']].map(([I, t, w, c], i) => (
              <div key={t} style={{ '--w': `${w}%`, '--c': c, '--i': i }}><span><I /></span><small>{t}</small><i /><b>{w}</b></div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/** CRM pipeline: deals moving across four stages. */
export function PipelineMock({ cols = 4 }) {
  const COLS = [
    ['New', '#3B82F6', [['Clinic website', 'Google', '₹85k'], ['Bulk order', 'WhatsApp', '₹1.2L']]],
    ['Contacted', '#F59E0B', [['Course launch', 'Instagram', '₹2.4L'], ['Store revamp', 'Referral', '₹60k']]],
    ['Proposal', '#8B5CF6', [['CRM setup', 'Website', '₹3.1L']]],
    ['Won', '#16A34A', [['Booking app', 'Referral', '₹4.8L']]],
  ].slice(0, cols);
  return (
    <div className="mk mk-pipe">
      <header className="mk-head"><b>Sales pipeline</b><span className="mk-chip">This month</span><span className="mk-search"><PiMagnifyingGlass />Search deals</span></header>
      <div className="mk-pipe__cols" style={{ '--cols': cols }}>
        {COLS.map(([name, c, cards], ci) => (
          <div key={name} className="mk-pipe__col" style={{ '--c': c }}>
            <p><i />{name}<span>{cards.length}</span></p>
            {cards.map(([t, src, v], k) => (
              <div key={t} className="mk-card" style={{ '--k': ci * 2 + k }}>
                <b>{t}</b>
                <span><em>{src}</em>{v}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/** A SaaS records table: bookings with status pills. */
export function SaasMock() {
  const ROWS = [
    ['Priya S.', 'Pottery class · Sat', 'Paid', 'ok'],
    ['Arun K.', 'Bulk order · 40 pcs', 'Invoice sent', 'wait'],
    ['Meena R.', 'Custom gift box', 'Paid', 'ok'],
    ['Rahul V.', 'Workshop · 2 seats', 'New', 'new'],
    ['Divya P.', 'Pottery class · Sun', 'Paid', 'ok'],
  ];
  return (
    <div className="mk mk-saas">
      <Side active={3} />
      <div className="mk-main">
        <header className="mk-head"><b>Bookings</b><span className="mk-search"><PiMagnifyingGlass />Search</span><span className="mk-btn">+ New</span></header>
        <div className="mk-tabs"><span className="is-on">All</span><span>Paid</span><span>Pending</span><span>Classes</span></div>
        <div className="mk-table">
          {ROWS.map(([n, w, s, k], i) => (
            <div key={n} className="mk-tr" style={{ '--i': i }}>
              <span className="mk-av">{n[0]}</span><b>{n}</b><small>{w}</small><em className={`mk-st mk-st--${k}`}>{s}</em>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/** Website enquiries arriving in one inbox, tagged by source. */
export function LeadsMock() {
  const L = [
    [SiInstagram, '#E1306C', 'Kavya', 'Wants pricing for the course', '2m'],
    [SiGoogle, '#4285F4', 'Suresh', 'Quote for a clinic website', '9m'],
    [SiWhatsapp, '#25D366', 'Nisha', 'Is the Saturday batch open?', '14m'],
    [SiMeta, '#0081FB', 'Imran', 'Bulk order for 60 units', '31m'],
  ];
  return (
    <div className="mk mk-leads">
      <header className="mk-head"><b>Enquiries</b><span className="mk-chip">4 new today</span></header>
      {L.map(([I, c, n, t, ago], i) => (
        <div className="mk-lead" key={n} style={{ '--c': c, '--i': i }}>
          <span className="mk-lead__src"><I /></span>
          <span className="mk-lead__t"><b>{n}</b><small>{t}</small></span>
          <em>{ago}</em>
        </div>
      ))}
    </div>
  );
}

/** One customer, one history. */
export function ContactMock() {
  return (
    <div className="mk mk-contact">
      <div className="mk-contact__top">
        <span className="mk-av mk-av--lg">K</span>
        <span><b>Kavya Raman</b><small>Course enquiry · Chennai</small></span>
        <span className="mk-chip mk-chip--lime">Hot lead</span>
      </div>
      <div className="mk-contact__acts"><span><PiPhoneFill />Call</span><span><SiWhatsapp />WhatsApp</span><span><PiEnvelopeSimpleFill />Email</span></div>
      <ol className="mk-time">
        <li style={{ '--i': 0 }}><i /><b>Asked for pricing</b><small>Instagram ad · Mon 10:12</small></li>
        <li style={{ '--i': 1 }}><i /><b>WhatsApp reply sent</b><small>Automation · Mon 10:12</small></li>
        <li style={{ '--i': 2 }}><i /><b>Call booked with sales</b><small>Calendar · Tue 4:00 pm</small></li>
      </ol>
    </div>
  );
}

/** A WhatsApp conversation answered in the business's voice. */
export function ChatMock() {
  return (
    <div className="mk mk-chat">
      <header><span className="mk-av">Y</span><span><b>Your business</b><small>Online</small></span><SiWhatsapp className="mk-chat__wa" /></header>
      <div className="mk-chat__body">
        <p className="in" style={{ '--i': 0 }}>Hi, is the weekend batch still open?</p>
        <p className="out" style={{ '--i': 1 }}>Yes! Two seats left for Saturday 10 am. Shall I hold one for you?<span><PiChecksBold /></span></p>
        <p className="in" style={{ '--i': 2 }}>Yes please 🙏</p>
        <p className="out" style={{ '--i': 3 }}>Done. Here is your link to confirm.<span><PiChecksBold /></span></p>
      </div>
      <footer><span>Message</span><i><PiPaperPlaneRightFill /></i></footer>
    </div>
  );
}

/** A paid invoice. */
export function InvoiceMock() {
  return (
    <div className="mk mk-inv">
      <header className="mk-head"><b>Invoice #1042</b><span className="mk-st mk-st--ok">Paid</span></header>
      <div className="mk-inv__rows">
        <p><span>Pottery workshop × 2</span><b>₹3,000</b></p>
        <p><span>Materials kit</span><b>₹800</b></p>
        <p><span>GST 18%</span><b>₹684</b></p>
      </div>
      <p className="mk-inv__total"><span>Total</span><b>₹4,484</b></p>
      <p className="mk-inv__via"><SiRazorpay />Paid by UPI · receipt emailed</p>
    </div>
  );
}

/** Payments matched to orders. */
export function LedgerMock() {
  const R = [['#1042', 'UPI', '₹4,484'], ['#1041', 'Card', '₹12,600'], ['#1040', 'UPI', '₹2,250'], ['#1039', 'Bank', '₹48,000']];
  return (
    <div className="mk mk-ledger">
      <header className="mk-head"><b>Reconciliation</b><span className="mk-chip">Today</span></header>
      {R.map(([o, via, amt], i) => (
        <div className="mk-tr" key={o} style={{ '--i': i }}>
          <span className="mk-ledger__ico"><SiRazorpay /></span><b>Order {o}</b><small>{via}</small><em>{amt}</em><span className="mk-st mk-st--ok">Settled</span>
        </div>
      ))}
      <p className="mk-ledger__foot"><SiGooglesheets />Synced to accounts</p>
    </div>
  );
}

/** A business website with its enquiry form. */
export function SiteMock() {
  return (
    <div className="mk mk-site">
      <nav><span className="mk-site__logo" /><i /><i /><i /><span className="mk-btn">Book a call</span></nav>
      <div className="mk-site__hero">
        <div>
          <span className="mk-chip mk-chip--lime">New batch · March</span>
          <h4>Learn the skill. Land the job.</h4>
          <p /><p className="short" />
          <span className="mk-btn mk-btn--dark">Get the syllabus</span>
          <span className="mk-site__rate"><PiStarFill /><PiStarFill /><PiStarFill /><PiStarFill /><PiStarFill /><small>Student reviews</small></span>
        </div>
        <form className="mk-site__form" aria-hidden="true">
          <b>Talk to a mentor</b>
          <span>Name</span><span>Phone</span><span>Course</span>
          <em>Request a call</em>
        </form>
      </div>
    </div>
  );
}

/** Code and a deploy, the engineering side. */
export function CodeMock() {
  return (
    <div className="mk mk-code">
      <header><i /><i /><i /><span><PiGitBranchBold />main</span></header>
      <pre>
        <span className="c">{'// When a lead arrives, save it and notify sales'}</span>{'\n'}
        <span className="k">export async function</span> <span className="f">onLead</span>(lead) {'{'}{'\n'}
        {'  '}<span className="k">const</span> contact = <span className="k">await</span> crm.<span className="f">upsert</span>(lead);{'\n'}
        {'  '}<span className="k">await</span> whatsapp.<span className="f">send</span>(contact, <span className="s">{"'welcome'"}</span>);{'\n'}
        {'  '}<span className="k">await</span> sales.<span className="f">assign</span>(contact);{'\n'}
        {'}'}
      </pre>
      <div className="mk-code__log">
        <p style={{ '--i': 0 }}><b>✓</b>Tests passed</p>
        <p style={{ '--i': 1 }}><b>✓</b>Compiled successfully</p>
        <p style={{ '--i': 2 }}><SiVercel />Deployed to production</p>
      </div>
    </div>
  );
}

/** A mobile booking app. */
export function AppMock() {
  return (
    <div className="mk mk-app">
      <div className="mk-app__notch" />
      <header><small>Good morning</small><b>Book a class</b></header>
      <div className="mk-app__days">{['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map((d, i) => <span key={d} className={i === 2 ? 'is-on' : undefined}><small>{d}</small><b>{12 + i}</b></span>)}</div>
      {[['Wheel throwing', '10:00 am', '2 seats'], ['Glazing basics', '1:30 pm', '5 seats'], ['Kids clay hour', '4:00 pm', 'Full']].map(([t, h, s], i) => (
        <div className="mk-app__slot" key={t} style={{ '--i': i }}><PiCalendarBlankFill /><span><b>{t}</b><small>{h}</small></span><em className={s === 'Full' ? 'is-full' : undefined}>{s}</em></div>
      ))}
      <span className="mk-btn mk-btn--dark mk-app__cta">Confirm booking</span>
    </div>
  );
}

/** An automation run, step by step. */
export function FlowMock() {
  const S = [[SiInstagram, '#E1306C', 'Lead from an ad', '0.2s'], [SiOpenai, '#111', 'AI reads and tags it', '1.4s'], [SiWhatsapp, '#25D366', 'WhatsApp reply sent', '0.6s'], [SiGmail, '#EA4335', 'Added to email series', '0.3s'], [SiGooglesheets, '#0F9D58', 'Logged for sales', '0.2s']];
  return (
    <div className="mk mk-flow">
      <header className="mk-head"><b>Lead follow-up</b><small className="mk-flow__when">Last run 2 min ago</small></header>
      {S.map(([I, c, t, d], i) => (
        <div className="mk-flow__step" key={t} style={{ '--c': c, '--i': i }}>
          <span><I /></span><b>{t}</b><small>{d}</small>
        </div>
      ))}
    </div>
  );
}

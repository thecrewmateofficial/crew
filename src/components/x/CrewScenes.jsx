import LoopVideo from '../home/LoopVideo';
import { Window, DashMock, NotifStack } from './Mocks';
import {
  SiReact, SiNextdotjs, SiNodedotjs, SiShopify, SiWordpress, SiFigma,
  SiMeta, SiGoogleads, SiInstagram, SiWhatsapp, SiGmail, SiGooglesheets, SiGoogleforms,
  SiOpenai, SiGithub, SiVercel, SiRazorpay,
} from 'react-icons/si';
import {
  PiCodeDuotone, PiMegaphoneDuotone, PiFlowArrowDuotone,
  PiHeart, PiChatCircle, PiPaperPlaneTilt, PiBookmarkSimple, PiCaretRightBold, PiCaretLeftBold,
  PiDotsThreeVerticalBold, PiChecksBold, PiStar, PiGitMergeBold, PiPhoneFill, PiVideoCameraFill,
  PiMagnifyingGlass, PiList,
} from 'react-icons/pi';

/*
 * The visuals for the "Three crews" story. Each scene is built from real
 * material (screen recordings of client sites, the Pookie Couple campaign)
 * placed in the real interfaces the crew works in: a code editor's terminal,
 * Instagram, WhatsApp, Gmail, a workflow canvas. Logos are the tools and
 * channels the crew works with; they are not client claims, and no scene
 * shows invented numbers.
 */

/* App-icon tiles, coloured the way each app colours its own icon. */
const DOCK = [
  { icon: SiFigma, bg: '#1E1E1E', fg: '#F24E1E', t: 'Figma' },
  { icon: SiReact, bg: '#20232A', fg: '#61DAFB', t: 'React' },
  { icon: SiNextdotjs, bg: '#000', fg: '#fff', t: 'Next.js' },
  { icon: SiNodedotjs, bg: '#303030', fg: '#5FA04E', t: 'Node.js' },
  { icon: SiShopify, bg: '#95BF47', fg: '#fff', t: 'Shopify' },
  { icon: SiWordpress, bg: '#21759B', fg: '#fff', t: 'WordPress' },
];

/* ---------- 01 Technology: your CTO ---------- */
function TechScene() {
  return (
    <div className="cs cs--tech" aria-hidden="true">
      <div className="cs-win cs-tech__site">
        <span className="ehf__bar"><em>analyst.vistatech.org</em></span>
        <span className="cs-win__media"><LoopVideo name="vistatech" /></span>
      </div>
      <div className="cs-phone cs-tech__phone"><LoopVideo name="sarancastle" kind="m" /></div>
      <div className="cs-term cs-tech__term">
        <p className="cs-term__head"><i /><i /><i /><span>zsh — deploy</span></p>
        <p><b>~/site</b> git push origin main</p>
        <p className="cs-term__ln"><SiVercel className="cs-term__v" /> Building…</p>
        <p className="cs-term__ln"><span className="cs-term__ok">✓</span> Compiled successfully</p>
        <p className="cs-term__ln"><span className="cs-term__ok">✓</span> Generated static pages</p>
        <p className="cs-term__ln"><span className="cs-term__dim">Production:</span> analyst.vistatech.org</p>
        <p className="cs-term__cursor"><b>~/site</b> <span /></p>
      </div>
      <div className="cs-dock">
        {DOCK.map((d) => (
          <span key={d.t} className="cs-dock__app" style={{ '--bg': d.bg, '--fg': d.fg }} title={d.t}><d.icon /></span>
        ))}
      </div>
    </div>
  );
}

/* ---------- 02 Growth: your CMO, one campaign across the channels ---------- */
/* The Valentine's campaign for Error Makes Clever, as a follower would see it. */
const INBOX = [
  { t: 'Your ₹14 workshop seat is confirmed', s: 'See you on the fourteenth. Here is your joining link…', when: '9:30 AM', unread: true },
  { t: 'Your love quiz is ready to share', s: 'Send it to your person and see how well they know you…', when: 'Feb 12' },
  { t: 'Welcome to Error Makes Clever', s: 'Thanks for taking the Pookie Love Quiz…', when: 'Feb 10' },
];
const EMC_LOGO = '/logos/errormakesclever.webp';

function GrowthScene() {
  return (
    <div className="cs cs--growth" aria-hidden="true">
      {/* Instagram: the sponsored post that starts it */}
      <div className="cs-card cs-ig">
        <p className="cs-ig__head">
          <span className="cs-ig__av"><img src={EMC_LOGO} alt="" loading="lazy" decoding="async" /></span>
          <span className="cs-ig__who"><b>Error Makes Clever</b><small>Sponsored</small></span>
          <PiDotsThreeVerticalBold className="cs-ig__more" />
        </p>
        <img className="cs-ig__img" src="/campaigns/pookie/love-message.png" alt="" loading="lazy" decoding="async" />
        <p className="cs-ig__cta"><span>Book now</span><PiCaretRightBold /></p>
        <p className="cs-ig__acts"><PiHeart /><PiChatCircle /><PiPaperPlaneTilt /><PiBookmarkSimple className="cs-ig__save" /></p>
      </div>

      {/* WhatsApp: the broadcast and the reply */}
      <div className="cs-card cs-wa">
        <p className="cs-wa__head">
          <PiCaretLeftBold />
          <span className="cs-wa__av"><img src={EMC_LOGO} alt="" loading="lazy" decoding="async" /></span>
          <span className="cs-wa__who"><b>Error Makes Clever</b><small>Business account</small></span>
          <PiVideoCameraFill /><PiPhoneFill />
        </p>
        <div className="cs-wa__chat">
          <div className="cs-wa__msg">
            <span className="cs-wa__link"><img src="/campaigns/pookie/mobile.jpg" alt="" loading="lazy" decoding="async" /><b>Pookie Love Quiz</b><small>Make a love quiz for your person</small></span>
            <p>Valentine’s workshop for ₹14, today only 💌<time>10:42</time></p>
            <span className="cs-wa__btn">Book my seat</span>
          </div>
          <p className="cs-wa__me">Booked! Sending the quiz to my partner 😄<time>10:44<PiChecksBold /></time></p>
        </div>
      </div>

      {/* Gmail: the sequence as the customer sees it */}
      <div className="cs-card cs-mail">
        <p className="cs-mail__head"><PiList /><SiGmail className="cs-mail__logo" /><b>Gmail</b><span className="cs-mail__search"><PiMagnifyingGlass />Search mail</span></p>
        <ul className="cs-mail__list">
          {INBOX.map((m, i) => (
            <li key={m.t} style={{ '--i': i }} className={m.unread ? 'is-unread' : ''}>
              <PiStar className="cs-mail__star" />
              <span className="cs-mail__from">Error Makes Clever</span>
              <span className="cs-mail__t"><b>{m.t}</b> – {m.s}</span>
              <span className="cs-mail__when">{m.when}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ---------- 03 Intelligence: your AI & automation team ---------- */
const NODES = [
  { id: 'trigger', icon: SiGoogleforms, c: '#7248B9', k: 'Trigger', t: 'New enquiry', s: 'Website or ad form', x: 0, y: 8 },
  { id: 'ai', icon: SiOpenai, c: '#111', k: 'AI step', t: 'Qualify and tag', s: 'Reads the enquiry', x: 35, y: 40 },
  { id: 'wa', icon: SiWhatsapp, c: '#25D366', k: 'Hot lead', t: 'WhatsApp the lead', s: 'And alert sales', x: 70, y: 4 },
  { id: 'mail', icon: SiGmail, c: '#EA4335', k: 'Not ready', t: 'Email nurture', s: 'Sequence starts', x: 70, y: 40 },
  { id: 'crm', icon: SiGooglesheets, c: '#0F9D58', k: 'Always', t: 'Log the lead', s: 'CRM and the sheet', x: 70, y: 76 },
];
const NODE_H = 20;
const NODE_W = 30;
const LINKS = [['trigger', 'ai'], ['ai', 'wa'], ['ai', 'mail'], ['ai', 'crm']];

/* The canvas is about 1.4 times as wide as it is tall; the SVG uses the same
   proportion so its curves and strokes are not stretched. */
const AR = 1.4;

function linkPath(a, b) {
  const x1 = (a.x + NODE_W) * AR; const y1 = a.y + NODE_H / 2;
  const x2 = b.x * AR; const y2 = b.y + NODE_H / 2;
  const mx = (x1 + x2) / 2;
  return `M${x1} ${y1} C${mx} ${y1} ${mx} ${y2} ${x2} ${y2}`;
}

/* What lands on the sales team's phone when the flow runs (sample data). */
const AI_NOTIFS = [
  { icon: SiWhatsapp, c: '#25D366', app: 'WhatsApp Business', ago: 'now', title: 'Hot lead: Kavya R.', text: 'Wants the March batch · call today' },
  { icon: SiGooglesheets, c: '#0F9D58', app: 'Sheets', ago: '1m', title: 'Leads · row added', text: 'Kavya R. · Course enquiry · Hot' },
];

function IntelScene() {
  const byId = Object.fromEntries(NODES.map((n) => [n.id, n]));
  return (
    <div className="cs cs--ai" aria-hidden="true">
      <div className="cs-canvas">
        <div className="cs-canvas__in">
          <svg className="cs-canvas__links" viewBox="0 0 140 100" preserveAspectRatio="none">
            {LINKS.map(([a, b], i) => (
              <g key={`${a}-${b}`} style={{ '--i': i }}>
                <path d={linkPath(byId[a], byId[b])} className="cs-canvas__link" pathLength="1" />
                <path d={linkPath(byId[a], byId[b])} className="cs-canvas__pulse" pathLength="1" />
              </g>
            ))}
          </svg>
          {NODES.map((n, i) => (
            <div key={n.id} className="cs-node" style={{ left: `${n.x}%`, top: `${n.y}%`, width: `${NODE_W}%`, height: `${NODE_H}%`, '--c': n.c, '--i': i }}>
              <span className="cs-node__ico"><n.icon /></span>
              <span className="cs-node__txt"><em>{n.k}</em><b>{n.t}</b><small>{n.s}</small></span>
            </div>
          ))}
        </div>
        <NotifStack items={AI_NOTIFS} className="cs-ai__phone" />
      </div>
    </div>
  );
}

/* ---------- One mission: every system around your business ---------- */
/*
 * 04 One crew: the business as one working dashboard, with each crew's
 * piece of it running around the edge. Sample data, labelled as such.
 */
const MISSION_NOTIFS = [
  { icon: SiWhatsapp, c: '#25D366', app: 'WhatsApp Business', ago: 'now', title: 'Follow-up sent', text: 'Kavya R. · March batch details' },
  { icon: SiRazorpay, c: '#3395FF', app: 'Razorpay', ago: '3m', title: 'Payment received', text: 'UPI · receipt sent' },
];

function MissionScene() {
  return (
    <div className="cs cs--mission xmis" role="img" aria-label="Your business as one dashboard: the website deployed by the CTO crew, a campaign run by the CMO crew and a lead follow-up automated by the AI team">
      <div className="xmis__main"><Window url="app.yourbusiness.com/overview"><DashMock compact /></Window></div>
      <div className="xmis__card xmis__card--cto" style={{ '--c': '#7EB6FF' }}>
        <span className="xmis__tag"><PiCodeDuotone />CTO</span>
        <p className="xmis__gh"><SiGithub /><span><b>Checkout and booking</b><small>main ← feature/booking</small></span></p>
        <p className="xmis__merged"><PiGitMergeBold />Merged</p>
        <p className="xmis__vc"><SiVercel />Deployed to production</p>
      </div>
      <div className="xmis__card xmis__card--cmo" style={{ '--c': '#FF8FB3' }}>
        <span className="xmis__tag"><PiMegaphoneDuotone />CMO</span>
        <p><b>Launch campaign</b></p>
        <span className="xmis__ch">
          <i style={{ '--b': '#E1306C' }}><SiInstagram /></i>
          <i style={{ '--b': '#0866FF' }}><SiMeta /></i>
          <i style={{ '--b': '#4285F4' }}><SiGoogleads /></i>
          <i style={{ '--b': '#25D366' }}><SiWhatsapp /></i>
        </span>
        <span className="xmis__bars" aria-hidden="true">{[40, 62, 54, 78, 70, 92].map((h, i) => <i key={i} style={{ '--h': `${h}%`, '--i': i }} />)}</span>
      </div>
      <div className="xmis__card xmis__card--ai" style={{ '--c': '#E3EA3C' }}>
        <span className="xmis__tag"><PiFlowArrowDuotone />AI team</span>
        <NotifStack items={MISSION_NOTIFS} />
      </div>
    </div>
  );
}

export default function CrewScene({ kind }) {
  if (kind === 'technology') return <TechScene />;
  if (kind === 'growth') return <GrowthScene />;
  if (kind === 'intelligence') return <IntelScene />;
  return <MissionScene />;
}

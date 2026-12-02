import LoopVideo from '../home/LoopVideo';
import {
  SiReact, SiNextdotjs, SiNodedotjs, SiShopify, SiWordpress, SiTailwindcss,
  SiMeta, SiGoogleads, SiInstagram, SiWhatsapp, SiGmail, SiGooglesheets, SiGoogleforms,
} from 'react-icons/si';
import {
  PiRobotDuotone, PiAddressBookDuotone, PiCheckCircleFill, PiCheckBold,
  PiBrowserDuotone, PiMegaphoneDuotone, PiChartLineUpDuotone, PiCurrencyInrDuotone, PiFlowArrowDuotone,
  PiMagnifyingGlassDuotone, PiCodeDuotone, PiLightningFill, PiStorefrontDuotone, PiSparkleFill,
  PiEnvelopeSimpleDuotone, PiClockDuotone, PiBellRingingDuotone,
} from 'react-icons/pi';

/*
 * The visuals for the "Three crews" story. Each scene is built from real
 * material (screen recordings of client sites, the Pookie Couple campaign)
 * plus interface pieces that show what the crew sets up. Logos are the tools
 * and channels the crew works with; they are not client claims, and no scene
 * shows invented numbers.
 */

/** A small floating logo chip. */
function Chip({ icon: Icon, label, color, style }) {
  return (
    <span className="cs-chip" style={{ ...style, '--c': color }}>
      <Icon aria-hidden="true" />
      <em>{label}</em>
    </span>
  );
}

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
        <p className="cs-term__head"><span>deploy</span></p>
        <p><b>$</b> git push origin main</p>
        <p className="cs-term__ok"><PiCheckCircleFill /> Tests passed</p>
        <p className="cs-term__ok"><PiCheckCircleFill /> Build ready</p>
        <p className="cs-term__ok"><PiCheckCircleFill /> Live on production</p>
        <p className="cs-term__cursor"><b>$</b> <span /></p>
      </div>
      <Chip icon={SiReact} label="React" color="#61DAFB" style={{ left: '62%', top: '-5%' }} />
      <Chip icon={SiNextdotjs} label="Next.js" color="#FFFFFF" style={{ left: '84%', top: '10%' }} />
      <Chip icon={SiNodedotjs} label="Node.js" color="#5FA04E" style={{ left: '-4%', top: '6%' }} />
      <Chip icon={SiShopify} label="Shopify" color="#95BF47" style={{ left: '43%', top: '90%' }} />
      <Chip icon={SiWordpress} label="WordPress" color="#21759B" style={{ left: '82%', top: '94%' }} />
      <Chip icon={SiTailwindcss} label="Tailwind" color="#38BDF8" style={{ left: '-6%', top: '46%' }} />
    </div>
  );
}

/* ---------- 02 Growth: your CMO, the funnel it sets up ---------- */
const FUNNEL = [
  { icons: [SiMeta, SiGoogleads], c: '#4F8BFF', t: 'Ads', s: 'Reels, Meta and Google search' },
  { icons: [PiBrowserDuotone], c: '#8B7CFF', t: 'Landing page', s: 'One offer, one form' },
  { icons: [SiWhatsapp], c: '#25D366', t: 'WhatsApp campaign', s: 'Broadcast and follow-ups' },
  { icons: [SiGmail], c: '#EA4335', t: 'Email campaign', s: 'Nurture sequence' },
  { icons: [PiCurrencyInrDuotone], c: '#E3EA3C', t: 'Sale', s: 'Booked, paid, tracked' },
];

const SEQUENCE = [
  { day: 'Day 0', t: 'Welcome and the offer', state: 'Sent' },
  { day: 'Day 2', t: 'A gentle reminder', state: 'Scheduled' },
  { day: 'Day 5', t: 'Last call', state: 'Scheduled' },
];

function GrowthScene() {
  return (
    <div className="cs cs--growth" aria-hidden="true">
      <div className="cs-card cs-funnel">
        <p className="cs-card__head"><PiMegaphoneDuotone /><b>Funnel setup</b><em>Live</em></p>
        <ol className="cs-funnel__list">
          {FUNNEL.map((f, i) => (
            <li key={f.t} style={{ '--i': i, '--c': f.c, '--w': `${100 - i * 9}%` }}>
              <span className="cs-funnel__bar">
                <span className="cs-funnel__ico">{f.icons.map((I, k) => <I key={k} />)}</span>
                <span className="cs-funnel__txt"><b>{f.t}</b><small>{f.s}</small></span>
              </span>
            </li>
          ))}
        </ol>
      </div>

      <div className="cs-card cs-wa">
        <p className="cs-card__head"><SiWhatsapp style={{ color: '#25D366' }} /><b>WhatsApp campaign</b><em>Sending</em></p>
        <div className="cs-wa__msg">
          <img src="/campaigns/pookie/love-message.png" alt="" loading="lazy" decoding="async" />
          <p>Valentine’s workshop is open. Book your seat for two 💌</p>
          <span className="cs-wa__btn">Book now</span>
          <span className="cs-wa__ticks"><PiCheckBold /><PiCheckBold /></span>
        </div>
      </div>

      <div className="cs-card cs-mail">
        <p className="cs-card__head"><SiGmail style={{ color: '#EA4335' }} /><b>Email sequence</b><em>Active</em></p>
        <ul className="cs-mail__list">
          {SEQUENCE.map((m, i) => (
            <li key={m.day} style={{ '--i': i }} className={m.state === 'Sent' ? 'is-sent' : ''}>
              <span className="cs-mail__day">{m.day}</span>
              <span className="cs-mail__t">{m.t}</span>
              <span className="cs-mail__state">{m.state === 'Sent' ? <PiCheckCircleFill /> : <PiClockDuotone />}{m.state}</span>
            </li>
          ))}
        </ul>
      </div>

      <Chip icon={SiInstagram} label="Instagram" color="#E1306C" style={{ left: '30%', top: '-6%' }} />
      <Chip icon={SiGoogleads} label="Google Ads" color="#FBBC04" style={{ left: '-5%', top: '92%' }} />
    </div>
  );
}

/* ---------- 03 Intelligence: your AI & automation team ---------- */
const NODES = [
  { id: 'trigger', icon: SiGoogleforms, c: '#7248B9', k: 'Trigger', t: 'New enquiry', s: 'Website or ad form', x: 0, y: 8 },
  { id: 'ai', icon: PiSparkleFill, c: '#B8C21C', k: 'AI step', t: 'Qualify and tag', s: 'Reads the enquiry', x: 35, y: 40 },
  { id: 'wa', icon: SiWhatsapp, c: '#25D366', k: 'Hot lead', t: 'WhatsApp the lead', s: 'And alert sales', x: 70, y: 4 },
  { id: 'mail', icon: PiEnvelopeSimpleDuotone, c: '#EA4335', k: 'Not ready', t: 'Email nurture', s: 'Sequence starts', x: 70, y: 40 },
  { id: 'crm', icon: PiAddressBookDuotone, c: '#3B82F6', k: 'Always', t: 'Update CRM', s: 'And the sheet', x: 70, y: 76 },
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

const RUN = [
  { icon: PiLightningFill, t: 'Enquiry received' },
  { icon: PiSparkleFill, t: 'Tagged: hot lead' },
  { icon: PiBellRingingDuotone, t: 'Sales alerted on WhatsApp' },
  { icon: SiGooglesheets, t: 'CRM and sheet updated' },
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
              <span className="cs-node__ok"><PiCheckBold /></span>
            </div>
          ))}
        </div>
        <div className="cs-run">
          <p className="cs-run__head"><PiFlowArrowDuotone /><b>Last run</b><em>Done</em></p>
          {RUN.map((r, i) => (
            <p className="cs-run__ln" key={r.t} style={{ '--i': i }}><r.icon />{r.t}</p>
          ))}
        </div>
      </div>
      <Chip icon={SiGooglesheets} label="Sheets" color="#34A853" style={{ left: '86%', top: '-7%' }} />
      <Chip icon={PiRobotDuotone} label="AI agents" color="#E3EA3C" style={{ left: '38%', top: '-7%' }} />
    </div>
  );
}

/* ---------- One mission: every system around your business ---------- */
const SYSTEMS = [
  { icon: PiBrowserDuotone, label: 'Website' },
  { icon: PiAddressBookDuotone, label: 'CRM' },
  { icon: PiMegaphoneDuotone, label: 'Marketing' },
  { icon: PiMagnifyingGlassDuotone, label: 'SEO' },
  { icon: PiRobotDuotone, label: 'AI agents' },
  { icon: PiFlowArrowDuotone, label: 'Automation' },
  { icon: PiCurrencyInrDuotone, label: 'Payments' },
  { icon: PiChartLineUpDuotone, label: 'Analytics' },
];
const CREWS3 = [
  { icon: PiCodeDuotone, label: 'CTO', c: '#7EB6FF', a: -90 },
  { icon: PiMegaphoneDuotone, label: 'CMO', c: '#FF8FB3', a: 30 },
  { icon: PiFlowArrowDuotone, label: 'AI team', c: '#E3EA3C', a: 150 },
];

function MissionScene() {
  const pt = (a, r) => [50 + r * Math.cos((a * Math.PI) / 180), 50 + r * Math.sin((a * Math.PI) / 180)];
  return (
    <div className="cs cs--mission" role="img" aria-label="Your business at the centre, with the CTO, CMO and AI crews around it, connected to website, CRM, marketing, SEO, AI agents, automation, payments and analytics">
      <svg className="cs-mission__lines" viewBox="0 0 100 100" aria-hidden="true">
        <circle cx="50" cy="50" r="44" className="cs-mission__orbit" />
        <circle cx="50" cy="50" r="22" className="cs-mission__orbit" />
        {SYSTEMS.map((s, i) => {
          const [x, y] = pt(-90 + i * 45, 44);
          return <line key={s.label} x1="50" y1="50" x2={x} y2={y} pathLength="1" style={{ '--i': i }} />;
        })}
      </svg>
      <span className="cs-mission__core" aria-hidden="true"><PiStorefrontDuotone /><b>Your business</b></span>
      {CREWS3.map((c, i) => {
        const [x, y] = pt(c.a, 22);
        return (
          <span key={c.label} className="cs-mission__crew" style={{ left: `${x}%`, top: `${y}%`, '--c': c.c, '--i': i }} aria-hidden="true">
            <c.icon /><b>{c.label}</b>
          </span>
        );
      })}
      {SYSTEMS.map((s, i) => {
        const [x, y] = pt(-90 + i * 45, 44);
        return (
          <span key={s.label} className="cs-mission__sys" style={{ left: `${x}%`, top: `${y}%`, '--i': i }} aria-hidden="true">
            <span><s.icon /></span><em>{s.label}</em>
          </span>
        );
      })}
    </div>
  );
}

export default function CrewScene({ kind }) {
  if (kind === 'technology') return <TechScene />;
  if (kind === 'growth') return <GrowthScene />;
  if (kind === 'intelligence') return <IntelScene />;
  return <MissionScene />;
}

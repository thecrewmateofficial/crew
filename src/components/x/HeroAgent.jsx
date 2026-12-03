import { PiWhatsappLogoBold, PiInstagramLogoBold, PiEnvelopeSimpleBold, PiLightningBold, PiAddressBookBold, PiChecksBold, PiArrowLeftBold, PiChatCircleDotsBold, PiBrainBold, PiPaperPlaneTiltBold, PiSparkleFill } from 'react-icons/pi';
import useTick from './useTick';

/*
 * The AI Agent app for the hero carousel, light and airy so it reads apart
 * from the dark sales dashboard: one agent answering WhatsApp, Instagram and
 * email, with the automation it runs on every message beside the chat.
 */
const CH = {
  WhatsApp: { c: '#1FA855', I: PiWhatsappLogoBold },
  Instagram: { c: '#E1306C', I: PiInstagramLogoBold },
  Email: { c: '#3B6BF5', I: PiEnvelopeSimpleBold },
};
const CONVOS = [
  ['Priya S', 'WhatsApp', 'Is the weekend batch still open?', 'Yes, 6 seats left for Saturday. Shall I book one for you?'],
  ['Meera R', 'Email', 'Invoice for November', 'Hi Meera, your November invoice is attached. Anything else I can help with?'],
  ['@karthik.designs', 'Instagram', 'Price for a logo and website?', 'Our starter pack covers both. Sending the details here now.'],
  ['Arjun K', 'WhatsApp', 'Can I move my demo call?', 'Sure. Thursday 4 PM or Friday 11 AM?'],
  ['Rahul M', 'Email', 'Quote for 20 seats', 'Hi Rahul, the quote for 20 seats is attached, with the team discount applied.'],
  ['@divya.bakes', 'Instagram', 'Do you deliver to Velachery?', 'We do. Same-day delivery for orders before 6 PM.'],
];
const TICK_MS = 2600;
const convo = (n) => CONVOS[((n % CONVOS.length) + CONVOS.length) % CONVOS.length];
const FLOW = [
  ['New message', 'WhatsApp · Instagram · Email', PiChatCircleDotsBold],
  ['Understands', 'Intent and details', PiBrainBold],
  ['Replies', 'In your brand voice', PiPaperPlaneTiltBold],
  ['Updates CRM', 'Lead saved and tagged', PiAddressBookBold],
  ['Follows up', 'Email sent next day', PiEnvelopeSimpleBold],
];

export default function HeroAgent({ on }) {
  const tick = useTick(on, TICK_MS);
  const [name, ch, q, a] = convo(tick);
  const { c: col, I: ChI } = CH[ch];
  const handled = { WhatsApp: 612, Instagram: 344, Email: 328 };
  for (let n = 0; n <= tick; n += 1) handled[convo(n)[1]] += n ? 1 : 0;

  return (
    <span className={`xai${on ? ' is-on' : ''}`} style={{ '--ch': col }}>
      <span className="xai__side">
        <span className="xai__orb"><i /><PiSparkleFill /></span>
        <b className="xai__name">AI Agent</b>
        <span className="xai__status"><i />Active on 3 channels</span>
        <span className="xai__switch"><small>Auto-reply</small><span className="xai__toggle" /></span>
        <span className="xai__know">
          <small>Trained on</small>
          <span>{['Price list', 'FAQs', 'Calendar', 'Policies'].map((t) => <i key={t}>{t}</i>)}</span>
        </span>
        <span className="xai__chans">
          {Object.entries(CH).map(([k, { c, I }]) => (
            <span className={`xai__chan${k === ch ? ' is-on' : ''}`} key={k} style={{ '--c': c }}>
              <i><I /></i><small>{k}</small><b key={`${k}-${handled[k]}`}>{handled[k]}</b>
            </span>
          ))}
        </span>
      </span>

      <span className="xai__main">
        <span className="xai__tabs">
          {Object.entries(CH).map(([k, { c, I }]) => (
            <span className={`xai__tab${k === ch ? ' is-on' : ''}`} key={k} style={{ '--c': c }}><I />{k}</span>
          ))}
          <span className="xai__live"><i />Live</span>
        </span>

        {ch === 'Email' ? (
          <span className="xai__mail" key={`m-${tick}`}>
            <span className="xai__letter">
              <span className="xai__from"><i>{name[0]}</i><span><b>{name}</b><small>to support</small></span></span>
              <b className="xai__subj">{q}</b>
              <span className="xai__lines"><i /><i /><i /></span>
            </span>
            <span className="xai__letter xai__letter--reply">
              <span className="xai__from"><i className="is-ai"><PiSparkleFill /></i><span><b>AI Agent</b><small>Re: {q}</small></span></span>
              <span className="xai__body">{a}</span>
              <span className="xai__att"><PiEnvelopeSimpleBold />invoice.pdf</span>
            </span>
          </span>
        ) : (
          <span className="xai__chat" key={`c-${tick}`}>
            <span className="xai__who"><i style={{ background: col }}><ChI /></i><b>{name}</b><small>{ch}</small></span>
            <span className="xai__b xai__b--in">{q}</span>
            <span className="xai__typing"><i /><i /><i /></span>
            <span className="xai__b xai__b--out">{a}<em><PiChecksBold /> 6s</em></span>
          </span>
        )}

        <span className="xai__kpis">
          <span><b key={`r-${tick}`}>{(1284 + tick).toLocaleString('en-IN')}</b><small>Replies this month</small></span>
          <span><b>6s</b><small>Average reply</small></span>
          <span><b>92%</b><small>Solved without a human</small></span>
        </span>
      </span>

      <span className="xai__flow">
        <span className="xai__flowhead"><PiLightningBold />Automation flow</span>
        <span className="xai__steps" key={`f-${tick}`}>
          {FLOW.map(([t, sub, I], k) => (
            <span className="xai__step" key={t} style={{ '--k': k }}>
              <i><I /></i>
              <span><b>{t}</b><small>{sub}</small></span>
              <em><PiChecksBold /></em>
            </span>
          ))}
          <span className="xai__rail"><i /></span>
        </span>
      </span>
    </span>
  );
}

/** The phone beside it: the same agent answering on WhatsApp. */
export function AgentPhone({ on }) {
  const tick = useTick(on, TICK_MS);
  const chats = [];
  for (let n = tick; chats.length < 2; n -= 1) if (convo(n)[1] !== 'Email') chats.unshift([n, convo(n)]);
  const [[pn, [pname, , pq, pa]], [n, [name, , q, a]]] = chats;
  const fresh = n === tick;
  return (
    <span className="xaphone">
      <span className="xaphone__head"><PiArrowLeftBold /><i><PiSparkleFill /></i><span><b>AI Agent</b><small>online</small></span></span>
      <span className="xaphone__body">
        <span className="xaphone__b xaphone__b--in is-old" key={`pq-${pn}`}><b>{pname}</b>{pq}</span>
        <span className="xaphone__b xaphone__b--out is-old" key={`pa-${pn}`}>{pa}</span>
        <span className={`xaphone__b xaphone__b--in${fresh ? '' : ' is-old'}`} key={`q-${n}`}><b>{name}</b>{q}</span>
        <span className={`xaphone__b xaphone__b--out${fresh ? ' is-late' : ' is-old'}`} key={`a-${n}`}>{a}</span>
      </span>
    </span>
  );
}

import { useEffect, useState } from 'react';
import { PiUsersThreeBold, PiCheckBold, PiCurrencyInrBold, PiLightningBold, PiArrowUpRightBold, PiMagnifyingGlassBold } from 'react-icons/pi';

/*
 * A sample sales dashboard for the hero carousel, as glossy glass panels:
 * leads arrive from each channel, some turn into paid customers, and the
 * totals tick up. All names and figures are made-up sample data and the
 * dashboard says so.
 */
const LEADS = [
  ['Priya S', 'Meta Ads', 'Course'],
  ['Arjun K', 'Google', 'Consult'],
  ['Meera R', 'WhatsApp', 'Workshop'],
  ['Karthik V', 'Website', 'Course'],
  ['Divya N', 'Instagram', 'Course'],
  ['Rahul M', 'Meta Ads', 'Consult'],
  ['Sneha P', 'Google', 'Course'],
  ['Vikram T', 'WhatsApp', 'Workshop'],
  ['Anitha J', 'Website', 'Course'],
  ['Farhan A', 'Meta Ads', 'Course'],
  ['Lakshmi B', 'Instagram', 'Consult'],
  ['Harish D', 'Google', 'Workshop'],
];
const PRICE = { Course: 4999, Consult: 2499, Workshop: 999 };
const SRC = { 'Meta Ads': '#7EA4FF', Google: '#F2B65A', WhatsApp: '#5FD68D', Website: '#B7A9FF', Instagram: '#FF8FB3' };
const CHANNELS = [['Meta Ads', 46], ['Google', 34], ['WhatsApp', 27], ['Website', 21]];
const BARS = [38, 52, 44, 66, 58, 74, 62];
const TICK_MS = 1500;
const lead = (n) => LEADS[((n % LEADS.length) + LEADS.length) % LEADS.length];
const inr = (v) => `₹${v.toLocaleString('en-IN')}`;
const initials = (s) => s.split(' ').map((w) => w[0]).join('');
/* Every third lead pays. */
const isPaid = (n) => ((n - 1) % 3 + 3) % 3 === 0;

/** Counts up while the slide is in front; holds still otherwise. */
function useTick(on) {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    if (!on || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const t = setInterval(() => setTick((n) => n + 1), TICK_MS);
    return () => clearInterval(t);
  }, [on]);
  return tick;
}

export default function HeroDash({ on }) {
  const tick = useTick(on);
  const paid = Math.floor(tick / 3);
  const leads = 128 + tick;
  const customers = 42 + paid;
  const revenue = 209958 + paid * 4999;
  const conv = (customers / leads) * 100;
  const rows = [tick, tick - 1, tick - 2];
  const buyers = [0, 1, 2].map((k) => (paid - k) * 3 + 1);
  const newest = lead(buyers[0]);
  const last = BARS.length - 1;

  return (
    <span className={`xdash${on ? ' is-on' : ''}`}>
      <span className="xdash__nav">
        <b className="xdash__logo">crew<em>mate</em></b>
        <span className="xdash__tabs">
          {['Overview', 'Leads', 'Customers', 'Automations'].map((t, i) => <i key={t} className={i === 0 ? 'is-on' : ''}>{t}</i>)}
        </span>
        <span className="xdash__search"><PiMagnifyingGlassBold /></span>
        <span className="xdash__sample">Sample data</span>
      </span>

      <span className="xdash__bento">
        <span className="xdash__glass xdash__rev">
          <span className="xdash__eyebrow">Revenue <span>This month</span></span>
          <b className="xdash__big" key={`r-${paid}`}>{inr(revenue)}</b>
          <span className="xdash__delta"><PiArrowUpRightBold />24% vs last month</span>
          <svg className="xdash__chart" viewBox="0 0 200 90" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="xdash-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#E3EA3C" stopOpacity=".42" /><stop offset="1" stopColor="#E3EA3C" stopOpacity="0" /></linearGradient>
            </defs>
            {[22, 45, 68].map((y) => <line key={y} x1="0" x2="200" y1={y} y2={y} />)}
            <path className="xdash__area" d="M0 76 C18 72 26 60 40 62 S66 48 80 52 S106 34 120 38 S146 22 160 24 S186 12 200 8 L200 90 L0 90 Z" fill="url(#xdash-fill)" />
            <path className="xdash__line" d="M0 76 C18 72 26 60 40 62 S66 48 80 52 S106 34 120 38 S146 22 160 24 S186 12 200 8" pathLength="1" />
            <circle className="xdash__dot" cx="200" cy="8" r="3.4" />
          </svg>
          <span className="xdash__axis"><i>01</i><i>07</i><i>14</i><i>21</i><i>28</i></span>
        </span>

        <span className="xdash__glass xdash__nums">
          <span className="xdash__eyebrow">By the numbers <span>Live</span></span>
          <span className="xdash__trio">
            <span className="xdash__stat">
              <svg className="xdash__ring" viewBox="0 0 36 36" aria-hidden="true">
                <circle cx="18" cy="18" r="14" />
                <circle className="is-val" cx="18" cy="18" r="14" pathLength="100" style={{ strokeDasharray: `${conv.toFixed(1)} 100` }} />
              </svg>
              <b key={`c-${tick}`}>{conv.toFixed(1)}<small>%</small></b>
              <em>Conversion</em>
            </span>
            <span className="xdash__stat">
              <span className="xdash__bars" aria-hidden="true">
                {BARS.map((h, i) => <i key={i} className={i === last ? 'is-hot' : ''} style={{ '--h': `${i === last ? Math.min(96, h + (tick % 4) * 7) : h}%` }} />)}
              </span>
              <b key={`l-${tick}`}>{leads}</b>
              <em>New leads</em>
            </span>
            <span className="xdash__stat">
              <span className="xdash__lines" aria-hidden="true"><i /><i /><i /></span>
              <b key={`p-${paid}`}>{customers}</b>
              <em>Paid customers</em>
            </span>
          </span>
        </span>

        <span className="xdash__glass xdash__paidc">
          <span className="xdash__eyebrow">Paid customers <span className="xdash__ok">● Synced</span></span>
          <span className="xdash__paid">
            {buyers.map((n, k) => {
              const [name, , want] = lead(n);
              return (
                <span className={`xdash__buyer${k === 0 ? ' is-new' : ''}`} key={n}>
                  <i className="xdash__check"><PiCheckBold /></i>
                  <span><b>{name}</b><small>{want}</small></span>
                  <em>{inr(PRICE[want])}</em>
                </span>
              );
            })}
          </span>
        </span>

        <span className="xdash__glass xdash__leads">
          <span className="xdash__eyebrow">Lead capture <span><PiLightningBold />Auto-synced to CRM</span></span>
          <span className="xdash__list">
            {rows.map((n, k) => {
              const [name, src, want] = lead(n);
              const p = isPaid(n);
              return (
                <span className={`xdash__lead${k === 0 ? ' is-new' : ''}`} key={n}>
                  <i className="xdash__av" style={{ '--c': SRC[src] }}>{initials(name)}</i>
                  <span className="xdash__who"><b>{name}</b><small>{want} enquiry</small></span>
                  <span className="xdash__src" style={{ '--c': SRC[src] }}>{src}</span>
                  <span className={`xdash__st${p ? ' is-paid' : ''}`}>{p ? 'Paid' : k === 0 ? 'New' : 'Contacted'}</span>
                </span>
              );
            })}
          </span>
        </span>

        <span className="xdash__glass xdash__chan">
          <span className="xdash__eyebrow">Channels</span>
          {CHANNELS.map(([c, v], i) => (
            <span className="xdash__ch" key={c} style={{ '--c': SRC[c], '--w': `${v + (i === tick % 4 ? 6 : 0)}%`, '--k': i }}>
              <small>{c}</small><span><i /></span>
            </span>
          ))}
        </span>
      </span>

      <span className="xdash__toast" key={`toast-${paid}`}>
        <i><PiCurrencyInrBold /></i>
        <span><b>Payment received</b><small>{newest[0]} · {inr(PRICE[newest[2]])}</small></span>
      </span>
      <span className="xdash__sheen" />
    </span>
  );
}

/** The phone beside the dashboard: alerts as leads and payments land. */
export function DashPhone({ on }) {
  const tick = useTick(on);
  const items = [0, 1, 2, 3].map((k) => tick - k);
  return (
    <span className="xdphone">
      <span className="xdphone__date">Thursday</span>
      <span className="xdphone__time">9:41</span>
      <span className="xdphone__list">
        {items.map((n, k) => {
          const [name, src, want] = lead(n);
          const p = isPaid(n);
          return (
            <span className={`xdphone__note${k === 0 ? ' is-new' : ''}`} key={n}>
              <i style={{ '--c': p ? '#34C26A' : SRC[src] }}>{p ? <PiCurrencyInrBold /> : <PiUsersThreeBold />}</i>
              <span>
                <b>{p ? 'Payment received' : 'New lead'}</b>
                <small>{p ? `${name} · ${inr(PRICE[want])}` : `${name} · ${src}`}</small>
              </span>
            </span>
          );
        })}
      </span>
    </span>
  );
}

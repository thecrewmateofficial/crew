/**
 * Product-style illustrations, drawn in HTML, SVG and CSS rather than images:
 * crisp at any size, light to load, and exposed to screen readers as one
 * labelled picture each. Styles live in src/styles/crewmate.css (cm-*) and
 * v12.css (the network and rings).
 */

/* ---------------- Technology: code, pipeline, platform ---------------- */

const CODE = [
  [['k', 'const'], ['t', ' lead '], ['p', '= await '], ['f', 'crm.capture'], ['p', '(form)']],
  [['k', 'await '], ['f', 'agent.qualify'], ['p', '(lead)']],
  [['k', 'if '], ['p', '(lead.ready) '], ['f', 'sales.assign'], ['p', '(lead)']],
  [['f', 'invoice.create'], ['p', '(lead.deal)']],
  [['f', 'analytics.track'], ['p', "('closed', lead.source)"]],
];

function TechArt() {
  return (
    <div className="cm-art cm-art--tech" role="img" aria-label="Illustration: custom software code, a build and deploy pipeline and a customer platform">
      <div className="cm-win" aria-hidden="true">
        <div className="cm-bar"><span>platform / lead-flow.js</span></div>
        <pre className="cm-code">
          {CODE.map((line, i) => (
            <span className="cm-code__ln" key={i} style={{ '--i': i }}>
              <b>{i + 1}</b>
              {line.map(([c, t], k) => <span className={`cm-t-${c}`} key={k}>{t}</span>)}
            </span>
          ))}
        </pre>
      </div>
      <div className="cm-pipe" aria-hidden="true">
        {['Build', 'Test', 'Deploy'].map((s, i) => (
          <span key={s} style={{ '--i': i }}><i />{s}</span>
        ))}
      </div>
      <div className="cm-chip cm-chip--a" aria-hidden="true"><i />CRM connected</div>
      <div className="cm-chip cm-chip--b" aria-hidden="true"><i />Payments live</div>
    </div>
  );
}

/* ---------------- Growth: funnel and rising line ---------------- */

function GrowthArt() {
  const funnel = [['Visitors', 100], ['Leads', 62], ['Customers', 30]];
  return (
    <div className="cm-art cm-art--growth" role="img" aria-label="Illustration: a marketing funnel from visitors to leads to customers, and a rising growth line">
      <div className="cm-card" aria-hidden="true">
        <p className="cm-card__h"><b>Growth engine</b><span>Source to sale</span></p>
        <div className="cm-funnel">
          {funnel.map(([l, w], i) => (
            <p key={l} style={{ '--w': `${w}%`, '--i': i }}><span>{l}</span><i /></p>
          ))}
        </div>
        <svg className="cm-spark" viewBox="0 0 300 90">
          <path className="cm-area" d="M0 78 C40 74 60 64 95 60 S150 50 185 36 250 16 300 6 V90 H0Z" />
          <path className="cm-draw" d="M0 78 C40 74 60 64 95 60 S150 50 185 36 250 16 300 6" pathLength="1" />
        </svg>
      </div>
      <div className="cm-chip cm-chip--a" aria-hidden="true"><i />SEO</div>
      <div className="cm-chip cm-chip--b" aria-hidden="true"><i />Paid</div>
      <div className="cm-chip cm-chip--c" aria-hidden="true"><i />Content</div>
    </div>
  );
}

/* ---------------- Intelligence: an agent working a conversation ---------------- */

function IntelArt() {
  return (
    <div className="cm-art cm-art--intel" role="img" aria-label="Illustration: an AI agent answering a WhatsApp enquiry, booking it into the CRM and handing over to a person">
      <div className="cm-flow" aria-hidden="true">
        <p className="cm-msg cm-msg--them" style={{ '--i': 0 }}>Can I book a demo for Friday?</p>
        <p className="cm-node cm-node--agent" style={{ '--i': 1 }}><span className="cm-pulse" />AI agent<small>Qualifies and books</small></p>
        <p className="cm-msg cm-msg--me" style={{ '--i': 2 }}>Done. Friday 3 PM is confirmed.</p>
        <div className="cm-outs" style={{ '--i': 3 }}>
          <span><i />Added to CRM</span>
          <span><i />Team notified</span>
        </div>
      </div>
    </div>
  );
}

export function PillarArt({ kind }) {
  if (kind === 'technology') return <TechArt />;
  if (kind === 'growth') return <GrowthArt />;
  return <IntelArt />;
}

/** Radial network: one centre, systems around it. Lines draw when its slide is active (CSS). */
export function Network({ center, nodes }) {
  const R = 150;
  const pts = nodes.map((label, i) => {
    const a = ((-90 + (i * 360) / nodes.length) * Math.PI) / 180;
    return { label, x: 200 + R * Math.cos(a), y: 200 + R * Math.sin(a) };
  });
  return (
    <div className="enet" role="img" aria-label={`${center} connected to ${nodes.join(', ')}`}>
      <svg viewBox="0 0 400 400" aria-hidden="true">
        <circle className="enet__orbit" cx="200" cy="200" r={R} pathLength="1" />
        {pts.map((p, i) => (
          <line key={p.label} x1="200" y1="200" x2={p.x} y2={p.y} pathLength="1" style={{ '--i': i }} />
        ))}
        {pts.map((p, i) => (
          <circle key={`n-${p.label}`} className="enet__node" cx={p.x} cy={p.y} r="7" style={{ '--i': i }} />
        ))}
      </svg>
      <span className="enet__center">{center}</span>
      {pts.map((p, i) => (
        <span
          key={`l-${p.label}`}
          className="enet__label"
          style={{ left: `${(p.x / 400) * 100}%`, top: `${(p.y / 400) * 100}%`, '--i': i }}
          data-side={p.x < 190 ? 'l' : p.x > 210 ? 'r' : p.y < 200 ? 't' : 'b'}
        >
          {p.label}
        </span>
      ))}
    </div>
  );
}

/** Progress ring, drawn to `value` (0 to 100) when it scrolls in. */
export function Ring({ value, children }) {
  return (
    <div className="ering" data-ring={value}>
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <circle className="ering__track" cx="50" cy="50" r="46" pathLength="100" />
        <circle className="ering__bar" cx="50" cy="50" r="46" pathLength="100" />
      </svg>
      <span className="ering__in">{children}</span>
    </div>
  );
}

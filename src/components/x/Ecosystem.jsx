import { useEffect, useRef, useState } from 'react';
import { ecosystem } from '../../data/brand';
import { Label, Arrow } from './Blocks';
import {
  PiBrowserDuotone, PiMagnetDuotone, PiAddressBookDuotone, PiHandshakeDuotone,
  PiCurrencyInrDuotone, PiReceiptDuotone, PiChatsCircleDuotone, PiChartLineUpDuotone, PiLightningFill, PiFlowArrowDuotone,
} from 'react-icons/pi';

/*
 * Chapter 05: the business ecosystem.
 *
 * A three.js scene (loaded only when the section nears the viewport) shows
 * the eight systems of a business as nodes on a looping ring around the
 * Crewmate core. Small lime lights are the AI agents and automations that
 * travel the links between them. Drag to rotate; select a system to bring it
 * to the front and read what it does.
 *
 * Phones, reduced motion and devices without WebGL get the same system as a
 * flat diagram with the same buttons, so nothing depends on the 3D scene.
 */

const N = ecosystem.nodes.length;
const SHORT = ['Website', 'Leads', 'CRM', 'Sales', 'Payments', 'Finance', 'Messaging', 'Analytics'];

/** One icon per system: payments is money, communication is a conversation. */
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

function NodeIcon({ k }) {
  const Icon = ICONS[k];
  return <Icon />;
}

/** What happens in each system, as one trigger and its result. */
const EXAMPLE = {
  website: ['A visitor asks for a quote', 'Enquiry captured, tagged by source'],
  leads: ['New lead from an Instagram ad', 'Added to the CRM automatically'],
  crm: ['Customer calls back', 'Sales and support see one history'],
  sales: ['Lead qualified by the AI agent', 'Assigned to the right salesperson'],
  payments: ['Invoice paid by UPI', 'Order marked paid, receipt sent'],
  finance: ['Payment received', 'Books matched to the order'],
  comms: ['Customer messages on WhatsApp', 'Answered in your voice, any hour'],
  analytics: ['A sale closes', 'The campaign behind it gets the credit'],
};

/** Position of node i on the flat diagram, in % of a square. */
const flat = (i) => {
  const a = ((-90 + (i * 360) / N) * Math.PI) / 180;
  return [50 + 33 * Math.cos(a), 50 + 33 * Math.sin(a)];
};

const hasWebGL = () => {
  try {
    const c = document.createElement('canvas');
    return Boolean(c.getContext('webgl2') || c.getContext('webgl'));
  } catch { return false; }
};

function glowTexture(THREE, inner, outer) {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d');
  const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, inner);
  grad.addColorStop(0.35, outer);
  grad.addColorStop(1, 'rgba(227,234,60,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, 64, 64);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/** Builds the scene. Returns controls for the React side. */
function createScene(THREE, { stage, labels, getActive, onPick }) {
  const LIME = 0xe3ea3c;
  const CREAM = 0xfffcf8;
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.domElement.className = 'cm-eco__canvas';
  stage.prepend(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
  const group = new THREE.Group();
  scene.add(group);

  const disposables = [];
  const keep = (o) => { disposables.push(o); return o; };

  const R = 3.3;
  const pos = Array.from({ length: N }, (_, i) => {
    const a = (i / N) * Math.PI * 2;
    return new THREE.Vector3(Math.cos(a) * R, Math.sin(a * 2) * 0.7, Math.sin(a) * R);
  });

  const dotTex = keep(glowTexture(THREE, 'rgba(255,255,230,1)', 'rgba(227,234,60,.55)'));
  const haloTex = keep(glowTexture(THREE, 'rgba(227,234,60,.9)', 'rgba(227,234,60,.25)'));

  /* nodes */
  const sphereGeo = keep(new THREE.SphereGeometry(0.17, 28, 28));
  const hitGeo = keep(new THREE.SphereGeometry(0.55, 8, 8));
  const hitMat = keep(new THREE.MeshBasicMaterial({ visible: false }));
  const meshes = []; const halos = []; const hits = [];
  pos.forEach((p) => {
    const mat = keep(new THREE.MeshBasicMaterial({ color: CREAM, transparent: true, opacity: 0 }));
    const m = new THREE.Mesh(sphereGeo, mat);
    m.position.copy(p);
    const halo = new THREE.Sprite(keep(new THREE.SpriteMaterial({ map: haloTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 })));
    halo.position.copy(p); halo.scale.setScalar(1.6);
    const hit = new THREE.Mesh(hitGeo, hitMat);
    hit.position.copy(p);
    group.add(m, halo, hit);
    meshes.push(m); halos.push(halo); hits.push(hit);
  });

  /* core: a lime lattice with a bright centre */
  const coreWire = new THREE.LineSegments(
    keep(new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(0.8, 1))),
    keep(new THREE.LineBasicMaterial({ color: LIME, transparent: true, opacity: 0.75 })),
  );
  const coreHeart = new THREE.Mesh(keep(new THREE.SphereGeometry(0.28, 24, 24)), keep(new THREE.MeshBasicMaterial({ color: LIME })));
  const coreGlow = new THREE.Sprite(keep(new THREE.SpriteMaterial({ map: haloTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.8 })));
  coreGlow.scale.setScalar(3.2);
  group.add(coreWire, coreHeart, coreGlow);

  /* links: curved ring edges and faint spokes to the core */
  const curves = pos.map((p, i) => {
    const q = pos[(i + 1) % N];
    const mid = p.clone().add(q).multiplyScalar(0.5);
    mid.x *= 0.62; mid.z *= 0.62;
    return new THREE.QuadraticBezierCurve3(p, mid, q);
  });
  const linkMat = keep(new THREE.LineBasicMaterial({ color: CREAM, transparent: true, opacity: 0.3 }));
  curves.forEach((c) => {
    const g = keep(new THREE.BufferGeometry().setFromPoints(c.getPoints(40)));
    group.add(new THREE.Line(g, linkMat));
  });
  const spokeMat = keep(new THREE.LineBasicMaterial({ color: LIME, transparent: true, opacity: 0.14 }));
  pos.forEach((p) => {
    const g = keep(new THREE.BufferGeometry().setFromPoints([p, new THREE.Vector3()]));
    group.add(new THREE.Line(g, spokeMat));
  });

  /* AI agents: lights travelling the links */
  const agents = [];
  curves.forEach((_, i) => { for (let k = 0; k < 3; k += 1) agents.push({ kind: 'ring', i, t: (k + Math.random() * 0.4) / 3, v: 0.07 + Math.random() * 0.05 }); });
  pos.forEach((_, i) => agents.push({ kind: 'spoke', i, t: Math.random(), v: 0.16 + Math.random() * 0.08 }));
  const agentPos = new Float32Array(agents.length * 3);
  const agentGeo = keep(new THREE.BufferGeometry());
  agentGeo.setAttribute('position', new THREE.BufferAttribute(agentPos, 3));
  group.add(new THREE.Points(agentGeo, keep(new THREE.PointsMaterial({ size: 0.34, map: dotTex, color: LIME, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true }))));

  /* background dust for depth */
  const dust = new Float32Array(150 * 3);
  for (let i = 0; i < 150; i += 1) {
    const r = 5 + Math.random() * 4; const a = Math.random() * Math.PI * 2; const b = Math.acos(2 * Math.random() - 1);
    dust[i * 3] = r * Math.sin(b) * Math.cos(a); dust[i * 3 + 1] = r * Math.cos(b) * 0.6; dust[i * 3 + 2] = r * Math.sin(b) * Math.sin(a);
  }
  const dustGeo = keep(new THREE.BufferGeometry());
  dustGeo.setAttribute('position', new THREE.BufferAttribute(dust, 3));
  group.add(new THREE.Points(dustGeo, keep(new THREE.PointsMaterial({ size: 0.05, color: CREAM, transparent: true, opacity: 0.45, depthWrite: false }))));

  /* sizing */
  let W = 1; let H = 1;
  const resize = () => {
    W = Math.max(1, stage.clientWidth); H = Math.max(1, stage.clientHeight);
    renderer.setSize(W, H, false);
    camera.aspect = W / H;
    camera.position.set(0, 2.2, 10.2 * Math.max(1, 1.25 / camera.aspect));
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();
  };
  const ro = new ResizeObserver(resize);
  ro.observe(stage);
  resize();

  /* interaction: drag to rotate, tap a node to pick it */
  let dragging = false; let moved = 0; let lx = 0; let ly = 0;
  let interacted = false; let focusing = false; let hover = -1;
  const raycaster = new THREE.Raycaster(); const ndc = new THREE.Vector2();
  const dom = renderer.domElement;
  const pick = (ev) => {
    const r = dom.getBoundingClientRect();
    ndc.set(((ev.clientX - r.left) / r.width) * 2 - 1, -((ev.clientY - r.top) / r.height) * 2 + 1);
    raycaster.setFromCamera(ndc, camera);
    const hit = raycaster.intersectObjects(hits, false)[0];
    return hit ? hits.indexOf(hit.object) : -1;
  };
  const down = (ev) => { dragging = true; moved = 0; lx = ev.clientX; ly = ev.clientY; dom.setPointerCapture?.(ev.pointerId); };
  const move = (ev) => {
    if (dragging) {
      const dx = ev.clientX - lx; const dy = ev.clientY - ly;
      moved += Math.abs(dx) + Math.abs(dy); lx = ev.clientX; ly = ev.clientY;
      if (moved > 5) { interacted = true; focusing = false; }
      group.rotation.y += dx * 0.0065;
      group.rotation.x = Math.max(-0.4, Math.min(0.4, group.rotation.x + dy * 0.004));
    } else {
      const h = pick(ev);
      if (h !== hover) { hover = h; dom.style.cursor = h >= 0 ? 'pointer' : 'grab'; }
    }
  };
  const up = (ev) => {
    if (dragging && moved <= 5) { const h = pick(ev); if (h >= 0) onPick(h); }
    dragging = false;
  };
  dom.addEventListener('pointerdown', down);
  dom.addEventListener('pointermove', move);
  dom.addEventListener('pointerup', up);
  dom.addEventListener('pointercancel', up);
  dom.addEventListener('pointerleave', () => { hover = -1; });

  /* loop, paused while off screen or in a hidden tab */
  let raf = 0; let visible = false; let last = performance.now();
  const v = new THREE.Vector3();
  const shortest = (a, b) => { let d = (b - a) % (Math.PI * 2); if (d > Math.PI) d -= Math.PI * 2; if (d < -Math.PI) d += Math.PI * 2; return d; };

  const frame = (now) => {
    raf = 0;
    if (!visible || document.hidden) return;
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    const active = getActive();

    if (focusing) {
      const target = -Math.atan2(pos[active].x, pos[active].z);
      const d = shortest(group.rotation.y, target);
      group.rotation.y += d * Math.min(1, dt * 4);
      group.rotation.x += (0.08 - group.rotation.x) * Math.min(1, dt * 3);
      if (Math.abs(d) < 0.01) focusing = false;
    } else if (!interacted && !dragging) {
      group.rotation.y += dt * 0.14;
    }
    coreWire.rotation.y += dt * 0.35; coreWire.rotation.x += dt * 0.2;
    coreGlow.material.opacity = 0.65 + Math.sin(now / 700) * 0.12;

    agents.forEach((a, k) => {
      a.t += dt * a.v;
      let p;
      if (a.kind === 'ring') { if (a.t > 1) a.t -= 1; p = curves[a.i].getPoint(a.t); } else {
        if (a.t > 2) a.t -= 2;
        const u = a.t < 1 ? a.t : 2 - a.t;
        p = pos[a.i].clone().multiplyScalar(1 - u);
      }
      agentPos[k * 3] = p.x; agentPos[k * 3 + 1] = p.y; agentPos[k * 3 + 2] = p.z;
    });
    agentGeo.attributes.position.needsUpdate = true;

    group.updateMatrixWorld(true);
    meshes.forEach((m, i) => {
      const on = i === active; const hv = i === hover;
      const s = on ? 1.55 : hv ? 1.3 : 1;
      m.scale.setScalar(m.scale.x + (s - m.scale.x) * Math.min(1, dt * 8));
      m.material.color.set(on ? LIME : CREAM);
      const ho = on ? 1 : hv ? 0.5 : 0;
      halos[i].material.opacity += (ho - halos[i].material.opacity) * Math.min(1, dt * 8);
      halos[i].scale.setScalar(on ? 1.9 : 1.4);

      v.copy(pos[i]).applyMatrix4(group.matrixWorld);
      const depth = (v.z + R) / (2 * R); // 0 back, 1 front
      v.project(camera);
      const el = labels[i];
      if (el) {
        const x = (v.x * 0.5 + 0.5) * W; const y = (-v.y * 0.5 + 0.5) * H;
        const sc = 0.72 + 0.28 * depth;
        el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translate(-50%, -50%) scale(${sc.toFixed(3)})`;
        el.style.opacity = (0.35 + 0.65 * Math.min(1, Math.max(0, depth * 1.4 - 0.2))).toFixed(2);
        el.style.zIndex = String(Math.round(depth * 10));
      }
    });

    renderer.render(scene, camera);
    raf = requestAnimationFrame(frame);
  };
  const kick = () => { if (!raf && visible && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(frame); } };
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; kick(); }, { threshold: 0.05 });
  io.observe(stage);
  document.addEventListener('visibilitychange', kick);

  return {
    focus() { focusing = true; interacted = true; kick(); },
    destroy() {
      if (raf) cancelAnimationFrame(raf);
      io.disconnect(); ro.disconnect();
      document.removeEventListener('visibilitychange', kick);
      dom.removeEventListener('pointerdown', down); dom.removeEventListener('pointermove', move);
      dom.removeEventListener('pointerup', up); dom.removeEventListener('pointercancel', up);
      disposables.forEach((d) => d.dispose?.());
      renderer.dispose();
      dom.remove();
      labels.forEach((el) => { if (el) { el.style.transform = ''; el.style.opacity = ''; el.style.zIndex = ''; } });
    },
  };
}

export default function Ecosystem() {
  const { nodes, title, body, agentNote } = ecosystem;
  const [active, setActive] = useState(0);
  const [mode, setMode] = useState('static');
  const [still, setStill] = useState(false);
  const stageRef = useRef(null);
  const labelRefs = useRef([]);
  const activeRef = useRef(0);
  const sceneRef = useRef(null);

  const select = (i) => {
    activeRef.current = i;
    setActive(i);
    sceneRef.current?.focus();
  };

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setStill(reduced);
    const wide = window.matchMedia('(min-width: 760px)');
    let cancelled = false;
    let io;
    let loading = false;

    const teardown = () => { sceneRef.current?.destroy(); sceneRef.current = null; setMode('static'); };
    const load = async () => {
      if (loading || sceneRef.current || cancelled) return;
      if (reduced || !wide.matches || !hasWebGL()) return;
      loading = true;
      try {
        const THREE = await import('three');
        if (cancelled || !wide.matches) return;
        sceneRef.current = createScene(THREE, {
          stage: stageRef.current,
          labels: labelRefs.current,
          getActive: () => activeRef.current,
          onPick: select,
        });
        setMode('webgl');
      } catch (err) {
        console.warn('[ecosystem] 3D unavailable, showing the flat diagram', err);
      } finally { loading = false; }
    };

    io = new IntersectionObserver(([e]) => { if (e.isIntersecting) load(); }, { rootMargin: '300px' });
    io.observe(stageRef.current);
    const onChange = () => { if (!wide.matches) teardown(); else load(); };
    wide.addEventListener('change', onChange);
    return () => { cancelled = true; io.disconnect(); wide.removeEventListener('change', onChange); sceneRef.current?.destroy(); sceneRef.current = null; };
  }, []);

  const cur = nodes[active];
  return (
    <section className="esec cm-eco" id="ecosystem" data-chapter="The ecosystem" aria-labelledby="cm-eco-title">
      <div className="ewrap ewrap--narrow ecenter">
        <Label n="05" className="elabel--light">The ecosystem</Label>
        <h2 className="etitle etitle--xl" id="cm-eco-title" data-split>{title}</h2>
        <p className="elede" data-split data-delay="0.1">{body}</p>
      </div>

      <div className="ewrap cm-eco__wrap">
        <div className={`cm-eco__stage cm-eco__stage--${mode}`} ref={stageRef} role="group" aria-label="Interactive diagram of connected business systems">
          {mode === 'static' && (
            <svg className="cm-eco__flat" viewBox="0 0 100 100" aria-hidden="true">
              <circle cx="50" cy="50" r="33" className="cm-eco__ring" />
              {nodes.map((n, i) => {
                const [x, y] = flat(i);
                return <line key={n.key} x1="50" y1="50" x2={x} y2={y} className="cm-eco__spoke" />;
              })}
              {!still && nodes.map((n, i) => {
                const [x, y] = flat(i); const [x2, y2] = flat((i + 1) % N);
                return (
                  <circle key={`a-${n.key}`} r="1.1" className="cm-eco__agent">
                    <animateMotion dur={`${4 + (i % 3)}s`} repeatCount="indefinite" path={`M${x} ${y} L${x2} ${y2}`} />
                  </circle>
                );
              })}
            </svg>
          )}
          <p className="cm-eco__core" aria-hidden="true">{mode === 'static' && <PiFlowArrowDuotone />}<b>Crewmate</b><small>AI agents + automation</small></p>
          {nodes.map((n, i) => {
            const [x, y] = flat(i);
            return (
              <button
                type="button"
                key={n.key}
                ref={(el) => { labelRefs.current[i] = el; }}
                className={`cm-eco__node${i === active ? ' is-active' : ''}`}
                style={mode === 'static' ? { left: `${x}%`, top: `${y}%` } : { left: 0, top: 0 }}
                aria-pressed={i === active}
                onClick={() => select(i)}
                data-cursor="hover"
              >
                <span className="cm-eco__ico" aria-hidden="true"><NodeIcon k={n.key} /></span>
                <span className="cm-eco__long">{n.label}</span>
                <span className="cm-eco__short" aria-hidden="true">{SHORT[i]}</span>
              </button>
            );
          })}
          <p className="cm-eco__hint" aria-hidden="true">{mode === 'webgl' ? 'Drag to rotate · select a system' : 'Select a system'}</p>
        </div>

        <aside className="cm-eco__detail" aria-live="polite">
          <p className="cm-eco__crew"><span>{String(active + 1).padStart(2, '0')} / {String(N).padStart(2, '0')}</span>{cur.crew} crew</p>
          <h3><span className="cm-eco__h-ico" aria-hidden="true"><NodeIcon k={cur.key} /></span>{cur.label}</h3>
          <p className="cm-eco__body">{cur.body}</p>
          <p className="cm-eco__ex" key={cur.key}>
            <span className="cm-eco__when"><PiLightningFill aria-hidden="true" />When</span>
            <span>{EXAMPLE[cur.key][0]}</span>
            <Arrow />
            <span>{EXAMPLE[cur.key][1]}</span>
          </p>
          <ol className="cm-eco__path" aria-label="The flow of a customer through the system">
            {nodes.map((n, i) => (
              <li key={n.key} className={i === active ? 'is-active' : i < active ? 'is-past' : ''}>
                <button type="button" onClick={() => select(i)} tabIndex={-1} aria-hidden="true">{SHORT[i]}</button>
              </li>
            ))}
          </ol>
          <p className="cm-eco__agents"><i aria-hidden="true" />{agentNote}</p>
        </aside>
      </div>
    </section>
  );
}

// Named imports so the bundler can drop the rest of three.js — this scene
// only ever needs one plane, one shader and one draw call.
import {
  WebGLRenderer, Scene, Camera, Mesh,
  PlaneGeometry, ShaderMaterial, Vector2,
} from 'three';

/**
 * Hero background: a single full-screen shader plane.
 * Layered fbm noise drifting through the brand violet, with a soft
 * mouse-follow light and film grain. Cheap enough to run at 60fps
 * because it never leaves one draw call.
 */

const vert = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

const frag = /* glsl */ `
  precision highp float;

  uniform float uTime;
  uniform vec2  uRes;
  uniform vec2  uMouse;
  uniform float uIntro;

  varying vec2 vUv;

  // --- value noise + fbm -------------------------------------------------
  vec2 hash(vec2 p) {
    p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
    return -1.0 + 2.0 * fract(sin(p) * 43758.5453123);
  }

  float noise(vec2 p) {
    const float K1 = 0.366025404;
    const float K2 = 0.211324865;
    vec2 i = floor(p + (p.x + p.y) * K1);
    vec2 a = p - i + (i.x + i.y) * K2;
    float m = step(a.y, a.x);
    vec2 o = vec2(m, 1.0 - m);
    vec2 b = a - o + K2;
    vec2 c = a - 1.0 + 2.0 * K2;
    vec3 h = max(0.5 - vec3(dot(a, a), dot(b, b), dot(c, c)), 0.0);
    vec3 n = h * h * h * h * vec3(dot(a, hash(i)), dot(b, hash(i + o)), dot(c, hash(i + 1.0)));
    return dot(n, vec3(70.0));
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float amp = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 5; i++) {
      v += amp * noise(p);
      p = rot * p * 2.02;
      amp *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = vUv;
    vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / min(uRes.x, uRes.y);

    float t = uTime * 0.055;

    // drifting domain-warped field
    vec2 q = vec2(fbm(p * 1.4 + vec2(0.0, t)), fbm(p * 1.4 + vec2(3.2, -t)));
    vec2 r = vec2(fbm(p * 1.9 + 3.5 * q + vec2(1.7, 9.2) + 0.13 * t),
                  fbm(p * 1.9 + 3.5 * q + vec2(8.3, 2.8) + 0.11 * t));
    float f = fbm(p * 1.6 + 3.0 * r);

    // palette — near-black base into violet / indigo
    vec3 base   = vec3(0.027, 0.027, 0.043);
    vec3 violet = vec3(0.545, 0.361, 0.965);
    vec3 indigo = vec3(0.180, 0.145, 0.470);
    vec3 pale   = vec3(0.769, 0.710, 0.992);

    vec3 col = base;
    col = mix(col, indigo, clamp(f * f * 2.4, 0.0, 1.0));
    col = mix(col, violet, clamp(length(q) * 0.85, 0.0, 1.0) * 0.65);
    col = mix(col, pale,   clamp(r.x * r.y * 3.0, 0.0, 1.0) * 0.35);

    // mouse light
    vec2 m = (uMouse - 0.5) * vec2(uRes.x / uRes.y, 1.0) * 2.0;
    float d = length(p - m * 0.5);
    col += violet * smoothstep(0.85, 0.0, d) * 0.20;

    // horizon lift so the headline always sits on darkness
    col *= smoothstep(-0.15, 0.85, 1.0 - uv.y * 0.85);

    // vignette
    float vig = smoothstep(1.35, 0.25, length(p * vec2(0.85, 1.0)));
    col *= mix(0.55, 1.0, vig);

    // grain
    float g = fract(sin(dot(gl_FragCoord.xy + uTime, vec2(12.9898, 78.233))) * 43758.5453);
    col += (g - 0.5) * 0.035;

    col *= uIntro;

    gl_FragColor = vec4(col, 1.0);
  }
`;

/**
 * @param {HTMLCanvasElement} [canvasEl] defaults to the home hero's canvas.
 * Returns `{ reveal, dispose }` — `dispose` is not optional when this is used
 * on a route that unmounts: the render loop is endless and every call takes a
 * WebGL context, and browsers hand out about sixteen before they start
 * dropping the oldest.
 */
export function initHero(canvasEl) {
  const canvas = canvasEl || document.getElementById('heroCanvas');
  if (!canvas) return null;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let renderer;
  try {
    renderer = new WebGLRenderer({ canvas, antialias: false, alpha: false, powerPreference: 'high-performance' });
  } catch {
    // No WebGL — the CSS gradient underneath is a perfectly good fallback.
    canvas.style.background = 'radial-gradient(120% 90% at 50% 0%, #241a4d, #07070b 60%)';
    return null;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));

  const scene = new Scene();
  const camera = new Camera();

  const uniforms = {
    uTime:  { value: 0 },
    uRes:   { value: new Vector2(1, 1) },
    uMouse: { value: new Vector2(0.5, 0.5) },
    uIntro: { value: 0 },
  };

  scene.add(new Mesh(
    new PlaneGeometry(2, 2),
    new ShaderMaterial({ vertexShader: vert, fragmentShader: frag, uniforms })
  ));

  const target = { x: 0.5, y: 0.5 };

  const resize = () => {
    const { clientWidth: w, clientHeight: h } = canvas;
    renderer.setSize(w, h, false);
    uniforms.uRes.value.set(w * renderer.getPixelRatio(), h * renderer.getPixelRatio());
  };

  const onPointerMove = (e) => {
    target.x = e.clientX / window.innerWidth;
    target.y = 1 - e.clientY / window.innerHeight;
  };

  window.addEventListener('resize', resize);
  window.addEventListener('pointermove', onPointerMove, { passive: true });

  resize();

  // pause the loop once the hero has scrolled away
  let visible = true;
  const io = new IntersectionObserver(
    ([entry]) => { visible = entry.isIntersecting; },
    { threshold: 0 }
  );
  io.observe(canvas);

  let last = performance.now();
  let frame = 0;
  let alive = true;

  const render = (now = performance.now()) => {
    if (!alive) return;
    frame = requestAnimationFrame(render);
    // Clamp the delta so a backgrounded tab doesn't jump the field on return.
    const delta = Math.min((now - last) / 1000, 0.05);
    last = now;
    if (!visible) return;

    uniforms.uTime.value += reduced ? 0.0016 : delta;
    uniforms.uMouse.value.x += (target.x - uniforms.uMouse.value.x) * 0.045;
    uniforms.uMouse.value.y += (target.y - uniforms.uMouse.value.y) * 0.045;

    renderer.render(scene, camera);
  };
  render();

  return {
    /** Fades the field up once the preloader lifts. */
    reveal(gsap) {
      gsap.to(uniforms.uIntro, { value: 1, duration: 2.2, ease: 'power2.out' });
    },

    /** Stops the loop and hands the WebGL context back. */
    dispose() {
      alive = false;
      cancelAnimationFrame(frame);
      io.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      scene.traverse((obj) => {
        obj.geometry?.dispose?.();
        obj.material?.dispose?.();
      });
      renderer.dispose();
      renderer.forceContextLoss?.();
    },
  };
}

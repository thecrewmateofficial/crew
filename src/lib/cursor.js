import gsap from 'gsap';

const LABELS = {
  enter: 'Enter',
  close: 'Close',
  mail: 'Say hi',
  live: 'Open live',
};

export function initCursor() {
  const el = document.getElementById('cursor');
  if (!el || window.matchMedia('(pointer: coarse)').matches) return;

  const dot = el.querySelector('.cursor__dot');
  const ring = el.querySelector('.cursor__ring');
  const label = el.querySelector('.cursor__label');

  const setDotX = gsap.quickTo(dot, 'x', { duration: 0.14, ease: 'power3' });
  const setDotY = gsap.quickTo(dot, 'y', { duration: 0.14, ease: 'power3' });
  const setRingX = gsap.quickTo(ring, 'x', { duration: 0.5, ease: 'power3' });
  const setRingY = gsap.quickTo(ring, 'y', { duration: 0.5, ease: 'power3' });

  let shown = false;

  window.addEventListener('pointermove', (e) => {
    if (!shown) {
      shown = true;
      gsap.to(el, { opacity: 1, duration: 0.4 });
    }
    setDotX(e.clientX); setDotY(e.clientY);
    setRingX(e.clientX); setRingY(e.clientY);
  }, { passive: true });

  document.addEventListener('pointerleave', () => {
    shown = false;
    gsap.to(el, { opacity: 0, duration: 0.3 });
  });

  // hover states, delegated so JS-built panels are covered automatically
  document.addEventListener('pointerover', (e) => {
    const t = e.target.closest('[data-cursor]');
    if (!t) return;
    const kind = t.dataset.cursor;
    const text = LABELS[kind];
    if (text) {
      label.textContent = text;
      el.classList.add('is-labelled');
      el.classList.remove('is-hover');
    } else {
      el.classList.add('is-hover');
    }
  });

  document.addEventListener('pointerout', (e) => {
    if (!e.target.closest('[data-cursor]')) return;
    if (e.relatedTarget?.closest?.('[data-cursor]')) return;
    el.classList.remove('is-hover', 'is-labelled');
  });

  // press feedback
  window.addEventListener('pointerdown', () => gsap.to(ring, { scale: 0.82, duration: 0.22 }));
  window.addEventListener('pointerup', () => gsap.to(ring, { scale: 1, duration: 0.32 }));
}

/** Buttons that lean toward the pointer. */
export function initMagnetic() {
  if (window.matchMedia('(pointer: coarse)').matches) return;

  document.querySelectorAll('[data-magnetic]').forEach((el) => {
    const strength = Number(el.dataset.magnetic) || 0.32;
    const xTo = gsap.quickTo(el, 'x', { duration: 0.7, ease: 'elastic.out(1, 0.45)' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.7, ease: 'elastic.out(1, 0.45)' });

    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      xTo((e.clientX - (r.left + r.width / 2)) * strength);
      yTo((e.clientY - (r.top + r.height / 2)) * strength);
    });
    el.addEventListener('pointerleave', () => { xTo(0); yTo(0); });
  });
}

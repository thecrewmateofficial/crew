import { useEffect, useRef } from 'react';
import { markBooted } from '../../lib/boot';

const fontsReady = (ms) => Promise.race([
  document.fonts?.ready ?? Promise.resolve(),
  new Promise((r) => setTimeout(r, ms)),
]);

/**
 * Lifts the brand intro (#ez-loader, static markup in index.html) once the
 * fonts have arrived, never earlier than 0.35 s after navigation and never
 * later than ~0.9 s after the app starts. The hero starts its entrance as the curtain rises.
 * Later route changes never show it: it is removed from the page.
 */
export default function Preloader({ onDone }) {
  const done = useRef(onDone);
  useEffect(() => {
    const el = document.getElementById('ez-loader');
    const finish = () => { markBooted(); done.current?.(); };
    if (!el) { finish(); return; }
    fontsReady(900).then(() => {
      const wait = Math.max(0, 350 - performance.now());
      setTimeout(() => {
        el.classList.add('is-done');
        finish();
        setTimeout(() => el.remove(), 1000);
      }, wait);
    });
  }, []);
  return null;
}

/**
 * Types a rotating list of phrases into an element, one character at a time.
 *
 * Deliberately plain timeouts rather than GSAP: this writes `textContent`, not
 * a numeric property, so there is nothing for the tween engine to interpolate,
 * and a self-scheduling timeout is easier to stop cleanly on unmount.
 *
 * The element is measured against its longest phrase by the caller (see the
 * `--tw-ch` custom property in the hero) so the line does not reflow on every
 * keystroke — a headline that shifts its own width while typing drags the rest
 * of the layout with it.
 *
 * @param {HTMLElement} el      target; its textContent is overwritten
 * @param {string[]}    phrases rotated in order, looping
 * @returns {() => void} stop, and leave the last phrase in place
 */
export function typewriter(el, phrases, opts = {}) {
  const {
    typeMs = 66,
    deleteMs = 32,
    holdMs = 2000,
    gapMs = 420,
    startDelay = 400,
    /** Fired when a single-phrase run finishes; never fires when rotating. */
    onDone,
  } = opts;

  if (!el || !phrases?.length) return () => {};

  // Reduced motion gets the first phrase, printed once, with no caret activity.
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    el.textContent = phrases[0];
    onDone?.();
    return () => {};
  }

  let timer;
  let alive = true;
  let phrase = 0;
  let count = 0;
  let deleting = false;

  const tick = () => {
    if (!alive) return;

    const full = phrases[phrase];
    count += deleting ? -1 : 1;
    el.textContent = full.slice(0, count);

    let next = deleting ? deleteMs : typeMs;

    if (!deleting && count >= full.length) {
      // Nothing to rotate to: type it once and leave it. Deleting and
      // retyping the same words on a loop just reads as a glitch.
      if (phrases.length === 1) { onDone?.(); return; }
      deleting = true;
      next = holdMs;
    } else if (deleting && count <= 0) {
      deleting = false;
      phrase = (phrase + 1) % phrases.length;
      next = gapMs;
    }

    timer = setTimeout(tick, next);
  };

  timer = setTimeout(tick, startDelay);

  return () => { alive = false; clearTimeout(timer); };
}

/** Longest phrase, so a caller can reserve the width up front. */
export function longestOf(phrases = []) {
  return phrases.reduce((a, b) => (b.length > a.length ? b : a), '');
}

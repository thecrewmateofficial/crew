import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import SplitType from 'split-type';
import { projects, studio } from '../data/portfolio.js';

/* ---------------- text splitting ---------------- */

/** Character-by-character rise, used on the hero and the contact CTA. */
export function splitLines(scope = document) {
  scope.querySelectorAll('[data-split]').forEach((el) => {
    if (el.dataset.splitDone) return;
    new SplitType(el, { types: 'words, chars', charClass: 'char' }); // words keep line breaks between whole words
    el.dataset.splitDone = '1';
  });
}

/**
 * Stretch one gradient across a run of split characters.
 *
 * SplitType gives every glyph its own inline-block box, which defeats
 * `background-clip: text` on the parent — so the gradient has to live on each
 * character, and left alone it restarts on every letter. The old fix was
 * `background-attachment: fixed`, which anchors the ramp to the viewport: it
 * looks right but it is a known source of ghosted glyphs, because Chrome fails
 * to invalidate the text layer when a fixed background scrolls.
 *
 * Instead we size each character's background to the whole phrase and offset it
 * by that character's position. Same continuous ramp, ordinary scroll
 * attachment, nothing to repaint wrong.
 */
export function paintGradientRuns(scope = document) {
  scope.querySelectorAll('[data-gradient-run]').forEach((run) => {
    const chars = run.querySelectorAll('.char');
    if (!chars.length) return;
    const width = run.offsetWidth;
    const height = run.offsetHeight;
    if (!width) return;
    const origin = run.getBoundingClientRect().left;
    chars.forEach((char) => {
      char.style.backgroundSize = `${width}px ${height}px`;
      char.style.backgroundPosition = `${origin - char.getBoundingClientRect().left}px 0`;
    });

    /**
     * The run itself is clipped to text as well — that rule is the fallback for
     * before this ever runs, so the phrase is not invisible while the bundle
     * loads. Once the characters carry the gradient it becomes a second clipped
     * layer painting the same glyphs from a different origin, which is the
     * smeared cluster that shows up at the start of the line. Drop it.
     */
    run.style.backgroundImage = 'none';
  });
}

/** Word-by-word reveal for long statements. */
export function splitWords(scope = document) {
  scope.querySelectorAll('[data-split-words]').forEach((el) => {
    if (el.dataset.splitDone) return;
    new SplitType(el, { types: 'words', wordClass: 'word' });
    el.dataset.splitDone = '1';
  });
}

/**
 * The hero owns its own intro end to end — nothing here carries `data-fade`.
 *
 * Sharing these elements with the scroll-reveal pass was what left the CTA
 * invisible when you came back to the home page: both systems wrote opacity on
 * the same nodes, and whichever ran second recorded the other's start value as
 * its destination, so the buttons animated from 0 to 0.
 */

/**
 * Freeze the hero at its pre-intro state, before the browser paints.
 *
 * Called from the reveal pass, which runs in a layout effect after the type has
 * been split. Without it the preloader slides away from a hero that is already
 * sitting there finished, and the intro then snaps it back to the start to
 * play — which reads as the page loading a second time.
 */
export function prepareHero() {
  if (!document.querySelector('.hero')) return;
  // Hero text is never hidden before JS runs: it is the LCP element on phones.
  // The showcase is never hidden either: its poster is the phone LCP, and
  // fading it out and back in after hydration re-triggers LCP late.
  gsap.set('.nav > *', { y: -20, opacity: 0 });
}

export function heroIntro() {

  const tl = gsap.timeline();

  // Text stays put (fast first paint); only a gentle settle, no hiding.
  // The hero title is not split into chars any more (splitting re-wrapped it
  // after hydration and shifted the layout on phones).
  tl.fromTo('.hero__title', { y: 14 }, { y: 0, duration: 1.2, ease: 'expo.out' }, 0);

  return tl
    .fromTo('.nav > *', { y: -20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', stagger: 0.07 }, 0.1)
    .fromTo('.v6show', { y: 24 }, { y: 0, duration: 1.4, ease: 'expo.out' }, 0.45)
    // a touch slower overall: calm, not snappy
    .timeScale(0.85);
}

/* ---------------- scroll reveals ---------------- */

/**
 * Every scroll reveal below is a `fromTo`, deliberately.
 *
 * `from()` writes its start values the moment it is built and treats whatever
 * the element currently reads as the end value. ScrollTrigger refreshes often
 * here — the work rail is pinned with `invalidateOnRefresh`, screenshots load
 * lazily, fonts settle — and each refresh re-applies those start values to
 * elements that have already finished, leaving them stranded off-position. On
 * a staggered group every child has its own start time, so a refresh lands
 * them each at a different offset and a tidy row of chips comes out as a
 * staircase. Naming both ends makes the result the same no matter when a
 * refresh happens.
 */
export function initReveals() {
  // hold the hero still until its own intro runs
  prepareHero();

  // word statements — except the ones lit by scroll, which own their words
  gsap.utils.toArray('[data-split-words]').forEach((el) => {
    if (el.closest('[data-scroll-words]')) return;
    gsap.fromTo(el.querySelectorAll('.word'),
      { yPercent: 105, opacity: 0 },
      {
        yPercent: 0,
        opacity: 1,
        duration: 1.2,
        ease: 'expo.out',
        stagger: 0.028,
        scrollTrigger: { trigger: el, start: 'top 88%' },
      });
  });

  // generic fades
  gsap.utils.toArray('[data-fade]').forEach((el) => {
    gsap.fromTo(el,
      { y: 26, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 90%' },
      });
  });

  // staggered groups
  gsap.utils.toArray('[data-stagger]').forEach((group) => {
    gsap.fromTo(group.children,
      { y: 34, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.15,
        ease: 'power3.out',
        stagger: 0.08,
        scrollTrigger: { trigger: group, start: 'top 86%' },
      });
  });

  // contact CTA chars — fromTo for the same reason as everything above
  const cta = document.querySelectorAll('.contact__big .char');
  if (cta.length) {
    gsap.fromTo(cta,
      { yPercent: 115 },
      {
        yPercent: 0,
        duration: 1.35,
        ease: 'expo.out',
        stagger: 0.02,
        scrollTrigger: { trigger: '.contact', start: 'top 70%' },
      });
  }

  // counters
  gsap.utils.toArray('[data-count]').forEach((el) => {
    const end = Number(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    const obj = { v: 0 };
    gsap.to(obj, {
      v: end,
      duration: 1.8,
      ease: 'power2.out',
      scrollTrigger: { trigger: el, start: 'top 92%' },
      onUpdate: () => { el.textContent = Math.round(obj.v) + suffix; },
    });
  });

  // scroll progress bar
  gsap.to('[data-progress-bar]', {
    scaleX: 1,
    ease: 'none',
    scrollTrigger: { start: 0, end: 'max', scrub: 0.3 },
  });
}

/**
 * Statements that light up as you scroll them.
 *
 * The words start dim and are scrubbed to full ink across the section, so the
 * sentence reads itself at the pace you scroll rather than sitting in two flat
 * tones. Scrubbed rather than played: tie it to progress and scrolling back up
 * unlights it again.
 */
export function initScrollWords() {
  gsap.utils.toArray('[data-scroll-words]').forEach((host) => {
    const words = host.querySelectorAll('.word');
    if (!words.length) return;

    // colours come from the host so light and dark sections can both use it
    const cs = getComputedStyle(host);
    const from = cs.getPropertyValue('--sw-from').trim() || '#3F3F52';
    const to = cs.getPropertyValue('--sw-to').trim() || '#F2F2F5';
    gsap.fromTo(
      words,
      { color: from },
      {
        color: to,
        ease: 'none',
        stagger: 0.6,
        scrollTrigger: {
          trigger: host,
          // a wide-ish window: the sentence should light over most of a
          // screen of scrolling, not flash white in half of one
          start: 'top 88%',
          end: 'bottom 42%',
          scrub: 0.45,
        },
      }
    );
  });
}

/* ---------------- ticker ---------------- */

export function initTicker() {
  const track = document.querySelector('[data-ticker]');
  if (!track) return;

  const words = projects.map((p) => `<b>${p.name}</b>`);
  const set = () =>
    `<span class="ticker__item">${words.join('<i></i>')}<i></i><em>and more</em><i></i></span>`;

  // three copies so the loop never shows a gap on ultrawide screens
  track.innerHTML = set() + set() + set();

  const loop = gsap.to(track, {
    xPercent: -33.333,
    duration: 34,
    ease: 'none',
    repeat: -1,
  });

  // the marquee leans with scroll direction
  ScrollTrigger.create({
    start: 0,
    end: 'max',
    onUpdate: (self) => {
      gsap.to(loop, { timeScale: self.direction === 1 ? 1 : -1, duration: 0.5, overwrite: true });
    },
  });
}

/* ---------------- small chrome ---------------- */

export function initClock() {
  const el = document.querySelector('[data-clock]');
  if (!el) return;
  const tick = () => {
    el.textContent = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false,
    }).format(new Date());
  };
  tick();
  setInterval(tick, 1000);
}

export function initFooter() {
  const y = document.querySelector('[data-year]');
  if (y) y.textContent = new Date().getFullYear();
  const name = document.querySelector('[data-loader-name]');
  if (name) name.textContent = studio.name.toUpperCase();
}

/* ---------------- services, process, clients ---------------- */

export function renderServices(services) {
  const host = document.querySelector('[data-services]');
  if (!host) return;
  host.innerHTML = services.map((s) => `<li><i></i>${s}</li>`).join('');
}



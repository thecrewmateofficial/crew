import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import SplitType from 'split-type';
import { useIsomorphicLayoutEffect } from './useIsomorphicLayoutEffect';
import { whenBooted } from './boot';

gsap.registerPlugin(ScrollTrigger);

/**
 * Editorial motion engine (the v12 design, see src/styles/v12.css).
 *
 * Everything is driven by data attributes so pages stay plain markup:
 *
 *   data-split            heading or paragraph revealed line by line
 *   data-lines-in         group of hand-made `.emask > .eline` lines; "boot"
 *                         plays it when the intro curtain lifts
 *   data-rise             fades up on enter (batched, staggered)
 *   data-depth="n"        parallax drift while its section passes
 *   data-collage          hero collage: pops in, then scatters on scroll
 *   data-grow             media card that opens to full bleed on scroll
 *   data-story="n"        sticky chapter with n slides switched by scroll
 *   data-ring="pct"       SVG ring drawn to pct on enter
 *   data-count="n"        number counted up on enter
 *
 * The prerendered HTML is always complete and readable. Hidden start states
 * only apply under `html.e-js`, which this hook sets before paint, and the
 * intro curtain covers that first frame on a fresh load. With reduced motion,
 * everything is shown in its final state and only the slide switching runs.
 */

const EASE = 'expo.out';

const fontsReady = (ms) => Promise.race([
  document.fonts?.ready ?? Promise.resolve(),
  new Promise((r) => setTimeout(r, ms)),
]);

/** SplitType lines, each wrapped in an overflow mask. */
function maskLines(el) {
  const split = new SplitType(el, { types: 'lines', lineClass: 'eline' });
  split.lines.forEach((line) => {
    const mask = document.createElement('span');
    mask.className = 'emask';
    line.parentNode.insertBefore(mask, line);
    mask.appendChild(line);
  });
  return split;
}

/* `y: 0` matters: GSAP reads the CSS start state (translateY(112%)) as a
   pixel `y`, which would otherwise survive the tween and leave lines low. */
const linesIn = (lines, vars = {}) => gsap.fromTo(
  lines,
  { y: 0, yPercent: 112, rotate: 2.5 },
  { y: 0, yPercent: 0, rotate: 0, duration: 1.25, ease: EASE, stagger: 0.085, ...vars },
);

/** Slides of a sticky chapter switch with scroll progress. */
function initStories(scope) {
  scope.querySelectorAll('[data-story]').forEach((sec) => {
    const n = Number(sec.dataset.story) || 1;
    const counter = sec.querySelector('[data-story-count]');
    let current = -1;
    const show = (i) => {
      if (i === current) return;
      current = i;
      sec.querySelectorAll('[data-slide]').forEach((el) => el.classList.toggle('is-active', Number(el.dataset.slide) === i));
      if (counter) counter.textContent = String(i + 1).padStart(2, '0');
    };
    show(0);
    ScrollTrigger.create({
      trigger: sec,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => {
        show(Math.min(n - 1, Math.floor(self.progress * n)));
        sec.style.setProperty('--story-p', self.progress.toFixed(4));
      },
    });
  });
}

export function useEditorial(deps = []) {
  useIsomorphicLayoutEffect(() => {
    const html = document.documentElement;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const splits = [];
    let alive = true;

    if (reduced) {
      html.classList.remove('e-js');
      const ctx = gsap.context(() => initStories(document));
      document.querySelectorAll('[data-ring]').forEach((el) => el.style.setProperty('--ring', el.dataset.ring));
      document.querySelectorAll('[data-inview]').forEach((el) => el.classList.add('is-in'));
      return () => ctx.revert();
    }

    html.classList.add('e-js');
    const ctx = gsap.context(() => {});

    const boot = async () => {
      await Promise.all([fontsReady(1500), whenBooted()]);
      if (!alive) return;
      ctx.add(() => {
        try {
          /* lines: hand-made groups */
          document.querySelectorAll('[data-lines-in]').forEach((group) => {
            const lines = group.querySelectorAll('.eline');
            if (group.dataset.linesIn === 'boot') {
              linesIn(lines, { delay: 0.1, stagger: 0.11, duration: 1.5 });
              return;
            }
            ScrollTrigger.create({ trigger: group, start: 'top 86%', once: true, onEnter: () => linesIn(lines) });
          });

          /* lines: automatic split */
          document.querySelectorAll('[data-split]').forEach((el) => {
            const split = maskLines(el);
            splits.push(split);
            el.classList.add('is-split');
            const lines = el.querySelectorAll('.eline');
            gsap.set(lines, { y: 0, yPercent: 112, rotate: 2.5 });
            ScrollTrigger.create({
              trigger: el,
              start: 'top 88%',
              once: true,
              onEnter: () => linesIn(lines, {
                delay: Number(el.dataset.delay || 0),
              }),
            });
          });

          /* fade up */
          ScrollTrigger.batch('[data-rise]', {
            start: 'top 90%',
            once: true,
            onEnter: (batch) => gsap.fromTo(batch, { autoAlpha: 0, y: 44 }, { autoAlpha: 1, y: 0, duration: 1.2, ease: EASE, stagger: 0.09 }),
          });

          /* parallax drift */
          document.querySelectorAll('[data-depth]').forEach((el) => {
            const d = Number(el.dataset.depth) || 1;
            gsap.fromTo(el, { y: 90 * d }, {
              y: -90 * d,
              ease: 'none',
              scrollTrigger: { trigger: el.closest('section') || el, start: 'top bottom', end: 'bottom top', scrub: true },
            });
          });

          /*
           * Home hero, timed like the reference (units of 1/10 viewport of
           * scroll): front pictures collapse in a left-to-right wave while
           * sliding right (0 to 2.4), back pictures arrive one by one along
           * the curve (2 to 9.5), and the headline shrinks to 75 % and fades
           * as the page carries it away (4.5 to 14). The pin lasts 5.
           */
          document.querySelectorAll('[data-hero]').forEach((hero) => {
            const fronts = [...hero.querySelectorAll('.ehf')]
              .sort((a, b) => a.getBoundingClientRect().left - b.getBoundingClientRect().left);
            const backs = [...hero.querySelectorAll('.etrail__item')];
            const words = hero.querySelector('.ehero__words');
            const lines = hero.querySelectorAll('[data-hero-title] .eline');

            // Entrance: lines rise, tilted, out of their masks; the pictures
            // around them pop in one after another.
            gsap.fromTo(lines,
              { autoAlpha: 0, y: 0, yPercent: 50, rotate: 5 },
              { autoAlpha: 1, yPercent: 0, rotate: 0, duration: 1.6, ease: EASE, stagger: 0.12 });
            gsap.fromTo(hero.querySelector('.ehero__mark'), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 1.2, ease: EASE });
            fronts.forEach((f, i) => {
              const at = 0.45 + i * 0.09;
              gsap.fromTo(f.querySelector('.ehf__i'), { scale: 0, rotate: -8 }, { scale: 1, rotate: 0, duration: 1.3, ease: 'expo.out', delay: at });
            });

            const centre = (el) => { const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
            const pts = backs.map(centre);
            const tl = gsap.timeline({
              scrollTrigger: { trigger: hero, start: 'top top', end: () => `+=${window.innerHeight * 1.4}`, scrub: 0.5, invalidateOnRefresh: true },
            });
            fronts.forEach((f, i) => {
              tl.to(f, { scale: 0, x: () => window.innerWidth * 0.16, ease: 'power2.in', duration: 0.9 }, i * 0.25);
            });
            backs.forEach((b, i) => {
              const [dx, dy] = i === 0
                ? [window.innerWidth * 0.13, -window.innerHeight * 0.03]
                : [pts[i - 1][0] - pts[i][0], pts[i - 1][1] - pts[i][1]];
              tl.fromTo(b, { autoAlpha: 0, scale: 0.1, x: dx, y: dy }, { autoAlpha: 1, scale: 1, x: 0, y: 0, ease: 'power2.out', duration: 1.5 }, 2 + i * 0.75);
            });
            tl.to(words, { scale: 0.75, autoAlpha: 0, ease: 'none', duration: 9.5 }, 4.5);
          });

          /* the work river: rows drift in opposite directions while in view */
          document.querySelectorAll('[data-river]').forEach((river) => {
            river.querySelectorAll('[data-river-row]').forEach((row) => {
              const dir = Number(row.dataset.riverRow) || 1;
              gsap.fromTo(row, { x: () => (dir > 0 ? 0 : -window.innerWidth * 0.12) }, {
                x: () => (dir > 0 ? -window.innerWidth * 0.18 : window.innerWidth * 0.1),
                ease: 'none',
                scrollTrigger: { trigger: river, start: 'top bottom', end: 'bottom top', scrub: 0.6, invalidateOnRefresh: true },
              });
            });
            gsap.fromTo(river.querySelectorAll('.eriver__card'), { autoAlpha: 0, y: 60 }, {
              autoAlpha: 1, y: 0, duration: 1.2, ease: EASE, stagger: 0.06,
              scrollTrigger: { trigger: river, start: 'top 85%', once: true },
            });
          });

          /* image trails elsewhere: revealed in order as the block scrolls through */
          document.querySelectorAll('[data-trail="scroll"]').forEach((trail) => {
            const items = [...trail.querySelectorAll('.etrail__item')];
            const centre = (el) => { const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
            const pts = items.map(centre);
            const tl = gsap.timeline({ scrollTrigger: { trigger: trail, start: 'top 88%', end: 'bottom 40%', scrub: 0.5 } });
            items.forEach((it, i) => {
              const [dx, dy] = i === 0 ? [-80, 30] : [pts[i - 1][0] - pts[i][0], pts[i - 1][1] - pts[i][1]];
              tl.fromTo(it, { autoAlpha: 0, scale: 0.1, x: dx * 0.8, y: dy * 0.8 }, { autoAlpha: 1, scale: 1, x: 0, y: 0, ease: 'power2.out', duration: 1.5 }, i * 0.7);
            });
          });

          /* trails at the top of a page write themselves in on arrival */
          document.querySelectorAll('[data-trail="load"]').forEach((trail) => {
            const items = [...trail.querySelectorAll('.etrail__item')];
            const centre = (el) => { const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
            const pts = items.map(centre);
            items.forEach((it, i) => {
              const [dx, dy] = i === 0 ? [-60, 30] : [pts[i - 1][0] - pts[i][0], pts[i - 1][1] - pts[i][1]];
              gsap.fromTo(it, { autoAlpha: 0, scale: 0.1, x: dx * 0.6, y: dy * 0.6 }, { autoAlpha: 1, scale: 1, x: 0, y: 0, duration: 1.3, ease: EASE, delay: 0.5 + i * 0.12 });
            });
          });

          /* the dot, line, dot hand-off between chapters */
          document.querySelectorAll('[data-connector]').forEach((c) => {
            gsap.fromTo(c.querySelector('.econnect__line b'), { scaleY: 0 }, {
              scaleY: 1, ease: 'none', scrollTrigger: { trigger: c, start: 'top 90%', end: 'bottom 55%', scrub: true },
            });
            gsap.fromTo(c.querySelectorAll('.econnect__dot'), { scale: 0 }, {
              scale: 1, ease: 'back.out(3)', duration: 0.6, stagger: 0.5,
              scrollTrigger: { trigger: c, start: 'top 90%', once: true },
            });
          });

          /* media that opens to full bleed */
          document.querySelectorAll('[data-grow]').forEach((el) => {
            gsap.fromTo(el,
              { clipPath: 'inset(7% 9% 7% 9% round 28px)' },
              { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none', scrollTrigger: { trigger: el, start: 'top 90%', end: 'top 10%', scrub: true } });
            const media = el.querySelector('.egrow__media');
            if (media) {
              gsap.fromTo(media, { scale: 1.18 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } });
            }
          });

          /* rings */
          document.querySelectorAll('[data-ring]').forEach((el) => {
            ScrollTrigger.create({
              trigger: el, start: 'top 85%', once: true,
              onEnter: () => gsap.fromTo(el, { '--ring': 0 }, { '--ring': Number(el.dataset.ring), duration: 1.8, ease: 'power3.out' }),
            });
          });

          /* counters */
          document.querySelectorAll('[data-count]').forEach((el) => {
            const target = Number(el.dataset.count);
            const obj = { v: 0 };
            ScrollTrigger.create({
              trigger: el, start: 'top 88%', once: true,
              onEnter: () => gsap.to(obj, { v: target, duration: 1.8, ease: 'power3.out', onUpdate: () => { el.textContent = Math.round(obj.v); } }),
            });
          });

          /* plain "it is on screen now" class, for CSS-led sequences */
          document.querySelectorAll('[data-inview]').forEach((el) => {
            ScrollTrigger.create({ trigger: el, start: 'top 70%', once: true, onEnter: () => el.classList.add('is-in') });
          });

          initStories(document);
        } catch (err) {
          // Never leave the page hidden because an effect failed.
          html.classList.remove('e-js');
          console.error('[editorial]', err);
        }
      });
      ScrollTrigger.refresh();
    };
    boot();

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);
    /* Split lines keep their exact layout after the reveal (reverting them
       re-flowed the text and made words jump). On a real width change the
       text goes back to normal flow, already visible. */
    let lastW = window.innerWidth;
    const onResize = () => {
      if (Math.abs(window.innerWidth - lastW) < 2) return;
      lastW = window.innerWidth;
      splits.forEach((s) => { s.revert(); });
      document.querySelectorAll('[data-split]').forEach((el) => el.classList.add('is-split'));
    };
    window.addEventListener('resize', onResize);
    return () => {
      alive = false;
      window.removeEventListener('load', refresh);
      window.removeEventListener('resize', onResize);
      splits.forEach((s) => s.revert());
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

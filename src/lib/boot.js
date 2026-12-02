/**
 * One promise for "the preloader has lifted". The hero waits on it before
 * playing its intro; anything mounted after the first load resolves instantly.
 */
let resolveBoot;
let booted = false;

const bootPromise = new Promise((resolve) => { resolveBoot = resolve; });

export const markBooted = () => {
  if (booted) return;
  booted = true;
  resolveBoot();
};

export const isBooted = () => booted;

export const whenBooted = () => bootPromise;

import { useEffect, useState } from 'react';

/** Counts up every `ms` while `on` (the slide is in front); holds still otherwise. */
export default function useTick(on, ms = 1500) {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    if (!on || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const t = setInterval(() => setTick((n) => n + 1), ms);
    return () => clearInterval(t);
  }, [on, ms]);
  return tick;
}

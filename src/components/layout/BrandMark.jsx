/** The Crewmate mark: three blades closing into a "C", from the founder's sketch. */
export const MARK_PATH =
  'M5 27 Q11.02 12 38.54 4 L31.66 15 Q14.46 18 5 27 Z M8.44 17.5 Q14.46 9 26.5 4 L23.49 8.2 Q15.32 11 8.44 17.5 Z M5 29 Q12.74 34 22.2 35.5 L20.05 32.3 Q29.08 35 37.68 36 L32.52 44 Q12.74 43 5 29 Z';

export function Mark({ className = '' }) {
  return (
    <svg className={`brand__mark ${className}`.trim()} viewBox="3 2 37 44" aria-hidden="true" focusable="false">
      <path d={MARK_PATH} fill="currentColor" />
    </svg>
  );
}

export default function BrandMark({ className = '', withName = true }) {
  return (
    <span className={`brand ${className}`.trim()}>
      <Mark />
      {withName ? <span className="brand__name">Crewmate</span> : <span className="esr">Crewmate</span>}
    </span>
  );
}

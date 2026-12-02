/**
 * The Crewmate wordmark. Text only for now: the old three-node glyph was
 * retired and a new mark will replace it later.
 */
export default function BrandMark({ className = '', withName = true }) {
  return (
    <span className={`brand ${className}`.trim()}>
      {withName ? <span className="brand__name">Crewmate</span> : <span className="esr">Crewmate</span>}
    </span>
  );
}

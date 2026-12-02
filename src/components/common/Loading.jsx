
/** Three-dot wait state, used while the careers API answers. */
export default function Loading({ label = 'Loading…' }) {
  return (
    <div className="loading" role="status" aria-live="polite">
      <span className="loading__dots" aria-hidden="true"><i /><i /><i /></span>
      <p>{label}</p>
    </div>
  );
}

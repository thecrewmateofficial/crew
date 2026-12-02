import { useEffect } from 'react';
import { initCursor } from '../../lib/cursor';

/** Custom cursor. Hidden entirely on touch — see `.cursor` in chrome.css. */
export default function Cursor() {
  useEffect(() => { initCursor(); }, []);

  return (
    <div className="cursor" id="cursor" aria-hidden="true">
      <div className="cursor__dot" />
      <div className="cursor__ring"><span className="cursor__label" /></div>
    </div>
  );
}

import { createContext, useContext } from 'react';

export const LeadContext = createContext({ open: false, preset: null, openLead: () => {}, closeLead: () => {} });

/**
 * Lets any button on the site open the enquiry popup:
 *
 *   const { openLead } = useLead();
 *   <Link to="/contact" onClick={leadClick(openLead, { source: 'Hero' })}>…</Link>
 *
 * The link keeps its real href, so it still reaches /contact without
 * JavaScript, when opened in a new tab, and for crawlers.
 */
export const useLead = () => useContext(LeadContext);

/** onClick for a link that should open the popup on a plain left click. */
export const leadClick = (openLead, preset) => (event) => {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
  event.preventDefault();
  openLead(preset);
};

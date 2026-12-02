import { useCallback, useMemo, useState } from 'react';
import { LeadContext } from './useLead';

/** Holds whether the enquiry popup is open, and what it was opened with. */
export function LeadProvider({ children }) {
  const [state, setState] = useState({ open: false, preset: null });

  const openLead = useCallback((preset = {}) => setState({ open: true, preset }), []);
  const closeLead = useCallback(() => setState((s) => ({ ...s, open: false })), []);

  const value = useMemo(() => ({ ...state, openLead, closeLead }), [state, openLead, closeLead]);
  return <LeadContext.Provider value={value}>{children}</LeadContext.Provider>;
}

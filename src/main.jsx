import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

/* StrictMode is deliberately off: the scroll and cursor modules bind
   real DOM listeners and pinned ScrollTriggers, and StrictMode's double-invoke
   in development mounts them twice against the same nodes. */
const root = document.getElementById('root')

// Prerendered pages (scripts/prerender.js) ship real HTML: hydrate it instead
// of throwing it away and painting again. Dev (empty #root) still uses createRoot.
if (root.hasChildNodes()) ReactDOM.hydrateRoot(root, <App />)
else ReactDOM.createRoot(root).render(<App />)

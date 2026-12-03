import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import { preloadRoute } from './AppRoutes.jsx'
import { preloadAll } from './lib/lazyPage'
import './index.css'

/* StrictMode is deliberately off: the scroll and cursor modules bind
   real DOM listeners and pinned ScrollTriggers, and StrictMode's double-invoke
   in development mounts them twice against the same nodes. */
const root = document.getElementById('root')

// Prerendered pages (scripts/prerender.js) ship real HTML: hydrate it instead
// of throwing it away and painting again. Dev (empty #root) still uses createRoot.
// Prerendered pages load the stylesheet without blocking paint (the brand
// loader covers the page meanwhile); hydrate only once it has applied, so
// layout measured by the scroll effects is the real one.
const cssReady = new Promise((done) => {
  const link = document.querySelector('link[data-css]')
  if (!link || window.__cssOk || link.rel === 'stylesheet') return done()
  window.addEventListener('cm:css', done, { once: true })
  link.addEventListener('error', done, { once: true })
  setTimeout(done, 10000)
})

// The current page's chunk is fetched first so hydration renders it at once.
Promise.all([cssReady, preloadRoute(window.location.pathname).catch(() => {})]).then(() => {
  if (root.hasChildNodes()) ReactDOM.hydrateRoot(root, <App />)
  else ReactDOM.createRoot(root).render(<App />)
})

// The other pages download once the browser is idle, so later clicks are instant.
window.addEventListener('load', () => {
  const idle = window.requestIdleCallback || ((cb) => setTimeout(cb, 2500))
  setTimeout(() => idle(() => preloadAll().catch(() => {})), 3000)
}, { once: true })

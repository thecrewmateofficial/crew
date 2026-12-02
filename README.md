# Crewmate

**Your CTO, your CMO and your AI team. One crew.** The Crewmate site and its
backend: brand pages, careers with online applications, insights, campaign
case studies and a lead form, deployed on Cloudflare Pages (see BACKEND.md).

Built on an editorial design language (editorial layout, giant serif
type, a pinned chapter story, live client work), re-skinned and re-written for
Crewmate. React + Vite + React Router, GSAP/ScrollTrigger for motion, Lenis for
smooth scrolling, and three.js for the ecosystem scene (loaded on demand).

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # client + SSR build, then prerenders every route to dist/
npm run preview  # serve the prerendered build on :4173
```

## The story (home page)

| Chapter | Section |
| --- | --- |
| Intro | Hero collage, "Not another agency", client logo band |
| 01 + 02 | **The problem / the realisation**: one pinned, scroll-driven scene. Six scattered systems with broken wires travel into a ring and connect around "Your business" |
| 03 | Introducing Crewmate |
| 04 | Three crews, one mission: Technology, Growth, Intelligence, each with its own illustration |
| 05 | **The ecosystem**: interactive 3D scene (drag to rotate, select a system). Lime lights are the AI agents moving between systems |
| 06 | Built around your business |
| 07 | Who we work with |
| 08 | Proof of work, plus client testimonials |
| 09 | The invitation: "Build My Business Ecosystem" / "Talk to Our Crew" |

## Routes

`/` · `/technology` · `/growth` · `/ai-automation` · `/work` · `/work/:slug`
(case studies) · `/campaigns/pookie-couple` · `/careers` · `/careers/:slug` ·
`/blog` · `/blog/:slug` (guides) · `/about` · `/contact` · `/terms`

Every route is listed once in `scripts/prerender.js`, which also writes
`dist/sitemap.xml`.

## Where to edit things

- **All copy**: `src/data/brand.js` (chapters, crews, ecosystem nodes, service pages, FAQs, about).
- **Contact channels, nav, production URL, policies**: `src/data/site.js`.
- **Testimonials**: `src/data/testimonials.js`. Quotes are verbatim and carry an `approved` flag.
- **Client work and case studies**: `src/data/portfolio.js`, `src/data/blog.js`.
- **Brand styles**: `src/styles/crewmate.css` (loaded last). Palette tokens are at the top.
- **Careers**: `src/data/careers.js` (roles) and `server/careers.js` (application rules).
- **Lead form and API**: `src/lib/lead.js` (options), `server/enquiry.js`, `functions/api/*`.
  In dev, enquiries and applications are saved to `.leads-local/`. Deploy and admin: `BACKEND.md`.

## Motion, performance and accessibility

- The 3D scene is a separate chunk, loaded only when the section nears the viewport, paused off-screen
  and in hidden tabs, with the pixel ratio capped.
- Phones (under 760px), `prefers-reduced-motion` and browsers without WebGL get the same system as a flat
  diagram with the same buttons. The pinned story renders unpinned in its connected end state.
- Every route is prerendered to real HTML. Hidden animation start states only apply once JS runs.

## To do before launch

- Cloudflare setup in `BACKEND.md` (D1, R2, Resend, secrets, domain).
- Add a 1200x630 social card and set `CARD` in `src/components/seo/SocialMeta.jsx`.
- Contact email, phone and WhatsApp live in `src/data/site.js`. Add Instagram and LinkedIn there once Crewmate's own pages exist.
- Add real team and office photos when available.

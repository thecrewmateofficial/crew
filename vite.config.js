import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

/**
 * Make `npm run preview` resolve /service to dist/service/index.html.
 *
 * Static hosts (Netlify, Vercel, Cloudflare Pages, S3) do this themselves;
 * Vite's preview server does not, so without it the prerendered pages are only
 * reachable at /service/ and a check of /service returns a 404 — or, with the
 * SPA fallback left on, the *home* page's HTML complete with the home
 * canonical. Both make a broken prerender look fine. This keeps preview honest.
 */
function servePrerendered() {
  return {
    name: 'serve-prerendered-routes',
    configurePreviewServer(server) {
      server.middlewares.use((req, _res, next) => {
        const [pathname, query = ''] = (req.url || '/').split('?')
        if (!pathname.includes('.') && !pathname.endsWith('/')) {
          // matches Netlify: /service is answered by dist/service.html
          if (existsSync(resolve(process.cwd(), `dist${pathname}.html`))) {
            req.url = `${pathname}.html${query ? `?${query}` : ''}`
          }
        }
        next()
      })
    },
  }
}

/**
 * Local stand-ins for the /api/enquiry and /api/apply Cloudflare functions.
 *
 * `npm run dev` does not run Netlify Functions, so without this the enquiry
 * form could not be tried locally. It runs the same handler the function runs
 * (server/enquiry.js) and saves to .leads-local/ on this machine instead of
 * the Google Sheet. Dev server only: it is never part of a build.
 */
function localEnquiryApi() {
  const dir = resolve(process.cwd(), '.leads-local');
  const file = resolve(dir, 'leads.json');
  const read = () => (existsSync(file) ? JSON.parse(readFileSync(file, 'utf-8')) : []);
  const write = (rows, headers) => {
    mkdirSync(dir, { recursive: true });
    writeFileSync(file, JSON.stringify(rows, null, 2));
    const cell = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
    writeFileSync(resolve(dir, 'leads.csv'), [headers.map(cell).join(','), ...rows.map((r) => headers.map((h) => cell(r[h])).join(','))].join('\n'));
  };

  return {
    name: 'local-enquiry-api',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use('/api/enquiry', (req, res) => {
        const send = (status, json) => {
          res.statusCode = status;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify(json));
        };
        if (req.method !== 'POST') return send(405, { ok: false, code: 'method' });
        let rawBody = '';
        req.on('data', (chunk) => { rawBody += chunk; });
        req.on('end', async () => {
          try {
            const { handleEnquiry } = await server.ssrLoadModule('/server/enquiry.js');
            const { SHEET_HEADERS } = await server.ssrLoadModule('/src/lib/lead.js');
            const sink = {
              async save({ mode, key, row }) {
                const rows = read();
                const found = rows.find((r) => r['Submission key'] === key);
                if (mode === 'create') {
                  if (found) return { ok: true, duplicate: true, leadId: found['Lead ID'] };
                  rows.push(row);
                  write(rows, SHEET_HEADERS);
                  return { ok: true, leadId: row['Lead ID'] };
                }
                if (!found) return { ok: false, code: 'not_found' };
                Object.entries(row).forEach(([h, v]) => { if (v !== '') found[h] = v; });
                write(rows, SHEET_HEADERS);
                return { ok: true, leadId: found['Lead ID'] };
              },
            };
            const out = await handleEnquiry({ rawBody, origin: req.headers.origin || '', sink });
            server.config.logger.info(`[local enquiry] ${out.status} ${JSON.stringify(out.json)} -> .leads-local/leads.csv`);
            send(out.status, out.json);
          } catch (err) {
            server.config.logger.error(`[local enquiry] ${err?.stack || err}`);
            send(500, { ok: false, code: 'server' });
          }
        });
        return undefined;
      });

      // Local stand-in for functions/api/apply.js: same validation, saves the
      // application and CV to .leads-local/applications/ instead of D1 and R2.
      server.middlewares.use('/api/apply', (req, res) => {
        const send = (status, json) => { res.statusCode = status; res.setHeader('Content-Type', 'application/json'); res.end(JSON.stringify(json)); };
        if (req.method !== 'POST') return send(405, { ok: false, code: 'method' });
        const chunks = [];
        req.on('data', (c) => chunks.push(c));
        req.on('end', async () => {
          try {
            const { validateApplication, checkResume, RESUME_TYPES } = await server.ssrLoadModule('/server/careers.js');
            const { makeId } = await server.ssrLoadModule('/server/enquiry.js');
            const { jobs } = await server.ssrLoadModule('/src/data/careers.js');
            const form = await new Request('http://local/api/apply', { method: 'POST', headers: { 'content-type': req.headers['content-type'] }, body: Buffer.concat(chunks) }).formData();
            const fields = Object.fromEntries([...form.entries()].filter(([, v]) => typeof v === 'string'));
            const { values, errors } = validateApplication(fields, jobs.map((j) => j.title));
            const cv = form.get('resume');
            const cvError = checkResume(cv);
            if (cvError) errors.resume = cvError;
            if (Object.keys(errors).length) return send(422, { ok: false, code: 'invalid', errors });
            const id = makeId('AP');
            const out = resolve(dir, 'applications', id);
            mkdirSync(out, { recursive: true });
            writeFileSync(resolve(out, `cv.${RESUME_TYPES[cv.type]}`), Buffer.from(await cv.arrayBuffer()));
            writeFileSync(resolve(out, 'application.json'), JSON.stringify({ id, ...values }, null, 2));
            server.config.logger.info(`[local apply] ${id} ${values.role} -> .leads-local/applications/${id}`);
            return send(200, { ok: true, applicationId: id });
          } catch (err) {
            server.config.logger.error(`[local apply] ${err?.stack || err}`);
            return send(500, { ok: false, code: 'server' });
          }
        });
        return undefined;
      });
    },
  };
}

/**
 * Local stand-ins for /api/chat and /api/admin/*, run against a SQLite file
 * that speaks Cloudflare D1's API (scripts/d1-local.js). The same function
 * code runs here as on Cloudflare, so the chatbot and the admin dashboard can
 * be tried end to end with `npm run dev`. Sign-in uses .dev.vars, like
 * `wrangler pages dev`. Dev server only.
 */
function localChatApi() {
  const root = process.cwd();
  const devVars = () => {
    const env = {};
    const file = resolve(root, '.dev.vars');
    if (existsSync(file)) {
      readFileSync(file, 'utf-8').split('\n').forEach((line) => {
        const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*"?(.*?)"?\s*$/);
        if (m) env[m[1]] = m[2];
      });
    }
    const token = resolve(root, '.leads-local/dev-admin-token');
    if (existsSync(token)) env.ADMIN_TOKEN = readFileSync(token, 'utf-8').trim();
    return env;
  };
  const toRequest = (req, body) => new Request(`http://${req.headers.host}${req.originalUrl || req.url}`, {
    method: req.method,
    headers: Object.entries(req.headers).filter(([, v]) => typeof v === 'string'),
    body: ['GET', 'HEAD'].includes(req.method) ? undefined : body,
  });
  const send = async (res, response) => {
    res.statusCode = response.status;
    response.headers.forEach((v, k) => res.setHeader(k, v));
    res.end(Buffer.from(await response.arrayBuffer()));
  };
  return {
    name: 'local-chat-api',
    apply: 'serve',
    configureServer(server) {
      const handle = (load) => (req, res) => {
        const chunks = [];
        req.on('data', (c) => chunks.push(c));
        req.on('end', async () => {
          try {
            const { devDatabase } = await server.ssrLoadModule('/scripts/d1-local.js');
            const env = { ...devVars(), DB: devDatabase(root) };
            const request = toRequest(req, Buffer.concat(chunks));
            await send(res, await load(request, env));
          } catch (err) {
            server.config.logger.error(`[local api] ${err?.stack || err}`);
            res.statusCode = 500;
            res.end(JSON.stringify({ ok: false, code: 'server' }));
          }
        });
      };
      server.middlewares.use('/api/chat', handle(async (request, env) => {
        const { handleChat, chatStatus } = await server.ssrLoadModule('/server/chat.js');
        if (request.method === 'GET') {
          return new Response(JSON.stringify({ ok: true, ...(await chatStatus({ db: env.DB, limit: env.CHAT_DAILY_LIMIT })) }), { headers: { 'Content-Type': 'application/json' } });
        }
        const out = await handleChat({
          rawBody: await request.text(), origin: request.headers.get('origin') || '', db: env.DB, limit: env.CHAT_DAILY_LIMIT,
          geo: { country: 'IN', city: 'Chennai' },
          notify: async ({ id }) => server.config.logger.info(`[local chat] new lead ${id} (email skipped in dev)`),
        });
        return new Response(JSON.stringify(out.json), { status: out.status, headers: { 'Content-Type': 'application/json' } });
      }));
      server.middlewares.use('/api/admin', handle(async (request, env) => {
        const { onRequest } = await server.ssrLoadModule('/functions/api/admin/[[path]].js');
        const path = new URL(request.url).pathname.replace(/^\/api\/admin\/?/, '').split('/').filter(Boolean);
        return onRequest({ request, env, params: { path } });
      }));
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig(({ isPreview }) => ({
  plugins: [react(), servePrerendered(), localEnquiryApi(), localChatApi()],

  // scripts/prerender.js reads the manifest to preload each page's chunks.
  build: { manifest: true },

  /**
   * Dev needs the SPA fallback: no prerendered files exist there, so every
   * deep link has to be answered with index.html and routed client-side.
   *
   * Preview must not do that. With the fallback on it answered /service with
   * the home page's HTML — right down to the home canonical — while
   * dist/service/index.html sat unread on disk, which is exactly how a
   * prerender ends up doing nothing while appearing to work.
   */
  appType: isPreview ? 'mpa' : 'spa',

  ssr: {
    /**
     * Bundle every dependency into the prerender build instead of leaving bare
     * imports for Node to resolve at run time.
     *
     * Vite externalises node_modules for SSR by default, which leaves the
     * output importing packages directly — and several here cannot be loaded
     * that way. react-helmet-async ships CommonJS, so Node's ESM loader cannot
     * take named exports from it. gsap is worse: it is flagged CommonJS but its
     * "import" condition points at an ESM .js file, so whether it loads at all
     * depends on the Node version. Node 22 detects the module syntax and copes;
     * Node 18, which is what CI runs, throws "Cannot use import statement
     * outside a module" and fails the build.
     *
     * Bundling sidesteps every one of those resolution rules. This output is a
     * build-time script, so its size does not matter.
     */
    noExternal: true,
  },
}))

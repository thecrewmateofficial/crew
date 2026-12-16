# Crewmate backend (Cloudflare Pages)

The site and its API deploy together as one Cloudflare Pages project.

| Piece | What it is |
| --- | --- |
| `dist/` | The prerendered site (`npm run build`), including `sitemap.xml` |
| `functions/api/enquiry.js` | `POST /api/enquiry`: lead form. Saves to D1, emails the team |
| `functions/api/jobs.js` | `GET /api/jobs`: open roles from D1 (the site falls back to `src/data/careers.js`) |
| `functions/api/apply.js` | `POST /api/apply`: job application with CV. CV to R2, row to D1, email to HR with the CV attached, confirmation to the applicant |
| `functions/api/admin/[[path]].js` | Private admin API: sign-in, leads, applications, CVs, roles, status and notes |
| `public/admin/` | The admin dashboard at `/admin` (email and password sign-in) |
| `scripts/admin-password.mjs` | Makes the password hash the dashboard checks against |
| `db/schema.sql`, `db/seed-jobs.sql` | Database tables and the five current openings |
| `server/*.js` | Validation rules shared by the browser and the functions |

Email goes through [Resend](https://resend.com) over HTTPS. Without a key the
functions still save everything and log that mail was skipped.

## One-time setup

Run these from the project folder. `wrangler login` opens a browser so you sign
in to your own Cloudflare account; no keys are stored in this repo.

```bash
npm install
npx wrangler login
```

**1. Database**

```bash
npx wrangler d1 create crewmate
```

Copy the `database_id` it prints into `wrangler.toml` (replace
`REPLACE_WITH_THE_ID_FROM_wrangler_d1_create`), then:

```bash
npx wrangler d1 execute crewmate --remote --file=db/schema.sql
npx wrangler d1 execute crewmate --remote --file=db/seed-jobs.sql
```

**2. CV storage**

```bash
npx wrangler r2 bucket create crewmate-resumes
```

**3. Email (Resend, free)**

Every lead and application is saved in D1 first; email is the notification on
top. Resend's free plan covers 100 emails a day (3,000 a month) and works over
HTTPS from Cloudflare, so nothing else is needed.

1. Sign up at [resend.com](https://resend.com) and create an API key.
2. *Working today, no DNS:* set `MAIL_FROM = "Crewmate <onboarding@resend.dev>"`
   in `wrangler.toml` and use the same address you signed up to Resend with as
   `MAIL_TO`. Resend's test sender only delivers to that one address, so team
   notifications work but applicant confirmations do not yet.
3. *Properly, a few minutes later:* in Resend add the domain `crewmate.in`.
   Because the domain is on Cloudflare, Resend can add the DNS records for you
   (or copy them into Cloudflare DNS). Once it shows Verified, change
   `MAIL_FROM` to e.g. `Crewmate <crew@crewmate.in>`; confirmations to
   applicants then go out too.
4. To *receive* replies at `crew@crewmate.in`, turn on Cloudflare Email Routing
   (free) for the domain and forward it to your Gmail.

Cloudflare's own Email Service can only send to your verified addresses on the
free plan (sending to anyone needs Workers Paid), so Resend is the simpler free
choice for now.

**4. Create the project and set secrets**

```bash
npm run build
npx wrangler pages deploy dist
```

The first deploy creates the `crewmate` Pages project. Then add the secrets;
each command asks you to paste the value:

```bash
npx wrangler pages secret put RESEND_API_KEY
```

```bash
npx wrangler pages secret put MAIL_TO
```

```bash
npx wrangler pages secret put CAREERS_TO
```

`MAIL_TO` is the inbox for new leads and `CAREERS_TO` the one for applications
(leave `CAREERS_TO` out to send both to `MAIL_TO`). Both take a comma separated
list. The owner's inbox, set as `OWNER_INBOX` in `functions/_lib/mail.js`, is
copied on every lead and every application whatever these are set to, so a
missing or mistyped variable never loses one; it is deduplicated, so listing it
again here does not send two copies.

`REPLY_TO` is what visitors see in the Reply-To of their confirmation, falling
back to the first `MAIL_TO` address. The owner's inbox is deliberately not used
for it. Point it at a mailbox that actually receives mail: a domain with no MX
record bounces every reply.

**5. Admin dashboard**

Make the password hash (it asks for the password twice and prints a line that
starts with `pbkdf2-sha256$`):

```bash
node scripts/admin-password.mjs
```

Then store the sign-in email, that hash and a random session secret.
`ADMIN_EMAIL` takes a comma separated list, and every address on it signs in
with the same `ADMIN_PASSWORD_HASH`. Taking an address off the list ends that
person's session immediately, without waiting for the cookie to expire:

```bash
npx wrangler pages secret put ADMIN_EMAIL
```

```bash
npx wrangler pages secret put ADMIN_PASSWORD_HASH
```

```bash
openssl rand -hex 32
```

```bash
npx wrangler pages secret put SESSION_SECRET
```

Deploy once more so the functions pick the secrets up, then open
`https://crewmate.in/admin`. The dashboard shows every lead and application,
lets you set a status, keep team notes, call or WhatsApp a lead in one click,
download CVs and spreadsheets, and open or close roles. Five wrong passwords
from one network block sign-in for fifteen minutes. To change the password,
make a new hash and put it in `ADMIN_PASSWORD_HASH` again; that also signs
every open session out.

**6. Domain**

Cloudflare dashboard, Workers & Pages, `crewmate`, Custom domains: add
`crewmate.in` and `www.crewmate.in`, then set `ALLOWED_HOSTS` in
`wrangler.toml` to `crewmate.in,www.crewmate.in`. The site already uses
`https://crewmate.in` for canonical links, the sitemap and `robots.txt`.

To deploy on every push instead, connect the Git repository in the same
dashboard page (build command `npm run build`, output `dist`). The D1, R2,
variables and secrets above apply to that project as well.

## Day to day

Every lead and application gets a reference (`CM-…` or `AP-…`) shown to the
visitor and included in the email.

```bash
# Leads as a spreadsheet
curl -H "Authorization: Bearer $ADMIN_TOKEN" "https://YOUR_DOMAIN/api/admin/leads?format=csv" -o leads.csv

# Applications as a spreadsheet
curl -H "Authorization: Bearer $ADMIN_TOKEN" "https://YOUR_DOMAIN/api/admin/applications?format=csv" -o applications.csv

# Download a CV
curl -H "Authorization: Bearer $ADMIN_TOKEN" "https://YOUR_DOMAIN/api/admin/resume?id=AP-20261202-XWTC" -OJ

# Move a lead or application along
curl -X POST -H "Authorization: Bearer $ADMIN_TOKEN" -H "Content-Type: application/json" \
  -d '{"table":"leads","id":"CM-20261202-GXT7","status":"Contacted"}' https://YOUR_DOMAIN/api/admin/status
```

Statuses: New, Contacted, Qualified, Proposal sent, Won, Lost (leads);
Shortlisted, Interview, Hired, Rejected (applications).

**Opening or closing a role.** Roles live in the `jobs` table. Close one:

```bash
npx wrangler d1 execute crewmate --remote --command "UPDATE jobs SET is_open = 0 WHERE slug = 'content-writer-intern'"
```

To add a role, add it to `src/data/careers.js` (this gives it its own
prerendered page at `/careers/<slug>`), add the matching row to
`db/seed-jobs.sql`, run that file again and redeploy.

## The website chatbot

The chat bubble at the bottom right of every page is answered by the site
itself, with no AI service and nothing to pay per message.

- **Where answers come from.** `server/chatKnowledge.js` reads the same data
  files that build the pages (services, funnels, locations, industries,
  `/answers`, guides, products, roles), plus `src/data/chatbot.js`, which is the
  one file to edit by hand: the greeting, the questions it asks for contact
  details, and company facts such as pricing, payment, hours and ownership.
  Change a service page and the bot's answer changes with it on the next deploy.
- **How it picks an answer.** `server/chatSearch.js` scores every entry against
  the question (BM25, with synonyms such as "cost" → "price" and "app" →
  "mobile", and typo correction). If nothing scores well enough it says so
  honestly and offers to have someone get back, rather than guessing.
- **Leads.** When someone asks about price or getting started, or the bot can't
  answer, it offers a call back and collects name, phone, email and location
  one at a time. Finished details become a normal row in Leads (source
  "Chatbot", with what they asked and what they are interested in) and an email
  to `MAIL_TO`.
- **Everything is saved.** Every message from both sides is stored in D1
  (`chat_sessions`, `chat_messages`). The tables are created on first use, so
  no manual step is needed when you deploy.

- **How it talks.** `server/chatVoice.js` gives it manners: a greeting that
  notices the page (on the SEO page it asks about SEO, on the Dubai page it
  says hello to Dubai), the time of day in India, goal buttons ("I need more
  leads and sales", "I need a website or app built"…) so visitors are sorted by
  what they want, small talk, long answers split into two messages, and a
  quick hand-off to WhatsApp or a call back when someone wants a person or is
  frustrated.

### Staying free on Cloudflare

The chat runs on Cloudflare (a Pages Function plus D1), on the free plan.
Free allows 100,000 function requests and 100,000 database rows written a day,
reset at 00:00 UTC, and the site's forms share that allowance. One chat
message writes about ten rows, so the chat stops itself at **4,000 chat
requests a day** (set `CHAT_DAILY_LIMIT` in the Pages variables to change it,
or `0` to switch the chat off). The dashboard shows today's count.

When the chat is off, over its own limit or over Cloudflare's, the widget
hides itself for the rest of that UTC day: it asks `GET /api/chat` once per
visit and shows nothing unless the answer is yes. In Pages → Settings →
Functions, set the daily-limit behaviour to **Fail open**, so that if the
account ever does hit Cloudflare's limit the website keeps working and only
the chat (and forms) pause.

In the dashboard:

- **Chats.** Every conversation with a visitor message, newest first. Open one
  to read the full transcript, see where they came from and what they were
  interested in, call, WhatsApp or email them, set a status, keep notes or
  delete it. "All messages CSV" downloads every message.
- **Questions.** Every distinct question visitors asked, how often, and whether
  the bot answered it. Filter by "Unanswered" to see what is missing: add an
  entry for it to `src/data/chatbot.js` and the bot will answer it from then on.

```bash
curl -H "Authorization: Bearer $ADMIN_TOKEN" "https://YOUR_DOMAIN/api/admin/chats?format=csv" -o chats.csv
curl -H "Authorization: Bearer $ADMIN_TOKEN" "https://YOUR_DOMAIN/api/admin/questions?format=csv" -o questions.csv
curl -H "Authorization: Bearer $ADMIN_TOKEN" "https://YOUR_DOMAIN/api/admin/messages?format=csv" -o messages.csv
```

## Running it locally

`npm run dev` works without Cloudflare: forms are saved to `.leads-local/`.
The chatbot and the dashboard also run under `npm run dev`, against a SQLite
file at `.leads-local/dev.sqlite` that behaves like D1 (`scripts/d1-local.js`,
needs Node 22.5 or newer). Open `http://localhost:5173/admin/index.html` and
sign in with the `.dev.vars` account. To use the `curl` recipes locally, put a
token in `.leads-local/dev-admin-token`.
To run the real functions against a local D1 and R2:

```bash
npx wrangler d1 execute crewmate --local --file=db/schema.sql
npx wrangler d1 execute crewmate --local --file=db/seed-jobs.sql
npm run build && npx wrangler pages dev dist
```

Local secrets go in `.dev.vars` (git-ignored): `ADMIN_EMAIL`,
`ADMIN_PASSWORD_HASH` and `SESSION_SECRET` for the dashboard at
`http://localhost:8788/admin`, plus `RESEND_API_KEY` and `MAIL_TO` if you want
real emails while testing.

## Protection built in

- The chatbot accepts posts only from the site's own hosts, caps each message at 500 characters and each conversation at 80 visitor messages, and never shows a visitor anything but its own conversation.
- Forms only accept posts from the site's own hosts (`ALLOWED_HOSTS`, `*.pages.dev`, localhost).
- Honeypot field and size limits on every form; CVs must be PDF or Word, under 5 MB.
- A double-clicked submit is stored once (`submission_key`).
- The dashboard signs in with a salted PBKDF2 password hash (the password is never stored), keeps the session in a signed HttpOnly cookie limited to `/api/admin`, rejects changes that do not come from the dashboard, and blocks repeated wrong passwords and wrong bearer tokens alike (five failures per IP in fifteen minutes). CSV exports are safe to open in Excel.
- `ADMIN_TOKEN` is a full bypass: anything holding it reads and writes every lead, application and CV without a session, a password or the dashboard's own header. Leave it unset unless the `curl` recipes above are actually in use, and treat it like the password if it is.
- `/admin` is excluded from search engines and cannot be framed.
- `public/_headers` sets security headers and keeps API responses out of caches.

For extra spam protection later, add a Cloudflare Turnstile widget to the forms
and a rate-limiting rule on `/api/*` in the dashboard.

`netlify.toml` and `netlify/functions/` are from the earlier Netlify setup and
are not used on Cloudflare; remove them once the Cloudflare deploy is live.

## Deploying the backend (this is separate from the website)

The site and the API are deployed to **two different places**, and pushing to
`main` only updates one of them:

| | Served by | Deployed by |
|---|---|---|
| The website (`dist/`) | Vercel, at crewmate.in | pushing to `main` |
| The API (`functions/`) | Cloudflare Pages, project **crewmate-d0d** | `npx wrangler pages deploy` |

`vercel.json` rewrites `/api/*` to `crewmate-d0d.pages.dev`, so a change under
`functions/` or `server/` is live only after a Cloudflare deploy:

```
npx wrangler pages deploy
```

A push alone leaves the old functions running, with nothing on the site to show
it: forms keep working, leads keep saving, and the new code simply is not there.

### Mail that silently goes nowhere

`MAIL_FROM` must be a sender on a domain verified in Resend. The sandbox value
`Crewmate <onboarding@resend.dev>` delivers **only** to the Resend account's own
login address and rejects everyone else. Because mail is sent from
`ctx.waitUntil()` after the response, a rejection never reaches the visitor: the
lead is saved, the thank-you appears, and no email arrives. Check the Cloudflare
logs (`npx wrangler pages deployment tail`) for `[mail] send failed`.

`crewmate.in` is verified for **sending** (DKIM at `resend._domainkey`, SPF and
bounce records on `send.crewmate.in`) but has **no MX record**, so it cannot
receive. Anything sent to `team@crewmate.in` bounces. Either add forwarding
(Cloudflare Email Routing or ImprovMX, both free) or point `REPLY_TO` at a
mailbox that exists, or every client who hits Reply is replying into nothing.

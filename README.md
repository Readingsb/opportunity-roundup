# Opportunity Roundup

A lightweight intake tool: speak or type a rough description of a youth opportunity and it
drafts a copy‑ready **WhatsApp line** + **Google Form description**, creates the Google Form
(with the six standard questions), and helps build & send the biweekly WhatsApp roundup.

Single self‑contained `index.html` — no build step. Live dictation (with filler‑word cleanup),
a saved‑opportunity library, an editable/reorderable roundup with a full‑message preview,
share‑to‑WhatsApp, and a list of forms you've created.

## Configuration

- **Google sign‑in:** the OAuth **Client ID** is set once near the top of `index.html`
  (`const GOOGLE_CLIENT_ID = "…"`). It's public by design. Setup steps: `apps-script/SETUP-OAUTH.md`.
- **Authorised JavaScript origin:** whatever URL the site is served from must be added to that
  OAuth client (Google Cloud → Credentials). After a host is fixed, this is a one‑time step.

## Deploy (Railway, via GitHub — auto‑deploys on every push)

1. Push this repo to GitHub.
2. In Railway: **New Project → Deploy from GitHub repo → this repo.**
   Railway detects the `Dockerfile` (Caddy serves the static files on `$PORT`).
3. Railway gives a public URL (e.g. `https://opportunity-roundup-production.up.railway.app`).
   Add that URL as an **Authorised JavaScript origin** on the Google OAuth client (one time).
4. From then on, every `git push` redeploys automatically.

Local preview: `python3 -m http.server 8000` then open http://localhost:8000.

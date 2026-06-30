# "Sign in with Google" setup (one-time, ~5–10 minutes)

This lets the tool create Google Forms straight from a **Sign in with Google** button —
no backend, no copy-paste. The only thing you have to make once is a Google **OAuth
Client ID** (it's not a secret — it lives in the page and just identifies your project).

You do all of this in your own Google account at **https://console.cloud.google.com**.

## 1. Create a project
- Top bar ▸ project dropdown ▸ **New project** ▸ name it (e.g. "Opportunity Roundup") ▸ **Create**.
- Make sure that new project is selected.

## 2. Turn on the Forms API
- Search bar ▸ **Google Forms API** ▸ **Enable**.

## 3. Configure the consent screen
- **APIs & Services ▸ OAuth consent screen**.
- User type: **External** ▸ **Create**.
- App name, your support email, developer email ▸ **Save and continue**.
- **Scopes** ▸ you can skip adding scopes here ▸ **Save and continue**.
- **Test users** ▸ **Add users** ▸ add your own Google address (and any colleagues who'll
  use the tool) ▸ **Save**. *(In "Testing" mode only these people can sign in — that's fine
  for your team. No Google verification needed.)*

## 4. Create the OAuth Client ID
- **APIs & Services ▸ Credentials ▸ Create credentials ▸ OAuth client ID**.
- Application type: **Web application**.
- Under **Authorised JavaScript origins**, add the exact address the tool runs on:
  - Testing locally: `http://localhost:8000`
  - On a real host: your site's origin, e.g. `https://yourname.github.io`
    (origin only — no path. The `forms.gle` link the tool produces is unrelated to this.)
- **Create**. Copy the **Client ID** (ends in `.apps.googleusercontent.com`).

## 5. Put it in the tool — ONCE for everyone
- Open **`index.html`** and find this line near the top of the `<script>`:
  ```js
  const GOOGLE_CLIENT_ID = "";   // e.g. "1234567890-abc.apps.googleusercontent.com"
  ```
- Paste your Client ID between the quotes and save the file. That's it — every user of the
  tool now just presses the button; nobody else fills anything in.
  *(Or send your Client ID to whoever maintains the tool and they'll set this line.)*
- In the tool, click **Sign in with Google** and approve the popup (you may see an
  "unverified app" / "Google hasn't verified this app" notice because it's in testing —
  choose *Continue / Advanced ▸ Go to … (unsafe)*; it's your own app).
- Now **"Create the Google Form & get the link"** builds the form in your Drive with the six
  standard questions + your blurb, and drops the link into the WhatsApp line.

## Important notes

- **The origin must match exactly.** If you move the tool to a different URL, add that new
  origin in step 4. This is why a **stable host (GitHub Pages / Netlify)** is better than the
  temporary Cloudflare tunnel — the tunnel URL changes each restart and would need re-adding.
- **Responses → Sheet:** the Forms API can't auto-link a responses spreadsheet. After a form
  is made, open it ▸ **Responses ▸ Link to Sheets** (one click), **or** use the **Apps Script**
  option instead (Step 3 ▸ "Advanced"), which links the Sheet automatically. See `SETUP.md`.
- **Scopes used:** `forms.body` (create/edit form content) and `forms.responses.readonly`
  (read sign-ups for the in-app "Sign-ups" view). The first time you load sign-ups, Google
  asks you to approve the read-responses permission. The tool never reads your other Google data.

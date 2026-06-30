# Connect the tool to Google (one-time, ~5 minutes)

The Opportunity Roundup tool drafts the WhatsApp line and form blurb on its own.
To make the **"Create the Google Form"** button work, it needs to hand the title +
blurb to *your* Google account, which creates the form. We do that with a small
Google Apps Script "web app". No servers, no API keys — it runs as you.

## Steps

1. Go to **https://script.google.com** and click **New project**.
2. Delete the placeholder code, then paste in the contents of **`Code.gs`** (next to this file).
3. *(Optional)* If you want every form's responses in **one master Sheet**, create the
   Sheet first, copy its ID from the URL (the part between `/d/` and `/edit`), and paste it
   into the `MASTER_SHEET_ID = ""` line at the top. Leave it blank to give each form its
   own fresh responses sheet.
4. Click **Deploy ▸ New deployment**.
   - Click the gear ▸ **Web app**.
   - **Execute as:** *Me (your account)*
   - **Who has access:** *Anyone*
   - Click **Deploy**.
5. The first time, Google asks you to **authorise**. Approve it (it's your own script
   creating forms in your own Drive). You may see an "unverified app" screen — choose
   *Advanced ▸ Go to (project name)* since it's your own project.
6. Copy the **Web app URL** it shows you. It ends in **`/exec`**.
7. *(Optional check)* Paste that URL into a browser tab. It should create a sample form
   and show some JSON with a `responderUrl` — that confirms it's live.
8. In the tool, open **Step 3 ▸ "Connect your Google account"**, paste the `/exec` URL,
   and click **Save connection**. Done.

Now, after you draft an opportunity, click **"Create the Google Form & get the link"** and
the live `forms.gle/…` link drops straight into the WhatsApp line.

## The two decisions from the brief

- **One Sheet per form vs. one master Sheet** → controlled by `MASTER_SHEET_ID` (step 3).
  Blank = one sheet per form. Filled in = everything lands in tabs of your master Sheet.
- **Who manages the templates** → whoever owns this Apps Script project. The six standard
  questions live in `Code.gs` (the `createOpportunityForm` function) — edit them there and
  every future form picks up the change. No redeploy needed for content tweaks, but
  re-deploy a **new version** if you change how it's called.

## Troubleshooting

- **"Couldn't reach the web app"** in the tool → the URL must be the **`/exec`** one
  (not `/dev`), and the deployment's access must be **Anyone**.
- **Authorisation error** → re-run the deploy and complete the Google consent screen.
- Changed `Code.gs`? Use **Deploy ▸ Manage deployments ▸ edit ▸ New version** so the live
  `/exec` URL serves your latest code.

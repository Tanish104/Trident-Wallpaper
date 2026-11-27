# Trident Wallpaper CRM — Installable PWA shell

This package adds an installable Progressive Web App shell around the existing Trident Wallpaper CRM Apps Script deployment.

## What this package changes

- Adds an app name, icon, standalone display mode and installation instructions.
- Embeds the existing Apps Script `/exec` deployment in a full-screen iframe.
- Leaves the existing `Code.gs`, `Index.html`, Google Sheet and CRM data untouched.
- Caches only the static PWA shell. It does **not** cache customer records, CRM pages, login responses or Google Apps Script requests.

## Important architecture note

The current CRM uses `google.script.run`. That API is supplied by the Apps Script HTML Service runtime, so this package keeps the CRM running at its existing Apps Script URL inside an iframe rather than copying its HTML to another host. The supplied `doGet()` returns the CRM with `XFrameOptionsMode.ALLOWALL`, which is the setting needed for embedding.

The wrapper itself must be hosted on HTTPS. If the Apps Script page is blocked by browser policy, Google sign-in/session behavior, or an account restriction in a particular browser, use the **Open CRM** link in the app bar. The original `/exec` deployment remains the fallback.

## Deploy with GitHub Pages

1. Create a GitHub repository, for example `trident-wallpaper-crm-app`.
2. Upload the contents of this package to the repository root (not the ZIP file itself).
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then Save.
6. Wait for GitHub Pages to publish the HTTPS site.
7. Open the published URL on Android Chrome, desktop Chrome/Edge, or iPhone Safari.

For a custom domain, configure it in GitHub Pages and enable HTTPS after DNS verification.

## Install

### Android
Open the HTTPS GitHub Pages URL in Chrome. Use the browser's **Install app** or **Add to Home screen** prompt. If no prompt appears, open the browser menu and choose the install option.

### Desktop
Open the HTTPS URL in Chrome or Edge and use the install icon in the address bar or the browser menu's **Install page as app** option.

### iPhone / iPad
Open the HTTPS URL in Safari → Share → **Add to Home Screen**. If available, enable **Open as Web App**.

## Before public use

- Confirm the Apps Script deployment is available to the intended users.
- Test the embedded CRM login on Android, desktop and iPhone.
- Confirm all CRM tabs, file uploads, printing, invoice windows, catalogue search and logout behave as expected.
- If any feature opens a new tab/window, test it from the installed app too.
- Do not put passwords, API keys, tokens or customer data in this static repository.

## Files

- `index.html` — PWA shell and CRM iframe
- `manifest.json` — PWA metadata
- `service-worker.js` — static-shell caching only
- `icons/` — application icons

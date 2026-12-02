# Dry Days

A small drink tracker that runs in the browser and installs on Android like an app.
Everything you log is stored on the phone itself (browser localStorage). There's no account, no server, and no tracking.

## Put it on your phone (GitHub Pages, free)

The app has to be served over https once so Chrome can install it and cache it for offline use. After that it runs without a connection.

1. Create a new repository on github.com, e.g. `drydays`. Public is fine: only the app's code is in it, never your data.
2. Click **Add file > Upload files**, drag in every file from this folder, and commit.
3. Go to **Settings > Pages**. Under *Build and deployment* choose **Deploy from a branch**, branch `main`, folder `/ (root)`, and save.
4. After a minute or two the app is live at `https://YOUR-USERNAME.github.io/drydays/`.
5. Open that address in Chrome on your Android phone, then tap **⋮ > Add to home screen** (or **Install app**).

Any other static host works too (Netlify, Cloudflare Pages, your own server). Just upload the files as they are.

## Your data

- It lives only in Chrome on that phone. Clearing Chrome's site data for the address, or uninstalling the app, deletes it.
- Use **Settings > Backup** now and then: *Download backup* saves a JSON file you can restore later, even on a new phone. *Download CSV* gives you a spreadsheet-friendly export.
- If you move the app to a different address, the new address starts empty. Restore a backup there.

## Updating the app

If you change any file, also change `const V = 'drydays-v1'` in `sw.js` (to `v2`, and so on). That way the phone picks up the new version the next time you open it (it may take two launches).

## Files

| File | What it is |
| --- | --- |
| `index.html` | The whole app (HTML, CSS, JS, font inlined) |
| `manifest.json` | Name, colours and icons for installing |
| `sw.js` | Service worker that makes it work offline |
| `icon*.png`, `icon.svg` | App icons |

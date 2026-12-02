# Tally

A small daily tracker that runs in the browser and installs on Android like an app.
Everything you log is stored on the phone itself (browser localStorage). There's no account, no server, and no tracking.

Live at https://recycled-pathos.github.io/tally/ (GitHub Pages, deployed from the root of `main`).

## Put it on your phone

1. Open the address above in Chrome on Android.
2. Tap **⋮ > Add to home screen** (or **Install app**).
3. Optional: **Settings > App lock > Set a PIN**.

## App lock

- With a PIN set, the app asks for it when it opens, and when you return to it after more than 15 seconds away. While it's in the background its content is hidden, so it isn't readable in the app switcher.
- Only a salted PBKDF2 hash of the PIN is kept (under `tally.lock` in localStorage), separate from the log. Five wrong tries in a row pause entry for 30 seconds, then longer.
- It's a privacy screen against someone picking up your unlocked phone, not encryption. Your phone's own screen lock and storage encryption are what protect the data on disk.
- Forgot the PIN? The lock screen offers to erase everything so you can start over or restore a backup.
- Backup files aren't protected by the PIN.

## Your data

- It lives only in Chrome on that phone. Clearing Chrome's site data for `recycled-pathos.github.io`, or uninstalling the app with "delete data" ticked, deletes it.
- Use **Settings > Backup** now and then: *Download backup* saves a JSON file you can restore later, even on a new phone. *Download CSV* gives you a spreadsheet-friendly export.

## Updating the app

If you change any file, also bump `const V` in `sw.js` (`tally-v3` to `tally-v4`, and so on). That way the phone picks up the new version the next time you open it (it may take two launches).

## Files

| File | What it is |
| --- | --- |
| `index.html` | The whole app (HTML, CSS, JS, font inlined) |
| `manifest.json` | Name, colours and icons for installing |
| `sw.js` | Service worker that makes it work offline |
| `icon*.png`, `icon.svg` | App icons |

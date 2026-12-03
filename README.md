# Live Fit consultation app

Open `index.html` directly in a browser. The eight-step app has no build, backend, external fonts, analytics, or runtime libraries. All code and images are in this directory. It keeps one current consultation in this browser’s localStorage under `live-fit-fc-v1`; moving the folder, switching browsers/origins, or clearing browser data can make that record unavailable. Browser storage is not an encrypted client archive.

## Use

- Move through the eight stages with Back / Next. Navigation pauses the stage timer; returning keeps its elapsed time. Timers use elapsed wall time while running, including when the screen is locked. Reloading/page exit pauses when the browser delivers its page-exit event.
- Capture answers as the client speaks. Inputs save on each change. A visible warning replaces the saved status if storage cannot be used.
- Objection help is reachable from every stage. Closing it restores focus. It does not reset the stage or timer.
- Stage 8 builds the summary from the current answers. Private health, pain, objection, and internal notes are excluded. Only the findings explicitly entered for the client summary are included. Missing fields say “Not recorded”; no sample client outcomes are prefilled.
- Copy selects the plain-text draft and uses the clipboard where allowed; manual selection remains available if browser clipboard permission is denied. Copy does not mark the summary sent. The sent timestamp is manual.
- “New consultation” requires a local confirmation and clears this app’s current record and timers. It leaves unrelated browser storage alone. Copy/transfer the required record through the approved gym process before clearing. This app has no multi-client archive, calendar integration, payment handling, messaging, or automatic follow-ups.

## Home Screen and offline use

The manifest, 180×180 Apple icon, 192×192/512×512 icons, full-screen metadata, and safe-area styling are included. For iPhone Home Screen use, the folder must be made available at an approved HTTPS address, opened in Safari, and added through Share → Add to Home Screen (choose Open as Web App if that option is shown). No hosting or publishing was performed in this task. See [Apple’s Home Screen instructions](https://support.apple.com/en-lamr/guide/iphone/iphea86e5236/ios).

On HTTPS or localhost, the local service worker caches only these static app assets. Wait for “App files are ready for offline use” before disconnecting. Client answers remain solely in localStorage. A directly opened `file://` copy runs without service-worker support; local-file storage behavior depends on the browser. Service worker registration requires a [secure context](https://developer.mozilla.org/en-US/docs/Web/API/ServiceWorkerContainer/register); [local-file storage behavior is browser-dependent](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage). A local file is not an installable iPhone Home Screen web origin. These are separate launch modes.

The worker caches app version 1. When distributing changed app assets, increment its cache version in `sw.js` so existing installations receive the new files. Each deployment origin has its own current-client record. Do not put client answers in URLs.

## Source fidelity and choices

Source files: `../sources/ELITE-CONSULTATION-SYSTEM-DRAFT.md` and `../sources/OBJECTION-CARDS.md`; summary structure also follows `../sources/CLIENT-REPORT-SAMPLE.md`.

- Stages and minute budgets are exactly 3, 15, 5, 10, 5, 5, 5; Stage 8 is same evening with an elapsed timer, because the draft assigns no minute budget. The in-room total is 48 minutes. No invented 45-minute mode is included.
- Discovery has all five coaching questions, the separate supplied health-history prompt, the 1–10 scale, and its exact follow-up. The draft numbers the scale Q6 because the health screen is Q5; the app labels five coaching topics and keeps the screen separate.
- Main quotations and objection responses are taken from the sources. Some narrative reminders are shortened, and bracketed variables remain visibly unfilled prompts. The app does not interpolate client text into a sales claim.
- Card 4 has no isolation question. The app explicitly labels its reused, verbatim Discovery Q3; it does not invent a quotation attributed to Card 4.
- The supplied causal example about an ankle explaining knee discomfort is not reproduced as a live observation. The recording note explicitly permits no change / skipped checks. Gym paperwork status and reported information are recorded, not interpreted. See audit C1–C2.
- Original objection responses remain verbatim to meet the contract; audit M3 identifies copy Robin/Chelsea should review before adopting it. Enter only gym-approved package and terms text; the app invents no rates or credentials.

## Verification

`test_app.py` (Firefox/Selenium) and `test_mobile.py` (Chromium/WebKit/Playwright) are development-only browser acceptance checks; the app itself has no Python or Selenium dependency. Run them from the workdir with the named test dependencies available. The Firefox test requires Firefox/geckodriver; the mobile test uses Playwright-managed browsers. For a targeted mobile rerun, pass `chromium` or `webkit` to `test_mobile.py`. The checks use isolated browser profiles/contexts and temporary loopback servers, then shut them down. It does not access client records or existing services. See `../RESULT.md` for the actual environment, checks, and limits observed in this run.

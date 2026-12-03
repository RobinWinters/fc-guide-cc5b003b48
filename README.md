# Live Fit consultation · v2

A local-first, 58-screen consultation: start → eight stage intros and their micro-steps → plain-text summary. No build, account, analytics, external runtime libraries, or automatic sending. Serve this folder over HTTPS for PWA installation, or open index.html directly for local-file use.

## Use

Back / Continue move one step at a time. Each substantive open question has its own screen; only tightly coupled short captures share a screen. All 61 original field entries remain in content.js; six were repeated references to shared answers, so the flow captures 55 unique field IDs exactly once. Later references use those same saved answers. Use Back to amend them. The 58-screen count is deliberately above the estimated 40–55 range to preserve separate questions and every original script.

Stage timers start when entering a stage, persist across its micro-steps, and pause when leaving it. Pause and Reset remain in the slim header. A running timer measures wall time, including a locked screen. Page exit pauses when the browser delivers pagehide. Enter moves to the next short capture or advances; textarea Enter keeps a newline, and Ctrl/Command+Enter advances. Selects retain native keyboard behavior. Reduced-motion settings disable transitions.

Answers save on every edit in localStorage under the unchanged key `live-fit-fc-v1`. The version-1 answer-by-field-ID record and timers are preserved; v2 adds a `screen` index. A v1 record opens at its saved stage intro. Client data stays in this browser on this origin. Clearing browser data loses it; this is not an encrypted archive. Storage failures and concurrent-tab conflicts show a warning and prevent silent overwrites. New consultation, available at start and summary, asks before clearing this app’s key and leaves other localStorage entries alone.

Objection help is available on every screen. All original cards and scripts remain verbatim, including copy flagged for review in the v1 audit. This app records supplied facts and agreed plans; it does not determine medical readiness or process transactions. The summary builder is unchanged from v1 and excludes private notes. Copying produces plain text and never sends it or marks the summary sent. The sent timestamp records an action performed outside the app.

## Offline and installation

The manifest and all three icons retain their v1 function and bytes. Add the HTTPS site to the iPhone Home Screen through Safari’s Share menu. The service worker precaches all app assets and all nine photos in `live-fit-fc-static-v2`. Wait for the offline-ready message on the start screen before disconnecting. Runtime resources are local; restrictive CSP includes `img-src 'self'`. Documentation attribution links below are not runtime requests.

## Photography

All nine assets are downloaded Pexels stock photographs, not generated plates. The [Pexels License](https://www.pexels.com/license/) permits use and modification. Images were resized to at most 1400px wide and saved as grayscale JPEG at quality 70; no decorative color besides Live Fit orange is introduced. Consultation, handshake, and squat images are cropped to emphasize hands/body movement and remove recognizable faces. These are illustrative stock subjects, not actual Live Fit clients or endorsements. Notebook/planning/handshake details are conceptual photographs; they are not asserted to depict a real coaching session.

| Local file | Source page | Direct file URL used | License | Final bytes |
| --- | --- | --- | --- | ---: |
| img/start.jpg | https://www.pexels.com/photo/light-people-dark-rope-6390225/ | https://images.pexels.com/photos/6390225/pexels-photo-6390225.jpeg?auto=compress&cs=tinysrgb&w=1400 | Pexels License | 84283 |
| img/stage-1.jpg | https://www.pexels.com/photo/female-trainer-instructing-a-male-athlete-16966329/ | https://images.pexels.com/photos/16966329/pexels-photo-16966329.jpeg?auto=compress&cs=tinysrgb&w=1400 | Pexels License | 51506 |
| img/stage-2.jpg | https://www.pexels.com/photo/close-up-of-a-person-writing-on-a-notebook-4985340/ | https://images.pexels.com/photos/4985340/pexels-photo-4985340.jpeg?auto=compress&cs=tinysrgb&w=1400 | Pexels License | 66978 |
| img/stage-3.jpg | https://www.pexels.com/photo/muscular-man-flexing-his-muscles-in-the-mirror-at-the-gym-13020532/ | https://images.pexels.com/photos/13020532/pexels-photo-13020532.jpeg?auto=compress&cs=tinysrgb&w=1400 | Pexels License | 172181 |
| img/stage-4.jpg | https://www.pexels.com/photo/fit-woman-performing-squats-during-workout-30500778/ | https://images.pexels.com/photos/30500778/pexels-photo-30500778.jpeg?auto=compress&cs=tinysrgb&w=1400 | Pexels License | 49333 |
| img/stage-5.jpg | https://www.pexels.com/photo/person-writing-on-a-calendar-6892909/ | https://images.pexels.com/photos/6892909/pexels-photo-6892909.jpeg?auto=compress&cs=tinysrgb&w=1400 | Pexels License | 92046 |
| img/stage-6.jpg | https://www.pexels.com/photo/dumbbell-rack-in-modern-gym-interior-31012863/ | https://images.pexels.com/photos/31012863/pexels-photo-31012863.jpeg?auto=compress&cs=tinysrgb&w=1400 | Pexels License | 205822 |
| img/stage-7.jpg | https://www.pexels.com/photo/a-close-up-of-a-handshake-7693159/ | https://images.pexels.com/photos/7693159/pexels-photo-7693159.jpeg?auto=compress&cs=tinysrgb&w=1400 | Pexels License | 82602 |
| img/stage-8.jpg | https://www.pexels.com/photo/close-up-shot-of-a-person-writing-on-a-notebook-6143818/ | https://images.pexels.com/photos/6143818/pexels-photo-6143818.jpeg?auto=compress&cs=tinysrgb&w=1400 | Pexels License | 51125 |

## Source fidelity and choices

Source files: `../sources/ELITE-CONSULTATION-SYSTEM-DRAFT.md` and `../sources/OBJECTION-CARDS.md`; summary structure also follows `../sources/CLIENT-REPORT-SAMPLE.md`.

- Stages and minute budgets are exactly 3, 15, 5, 10, 5, 5, 5; Stage 8 is same evening with an elapsed timer, because the draft assigns no minute budget. The in-room total is 48 minutes. No invented 45-minute mode is included.
- Discovery has all five coaching questions, the separate supplied health-history prompt, the 1–10 scale, and its exact follow-up. The draft numbers the scale Q6 because the health screen is Q5; the app labels five coaching topics and keeps the screen separate.
- Main quotations and objection responses are taken from the sources. Some narrative reminders are shortened, and bracketed variables remain visibly unfilled prompts. The app does not interpolate client text into a sales claim.
- Card 4 has no isolation question. The app explicitly labels its reused, verbatim Discovery Q3; it does not invent a quotation attributed to Card 4.
- The supplied causal example about an ankle explaining knee discomfort is not reproduced as a live observation. The recording note explicitly permits no change / skipped checks. Gym paperwork status and reported information are recorded, not interpreted. See audit C1–C2.
- Original objection responses remain verbatim to meet the contract; audit M3 identifies copy Robin/Chelsea should review before adopting it. Enter only gym-approved package and terms text; the app invents no rates or credentials.

## Verification

Development-only tests stay out of the deployed repository. `test_app.py` checks the frozen v1 source digest and unchanged summary builder, flow integrity, every rendered block, autosave/restore, v1 migration, timers, keyboard use, objections, privacy, copy fallback, storage failures, local-file launch, and offline photos. `test_mobile.py` checks all 58 screens at 320px and 390px on Chromium and WebKit, plus offline/restore behavior, labels, touch targets, dialog fit, reduced motion, and zero external requests/JS errors. Browser artifacts stay in workdir-local `.v2-work` and can be removed after verification.

From the workdir, with Python Playwright, Pillow, Node, and compatible browsers installed:

```sh
PYTHONPATH="$PWD/.v2-work/vendor" PLAYWRIGHT_BROWSERS_PATH="$PWD/.v2-work/browsers" python3 app/test_app.py
PYTHONPATH="$PWD/.v2-work/vendor" PLAYWRIGHT_BROWSERS_PATH="$PWD/.v2-work/browsers" python3 app/test_mobile.py
```

The tests use ephemeral loopback ports and isolated browser contexts; they do not access existing client records. See `../V2-RESULT.md` for observed results and deployment evidence. Real iPhone hardware/Safari Home Screen installation is not exercised by these automated browser tests.

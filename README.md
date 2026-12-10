# Live Fit consultation · v3

A local-first, 58-screen consultation: start → eight stage intros and their micro-steps → plain-text summary. No build, account, analytics, external runtime libraries, or automatic sending. Serve this folder over HTTPS for PWA installation, or open index.html directly for local-file use.

## Use

Back / Continue move one step at a time. Each substantive open question has its own screen; only tightly coupled short captures share a screen. All 61 original field entries remain in content.js; six were repeated references to shared answers, so the flow captures 55 unique field IDs exactly once. Later references use those same saved answers. Use Back to amend them. The 58-screen count is deliberately above the estimated 40–55 range to preserve separate questions and every original script.

Stage timers start when entering a stage, persist across its micro-steps, and pause when leaving it. Pause and Reset remain in the slim header. A running timer measures wall time, including a locked screen. Page exit pauses when the browser delivers pagehide. Enter moves to the next short capture or advances; textarea Enter keeps a newline, and Ctrl/Command+Enter advances. Selects retain native keyboard behavior. Reduced-motion settings disable transitions.

Answers save on every edit in localStorage under the unchanged key `live-fit-fc-v1`. The version-1 answer-by-field-ID record and timers are preserved; v2 adds a `screen` index. A v1 record opens at its saved stage intro. Client data stays in this browser on this origin. Clearing browser data loses it; this is not an encrypted archive. Storage failures and concurrent-tab conflicts show a warning and prevent silent overwrites. New consultation, available at start and summary, asks before clearing this app’s key and leaves other localStorage entries alone.

Objection help is available on every screen. All original cards and scripts remain verbatim, including copy flagged for review in the v1 audit. This app records supplied facts and agreed plans; it does not determine medical readiness or process transactions. The summary builder is unchanged from v1 and excludes private notes. Copying produces plain text and never sends it or marks the summary sent. The sent timestamp records an action performed outside the app.

## Offline and installation

The manifest and all three icons retain their v1 function and bytes. Add the HTTPS site to the iPhone Home Screen through Safari’s Share menu. The service worker precaches all app assets and all nine photos in `live-fit-fc-static-v3`. Wait for the offline-ready message on the start screen before disconnecting. Runtime resources are local; restrictive CSP includes `img-src 'self'`. Documentation attribution links below are not runtime requests.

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
| img/functional.jpg | https://www.pexels.com/photo/woman-squatting-and-holding-kettlebell-18986398/ | https://images.pexels.com/photos/18986398/pexels-photo-18986398.jpeg?auto=compress&cs=tinysrgb&w=1400 | Pexels License | 104776 |

Tenth asset (added 2026-12-10 for the Mega Wizard v3 Functional Training screen): a kettlebell squat photograph by Franklin Santillan A. on Pexels, processed the same way (grayscale JPEG, quality 70, 1400px wide). Illustrative stock subject, not a Live Fit client.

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


## Anatomy reference · v3

Open **Anatomy** in the header on any of the 58 screens, or **Anatomy reference** on the start screen. Close or Escape returns to the same mounted consultation screen, scroll position and opener. No consultation save or timer operation happens when using the reference; running stage clocks continue normally. View, layer and selected part exist only in memory. The existing localStorage key, answers, source content and summary builder are unchanged.

Front / Back and Muscles / Bones / Joints select six views. Tap a region, focus it and press Enter/Space, or use the native Choose a part list (the accessible alternative for small regions). Selection turns orange and brings the name, function and FC note into view. Side labels refer to the person shown. Region zones are approximate landmarks, not individual bone outlines. Bones/joints appear on the view where they can be seen: scapula and spine on the back, patella and jaw on the front; sacroiliac on the back. All 14 specified bone groups and 10 joint groups are covered. Notes describe movement observations only.

There are 137 individually selectable targets: 66 original muscle-source polygons, two authored outer-hip regions, 41 bone zones and 28 joint zones. The pinned upstream source actually contains 22 slugs, including head, knees and separate soleus entries, rather than the estimate of 19. All 22 are covered. Source head/knee areas are explicitly named as regions. Rectus femoris, vastus medialis/lateralis and outer/medial hamstrings are named where the geometry separates them. The source's `abductors` polygons sit on the inner thigh; their displayed name is corrected to adductors, with separate authored outer-hip abductor zones. Front lower-leg polygons are labeled by the region shown rather than treating the whole shin as calf. Geometry remains verbatim for all 66 source polygons; the posterior view extends to 2200 to include the source's soleus tips.

### Anatomy credits and sources

- **react-body-highlighter**, © 2020 GV79 / giavinh79, MIT. Extracted only `src/assets/index.ts` polygon coordinates and slug metadata at commit `28035c2c11d49038026e5c7e038c623f331edb60`: [source](https://github.com/giavinh79/react-body-highlighter/tree/28035c2c11d49038026e5c7e038c623f331edb60). No React or runtime dependency included. Its README credits [react-native-body-highlighter](https://github.com/HichamELBSI/react-native-body-highlighter), also MIT; both notices are reproduced below.
- **LadyofHats (Mariana Ruiz Villarreal)**, public domain: [Human skeleton front en.svg](https://commons.wikimedia.org/wiki/File:Human_skeleton_front_en.svg) and [Human skeleton back en.svg](https://commons.wikimedia.org/wiki/File:Human_skeleton_back_en.svg). Downloads: [front original](https://upload.wikimedia.org/wikipedia/commons/c/ca/Human_skeleton_front_en.svg), [back original](https://upload.wikimedia.org/wikipedia/commons/4/4e/Human_skeleton_back_en.svg). Only the skeleton groups are retained; text, outlined labels, callouts, background and metadata removed. Converted to grayscale; minor low-contrast shading removed, geometry optimized with SVGO at one decimal place. Original art and app-drawn zones share original skeleton coordinates; both views use the same map viewBox.
- **Mikael Häggström**, public-domain Gray's Anatomy collages: [Muscles anterior labeled](https://commons.wikimedia.org/wiki/File:Muscles_anterior_labeled.png) and [Muscle posterior labeled](https://commons.wikimedia.org/wiki/File:Muscle_posterior_labeled.png). Used for visual cross-checking of names and placement, not shipped. The posterior filename is singular `Muscle` on Commons.
- Overlay zones, plain-language functions and Movement Snapshot notes were authored for this app. Asset source links are documentation only; all runtime assets are bundled and precached. The SVG namespace identifier is an XML identifier, not a network resource.

| New file | Purpose / license | Bytes |
| --- | --- | ---: |
| anatomy.js | MIT polygon data; authored regions and copy | 38467 |
| anatomy-ui.js | Authored vanilla JS reference controller | 4068 |
| img/anatomy-front.svg | LadyofHats; public domain, adapted | 107128 |
| img/anatomy-back.svg | LadyofHats; public domain, adapted | 106368 |
| test_anatomy.py | Development-only acceptance; not deployed | 10630 |

Total added runtime weight, including HTML/CSS/SW growth: **260,072 bytes** (below 400,000-byte target and 600,000-byte cap). Documentation and development tests are excluded from runtime weight.

### Stage 4 checkpoint diagram sources

- **Checkpoint model:** the NASM overhead squat assessment checkpoint model (feet, knees, LPHC, shoulders, head), extended to the other five Movement Snapshot moves. NASM is named here as the content model only; it is not a credential claim, and no NASM material is reproduced.
- **Quick-win fixes:** *Elite Consultation System* (Robin Winters / Live Fit), Stage 4 — the working draft this app is built from.
- **Diagrams:** original schematic line figures drawn for this app, bundled in `diagrams.js`; no external artwork or runtime references. The numbered markers on each diagram key to the fault list on the same card.

| New file | Purpose / license | Bytes |
| --- | --- | ---: |
| diagrams.js | Authored checkpoint data, SVG figures and fault copy | 17155 |
| diagrams-ui.js | Authored vanilla JS card controller | 5644 |


### MIT notices

react-body-highlighter:

```text
MIT License

Copyright (c) 2020 GV79

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

Upstream react-native-body-highlighter:

```text
MIT License

Copyright (c) 2022 ELABBASSI Hicham

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

### Anatomy acceptance

Run `python3 app/test_app.py`, `python3 app/test_mobile.py`, and `python3 app/test_anatomy.py` from the parent workdir with Playwright installed into `.v2-work/vendor` and Chromium/WebKit into `.v2-work/browsers`, as for v2. Both original test files remain byte-for-byte unchanged. The v2 cache assertion remains satisfied by the explicit upgrade comment in `sw.js`; the new suite asserts the active cache is v3. Use `ANATOMY_BASE_URL=https://robinwinters.github.io/fc-guide-cc5b003b48/ python3 app/test_anatomy.py` to repeat the browser checks directly against Pages. Source checks always inspect canonical `app/` files. Browser tests cover all targets and six views at both 320px/390px in both engines, state/storage isolation across all 58 screens, touch/keyboard/list selection, privacy, offline reload, cache membership, CSP and external requests. Screenshot capture preserves caret styling to avoid Playwright's injected inline stylesheet under the strict CSP.

## V5 changes

- **Home navigation.** A persistent **Home** button sits in the header on every screen except the start screen itself. One tap returns to the start screen from anywhere, including mid-consultation, the Stage 4 movement screens and the summary. Going home never clears the record: answers and stage timers stay saved under the same `live-fit-fc-v1` key.
- **Quick-tap answers.** Consultation fields that used to need typing now carry pre-loaded option chips (the `CHIPS` table in `app.js`): goals, history, obstacles, health screen items, agreed frequency and commitment window, per-move Movement Snapshot observations, pain flags, milestone and behaviour targets, if-then starters, schedule, accountability, support, package, terms, concerns and next steps. Chips write through the field's own input event, so they land in the same saved record and the same summary text as typed answers. Set-mode chips replace a value, list-mode chips toggle items in a list, add-mode chips append a phrase once. Every chipped field keeps its free-text box for anything the chips do not cover; no field was removed and the summary builder is unchanged.
- **Anatomy depth.** The Anatomy detail is now a styled card: layer/view tags, the part name and one-line function, then **What it does** (a plain-language description), **What clients often feel**, **What to look for** during the consultation and Movement Snapshot, the linked Movement Snapshot checks as tags, and the original FC note. Depth content (`ANATOMY_INFO` in `anatomy.js`) is keyed by part slug and covers all 137 tappable parts across muscles, bones and joints, authored for this app in plain work-facing language. The map sits on a shaded panel; the selected part highlights in Live Fit orange with a glow, and bones/joints zones shade on selection. Front/back and Muscles/Bones/Joints toggles are unchanged, as is the geometry (the frozen upstream polygon hash still passes).
- Service worker cache: `live-fit-fc-static-v5`. Acceptance adds `app/test_v5.py` (home presence on all screens, chip writes to record + summary, anatomy depth rendering for a sample across all three layers, and a source check that every one of the 137 parts has full depth content). The frozen-file digests in `test_anatomy.py` / `test_diagrams.py` were advanced for the files v5 legitimately changes (`app.js`, `anatomy.js`, `anatomy-ui.js`); `content.js` and the summary builder remain byte-identical.

## V6 changes — Anatomy overhaul

The Anatomy reference was rebuilt against the 2026-12-04 audit (`../ANATOMY-AUDIT-2026-12-04.md`). The v3/v5 sections above describe the earlier geometry; this section governs the current build.

- **Real per-part outlines, all three layers.** Every selectable part is now an authored polygon that traces the part's own shape — the old bones/joints ellipse zones are gone. Muscles render over an authored body silhouette (`ANATOMY_SILHOUETTE` in `anatomy.js`) so the figure reads as a body; bones and joints render over the same LadyofHats public-domain skeleton underlay as before. The muscle polygons retained from react-body-highlighter (MIT, credited above) are unchanged; all other outlines were authored for this app over those underlays, including the rotator cuff individually, trapezius in three parts, skull bones individually, spine segments, pelvis parts, and split hand/foot bones.
- **Expanded coverage.** Unique parts (left/right instances counted once): **muscles 62, bones 33, joints 25** — 115 unique parts and **315 selectable targets**, up from 47 unique parts / 137 targets. Every part has a full `ANATOMY_INFO` entry (description, what clients feel, what to look for, linked checks) in the same plain work-facing style, written fresh for this app.
- **Labels.** The selected part is always named on the diagram; the **Labels** toggle shows every part's name on the diagram.
- **Zoom and pan.** Pinch, drag, mouse wheel and the + / − / Reset buttons zoom and pan the diagram (viewBox-based, so it works the same offline).
- **Search and list.** A search box filters the alphabetical part list; the list remains a full alternative to tapping.
- **Tap targets.** Each part carries an invisible stroke-expanded hit area (pointer-events on the stroke only, so neighbours are never blocked); major parts measure at least 44px at default zoom and zoom covers the small ones.
- **Selection persists.** Switching front/back or layer keeps the same part selected when it exists in the new view; when it does not, the info card stays and is tagged "Not shown in this view".
- Service worker cache: `live-fit-fc-static-v6`. `app.js` and `content.js` are byte-identical to v5 (same localStorage key `live-fit-fc-v1`, same summary builder). Acceptance: `app/test_anatomy.py` was rewritten for the new geometry (per-layer unique counts, must-include checklist, INFO depth for every slug, all-polygon geometry digest, labels/search/zoom/persistence in Chromium and WebKit); `test_v5.py` and `test_diagrams.py` were carried forward with the cache name and the anatomy digests deliberately advanced for the new geometry.

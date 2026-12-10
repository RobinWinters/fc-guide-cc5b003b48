'use strict';
/* Mega Wizard v4 — radical simplification. 12 screens, one decision per screen,
   preset cards only. No pickers, no expanders, no advanced layer.
   Data: wizard-template.js (generated from ../wizard-template.json).
   Answers autosave under the wizard's own key (live-fit-mega-wizard-v1).
   Records saved by v1–v3 open safely: only v4 field ids are read back, the
   screen index is clamped into the 12-step flow, and the summary is built
   only from v4 fields — so health/medication answers from older records
   can never appear in it. */
const WKEY = WIZARD_TEMPLATE.storageKey;
const WSCREENS = WIZARD_TEMPLATE.screens;
const WALL_FIELDS = new Map();
for (const s of WSCREENS) for (const f of s.fields) WALL_FIELDS.set(f.id, f);
const $w = id => document.getElementById(id);
let wStorageBlocked = false;
let wState = loadWizard();

function blankWizard() { return {version: 1, screen: 0, answers: {}}; }
function loadWizard() {
  const fresh = blankWizard();
  try {
    const raw = localStorage.getItem(WKEY);
    if (!raw) return fresh;
    const saved = JSON.parse(raw);
    if (!saved || saved.version !== 1 || !Number.isInteger(saved.screen) ||
        saved.screen < 0 || !saved.answers || typeof saved.answers !== 'object') {
      throw Error('Invalid record');
    }
    fresh.screen = Math.min(saved.screen, WSCREENS.length - 1);
    for (const [key, value] of Object.entries(saved.answers)) {
      if (WALL_FIELDS.has(key)) fresh.answers[key] = value;
    }
  } catch (error) {
    wStorageBlocked = true;
  }
  return fresh;
}
function saveWizard() {
  if (wStorageBlocked) {
    $w('w-save').textContent = 'Not saved — storage unavailable';
    return false;
  }
  try {
    localStorage.setItem(WKEY, JSON.stringify(wState));
    $w('w-save').textContent = 'Saved on this device';
    return true;
  } catch (error) {
    $w('w-save').textContent = 'Not saved — storage full or unavailable';
    return false;
  }
}
function wNode(tag, text, className) {
  const el = document.createElement(tag);
  if (text !== undefined) el.textContent = text;
  if (className) el.className = className;
  return el;
}
function formatValue(field, value) {
  if (!field || value === undefined || value === null || value === '') return '';
  if (Array.isArray(value)) return value.join('; ');
  if (typeof value === 'object') {
    if (field.type === 'pattern-grid') {
      return field.patterns.map(p => value[p] ? `${p}: ${value[p]}` : null).filter(Boolean).join(' · ');
    }
    return '';
  }
  return String(value) + (field.unit && field.type === 'numeric' ? ' ' + field.unit : '');
}
function safetyFlagged(answers) {
  return answers.parqAny === 'Yes — one or more' ||
    answers.consentAssess === 'Not given — conversation only';
}
function safetyHoldReasons(answers) {
  const reasons = [];
  if (answers.consentAssess === 'Not given — conversation only') {
    reasons.push('Consent not given — conversation only. Do not assess or train.');
  }
  if (answers.parqAny === 'Yes — one or more') {
    reasons.push('STOP — do not assess or train. Follow gym policy and get clearance before training. You may continue recording facts only.');
  }
  return reasons;
}
function buildWizardSummary(template, answers) {
  const byId = new Map();
  for (const s of template.screens) for (const f of s.fields) byId.set(f.id, f);
  const val = id => formatValue(byId.get(id), answers[id]) || 'Not recorded';
  const lines = [
    `Subject: Your consultation summary — ${val('clientName')}`,
    `Consultation date: ${val('consultDate')}\nTrainer: Robin Winters, Live Fit Gym`,
  ];
  if (safetyFlagged(answers)) {
    lines.push('Safety flag:\nClearance needed before training — a readiness item was flagged today. Follow gym policy. (No health detail is included in this summary.)');
  }
  for (const sec of template.summarySections) {
    const body = sec.fields.map(id => {
      const f = byId.get(id);
      const v = formatValue(f, answers[id]);
      return v ? `${f.label.replace(/[“”]/g, '"')}: ${v}` : null;
    }).filter(Boolean);
    lines.push(`${sec.heading}:\n${body.length ? body.join('\n') : 'Not recorded'}`);
  }
  if (answers.daysPerWeek) {
    lines.push(`Training days: ${answers.daysPerWeek} a week, as agreed today. First sessions are booked from that pattern.`);
  }
  lines.push('— Robin');
  return lines.join('\n\n');
}
/* --- Suggestions: tier / focus / mobility arrive pre-selected; Robin confirms or changes. --- */
function snapshotCounts(answers) {
  const snap = answers.movementSnapshot && typeof answers.movementSnapshot === 'object'
    ? answers.movementSnapshot : {};
  let needs = 0, pain = 0;
  for (const v of Object.values(snap)) {
    if (v === 'Needs work') needs++;
    if (v === 'Pain') pain++;
  }
  return {snap, needs, pain};
}
function suggestTier(answers) {
  const {needs, pain} = snapshotCounts(answers);
  const exp = String(answers.histTrainingAge || '');
  let idx;
  if (pain > 0 || needs >= 3) idx = 0;
  else if (exp.startsWith('Advanced') && needs <= 1) idx = 2;
  else if (exp.startsWith('New')) idx = 0;
  else if (exp.startsWith('Some')) idx = 1;
  else idx = needs <= 1 ? 1 : 0;
  return WALL_FIELDS.get('tierStart').options[idx];
}
function suggestFocus(answers) {
  const {snap} = snapshotCounts(answers);
  const groups = [['Squat', 'Hinge'], ['Lunge', 'Carry'], ['Push', 'Pull']];
  for (let g = 0; g < groups.length; g++) {
    if (groups[g].some(p => snap[p] === 'Pain' || snap[p] === 'Needs work')) {
      return WALL_FIELDS.get('focusPattern').options[g];
    }
  }
  return WALL_FIELDS.get('focusPattern').options[3];
}
function suggestMobility(answers) {
  const {snap} = snapshotCounts(answers);
  const map = {Push: 1, Pull: 1, Squat: 0, Lunge: 3, Hinge: 2, Carry: 2};
  for (const p of ['Push', 'Squat', 'Lunge', 'Hinge', 'Pull', 'Carry']) {
    if (snap[p] === 'Pain' || snap[p] === 'Needs work') {
      return WALL_FIELDS.get('mobilityFocus').options[map[p]];
    }
  }
  return WALL_FIELDS.get('mobilityFocus').options[0];
}
function applySuggestions() {
  const a = wState.answers;
  if (!a.tierStart) a.tierStart = suggestTier(a);
  if (!a.focusPattern) a.focusPattern = suggestFocus(a);
  if (!a.mobilityFocus) a.mobilityFocus = suggestMobility(a);
}
/* --- Rendering: cards and inputs only. --- */
function cardButton(field, opt, active, onPick) {
  const b = wNode('button', undefined, 'w-card' + (active ? ' active' : ''));
  b.type = 'button';
  b.setAttribute('aria-pressed', String(active));
  const dash = opt.indexOf(' — ');
  if (dash > 0) {
    b.append(wNode('span', opt.slice(0, dash), 'w-card-title'));
    b.append(wNode('span', opt.slice(dash + 3), 'w-card-sub'));
  } else {
    b.append(wNode('span', opt, 'w-card-title'));
  }
  b.addEventListener('click', () => onPick(opt));
  return b;
}
function renderField(field) {
  const wrap = wNode('div', undefined, 'w-field');
  const label = wNode('label', field.label + (field.required ? ' *' : ''));
  label.htmlFor = 'w-' + field.id;
  wrap.append(label);
  const cur = wState.answers[field.id];
  const commit = v => { wState.answers[field.id] = v; saveWizard(); renderWizard(); };
  if (field.type === 'single' || field.type === 'scale') {
    const group = wNode('div', undefined, field.type === 'scale' ? 'w-scale' : 'w-cards');
    group.setAttribute('role', 'group');
    group.setAttribute('aria-label', field.label);
    for (const opt of field.options || []) {
      group.append(cardButton(field, opt, cur === opt, opt => commit(cur === opt ? '' : opt)));
    }
    wrap.append(group);
  } else if (field.type === 'multi') {
    const group = wNode('div', undefined, 'w-cards');
    group.setAttribute('role', 'group');
    group.setAttribute('aria-label', field.label);
    const arr = Array.isArray(cur) ? cur : [];
    for (const opt of field.options || []) {
      group.append(cardButton(field, opt, arr.includes(opt), opt => {
        commit(arr.includes(opt) ? arr.filter(x => x !== opt) : [...arr, opt]);
      }));
    }
    wrap.append(group);
  } else if (field.type === 'pattern-grid') {
    const snap = cur && typeof cur === 'object' ? cur : {};
    for (const pattern of field.patterns) {
      const row = wNode('div', undefined, 'w-pattern-row');
      row.append(wNode('span', pattern, 'w-pattern-name'));
      const group = wNode('div', undefined, 'w-pattern-states');
      group.setAttribute('role', 'group');
      group.setAttribute('aria-label', pattern);
      for (const state of field.states) {
        group.append(cardButton(field, state, snap[pattern] === state, () => {
          const next = {...snap};
          if (next[pattern] === state) delete next[pattern]; else next[pattern] = state;
          commit(next);
        }));
      }
      row.append(group);
      wrap.append(row);
    }
  } else {
    const input = wNode('input');
    input.type = field.type === 'numeric' ? 'number' : field.type === 'date' ? 'date' : 'text';
    if (field.type === 'numeric') input.inputMode = 'decimal';
    input.id = 'w-' + field.id;
    input.value = cur || '';
    input.addEventListener('input', () => { wState.answers[field.id] = input.value; saveWizard(); });
    wrap.append(input);
    if (field.unit) wrap.append(wNode('span', field.unit, 'w-unit'));
  }
  if (field.hint) wrap.append(wNode('p', field.hint, 'w-hint'));
  return wrap;
}
function fieldVisible(field) {
  if (field.id === 'parqWhich') return wState.answers.parqAny === 'Yes — one or more';
  return true;
}
function renderWizard(focus = false) {
  const total = WSCREENS.length;
  const screen = WSCREENS[wState.screen];
  const isPlan = screen.id === 'plan';
  if (screen.id === 'tier' || screen.id === 'warmup') applySuggestions();
  $w('w-section').textContent = screen.section;
  $w('w-step').textContent = `Step ${screen.n} of ${total}`;
  $w('w-progress').max = total;
  $w('w-progress').value = screen.n;
  const hero = $w('w-hero');
  if (screen.image) { hero.src = screen.image; hero.hidden = false; }
  else { hero.hidden = true; hero.removeAttribute('src'); }
  $w('w-title').textContent = screen.title;
  $w('w-purpose').textContent = screen.purpose;
  const holdReasons = safetyHoldReasons(wState.answers);
  $w('w-hold').hidden = !holdReasons.length;
  $w('w-hold').textContent = holdReasons.length ? '⚠ SAFETY HOLD — ' + holdReasons.join(' ') : '';
  const fieldsBox = $w('w-fields');
  fieldsBox.replaceChildren();
  for (const f of screen.fields) {
    if (fieldVisible(f)) fieldsBox.append(renderField(f));
  }
  $w('w-summary-box').hidden = !isPlan;
  if (isPlan) $w('w-summary').value = buildWizardSummary(WIZARD_TEMPLATE, wState.answers);
  $w('w-back').disabled = wState.screen === 0;
  $w('w-next').hidden = isPlan;
  if (holdReasons.length && !isPlan) $w('w-next').textContent = 'Continue recording →';
  $w('w-new').hidden = !(wState.screen === 0 || isPlan);
  if (focus) { window.scrollTo(0, 0); $w('w-title').focus({preventScroll: true}); }
}
function navigateWizard(delta) {
  wState.screen = Math.max(0, Math.min(WSCREENS.length - 1, wState.screen + delta));
  saveWizard(); renderWizard(true);
}
$w('w-back').addEventListener('click', () => navigateWizard(-1));
$w('w-next').addEventListener('click', () => navigateWizard(1));
$w('w-new').addEventListener('click', () => {
  if (!confirm('Start a new wizard record? This clears the current wizard answers from this browser only. The main consultation record is not touched.')) return;
  try { localStorage.removeItem(WKEY); } catch (error) { /* warning shown by save */ }
  wState = blankWizard(); wStorageBlocked = false;
  saveWizard(); renderWizard(true);
});
$w('w-copy').addEventListener('click', async () => {
  const box = $w('w-summary');
  try {
    if (!navigator.clipboard || !window.isSecureContext) throw Error('Clipboard unavailable');
    await navigator.clipboard.writeText(box.value);
    $w('w-copy-status').textContent = 'Copied. Review before sharing.';
  } catch (error) {
    box.focus(); box.select();
    $w('w-copy-status').textContent = 'Text selected. Touch and hold, then choose Copy.';
  }
});
window.addEventListener('pagehide', () => saveWizard());
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') saveWizard(); });
renderWizard();
saveWizard();
if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol) && window.isSecureContext) {
  $w('w-offline').textContent = 'Preparing offline app files…';
  navigator.serviceWorker.register('./sw.js').then(() => navigator.serviceWorker.ready).then(() => {
    $w('w-offline').textContent = 'Ready for offline use.';
  }).catch(() => { $w('w-offline').textContent = 'Offline installation is unavailable here. The local app folder works without a connection.'; });
} else {
  $w('w-offline').textContent = 'Local-file mode works offline. Home Screen installation requires a secure web address.';
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {buildWizardSummary, formatValue, safetyHoldReasons, safetyFlagged, suggestTier, suggestFocus};
}

'use strict';
/* Mega Wizard — additive module for the Live Fit consultation app.
   Data comes from wizard-template.js (generated from ../wizard-template.json).
   Answers autosave to localStorage under the wizard's OWN key; the existing
   consultation key (live-fit-fc-v1) is never read or written here. */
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
        saved.screen < 0 || saved.screen > WSCREENS.length || !saved.answers ||
        typeof saved.answers !== 'object') throw Error('Invalid record');
    fresh.screen = saved.screen;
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
    $w('w-save').textContent = 'Not saved — storage unavailable or record unreadable';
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
  if (value === undefined || value === null || value === '') return '';
  if (Array.isArray(value)) return value.join('; ');
  if (typeof value === 'object') {
    const parts = [];
    if (value.L) parts.push(`Left: ${value.L}${field.unit ? ' ' + field.unit : ''}`);
    if (value.R) parts.push(`Right: ${value.R}${field.unit ? ' ' + field.unit : ''}`);
    return parts.join(' · ');
  }
  return String(value) + (field.unit && field.type === 'numeric' ? ' ' + field.unit : '');
}
function buildWizardSummary(template, answers) {
  const byId = new Map();
  for (const s of template.screens) for (const f of s.fields) byId.set(f.id, f);
  const val = id => formatValue(byId.get(id), answers[id]) || 'Not recorded';
  const trainer = answers.trainerName ? String(answers.trainerName) : 'Robin Winters';
  const lines = [
    `Subject: Your consultation summary — ${val('clientName')}`,
    `Consultation date: ${val('consultDate')}\nTrainer: ${trainer}, Live Fit Gym`,
  ];
  for (const sec of template.summarySections) {
    const body = sec.fields.map(id => {
      const f = byId.get(id);
      const v = formatValue(f, answers[id]);
      return v ? `${f.label.replace(/[“”]/g, '"')}: ${v}` : null;
    }).filter(Boolean);
    lines.push(`${sec.heading}:\n${body.length ? body.join('\n') : 'Not recorded'}`);
  }
  lines.push('— Robin');
  return lines.join('\n\n');
}
function chipGroup(field, current, onPick) {
  const wrap = wNode('div', undefined, 'w-chips');
  wrap.setAttribute('role', 'group');
  wrap.setAttribute('aria-label', field.label);
  for (const opt of field.options || []) {
    const active = field.type === 'multi'
      ? Array.isArray(current) && current.includes(opt)
      : current === opt;
    const b = wNode('button', opt, 'w-chip' + (active ? ' active' : ''));
    b.type = 'button';
    b.setAttribute('aria-pressed', String(active));
    b.addEventListener('click', () => onPick(opt));
    wrap.append(b);
  }
  return wrap;
}
function renderField(field) {
  const wrap = wNode('div', undefined, 'w-field');
  const label = wNode('label', field.label + (field.required ? ' *' : ''));
  label.htmlFor = 'w-' + field.id;
  wrap.append(label);
  const cur = wState.answers[field.id];
  const commit = v => { wState.answers[field.id] = v; saveWizard(); renderWizard(); };
  if (field.type === 'single' || field.type === 'scale') {
    wrap.append(chipGroup(field, cur || '', opt => commit(cur === opt ? '' : opt)));
  } else if (field.type === 'multi') {
    const arr = Array.isArray(cur) ? cur : [];
    // "None / Not tested / Not observed" options are exclusive by construction.
    const isNoneOpt = o => /^None\b/.test(o) || o.startsWith('Not tested') || o.startsWith('Not observed');
    wrap.append(chipGroup(field, arr, opt => {
      let next;
      if (isNoneOpt(opt)) next = arr.includes(opt) ? [] : [opt];
      else if (arr.includes(opt)) next = arr.filter(x => x !== opt);
      else next = [...arr.filter(x => !isNoneOpt(x)), opt];
      commit(next);
    }));
  } else if (field.type === 'lr' || field.type === 'lr-numeric') {
    for (const side of ['L', 'R']) {
      const row = wNode('div', undefined, 'w-lr-row');
      row.append(wNode('span', side === 'L' ? 'Left' : 'Right', 'w-lr-side'));
      const sideVal = (cur && typeof cur === 'object' ? cur[side] : '') || '';
      if (field.type === 'lr') {
        row.append(chipGroup(field, sideVal, opt => {
          const base = (cur && typeof cur === 'object') ? {...cur} : {};
          base[side] = base[side] === opt ? '' : opt;
          commit(base);
        }));
      } else {
        const input = wNode('input');
        input.type = 'number'; input.inputMode = 'decimal';
        input.id = `w-${field.id}-${side}`; input.value = sideVal;
        input.setAttribute('aria-label', `${field.label} — ${side === 'L' ? 'Left' : 'Right'}`);
        input.addEventListener('input', () => {
          const base = (wState.answers[field.id] && typeof wState.answers[field.id] === 'object')
            ? {...wState.answers[field.id]} : {};
          base[side] = input.value;
          wState.answers[field.id] = base; saveWizard();
        });
        row.append(input);
        if (field.unit) row.append(wNode('span', field.unit, 'w-unit'));
      }
      wrap.append(row);
    }
  } else if (field.type === 'textarea') {
    const input = wNode('textarea');
    input.rows = 3; input.id = 'w-' + field.id; input.value = cur || '';
    input.addEventListener('input', () => { wState.answers[field.id] = input.value; saveWizard(); });
    wrap.append(input);
  } else {
    const input = wNode('input');
    input.type = field.type === 'numeric' ? 'number' : field.type === 'date' ? 'date' : 'text';
    if (field.type === 'numeric') input.inputMode = 'decimal';
    input.id = 'w-' + field.id; input.value = cur || '';
    input.addEventListener('input', () => { wState.answers[field.id] = input.value; saveWizard(); });
    wrap.append(input);
    if (field.unit) wrap.append(wNode('span', field.unit, 'w-unit'));
  }
  if (field.hint) wrap.append(wNode('p', field.hint, 'w-hint'));
  if (field.skip) wrap.append(wNode('p', 'Skip: ' + field.skip, 'w-hint'));
  const answered = cur !== undefined && cur !== '' && !(Array.isArray(cur) && !cur.length) &&
    !(typeof cur === 'object' && cur !== null && !Array.isArray(cur) && !cur.L && !cur.R);
  if (field.redFlag && redFlagTriggered(field, cur, answered)) {
    wrap.append(wNode('p', '⚠ ' + field.redFlag, 'w-redflag'));
  }
  return wrap;
}
function redFlagTriggered(field, cur, answered) {
  if (!field.redFlagOn) return answered;
  if (field.redFlagOn.includes('ANY_ANSWER')) return answered;
  if (field.redFlagOn.includes('ANY_NON_NONE')) {
    return Array.isArray(cur) && cur.some(o => !/^None\b/.test(o));
  }
  if (Array.isArray(cur)) return cur.some(o => field.redFlagOn.includes(o));
  if (cur && typeof cur === 'object') return Object.values(cur).some(v => field.redFlagOn.includes(v));
  return field.redFlagOn.includes(cur);
}
function safetyHoldReasons(answers) {
  const reasons = [];
  if (answers.consentAssess === 'Not given — conversation only') {
    reasons.push('Consent not given — conversation only. Do not assess or train.');
  }
  if (answers.parqAction === 'Hold — clearance requested per gym policy') {
    reasons.push('Readiness hold recorded — clearance requested per gym policy.');
  }
  if (answers.hhClearance === 'Required and missing — hold training') {
    reasons.push('Medical clearance required and missing — hold training until it is on file.');
  }
  if (typeof answers.rfAction === 'string' && (answers.rfAction.startsWith('Hold') || answers.rfAction.startsWith('Refer') || answers.rfAction.startsWith('Stop session'))) {
    reasons.push(`Red-flag action recorded: ${answers.rfAction}. Complete it before training.`);
  }
  return reasons;
}
function renderWizard(focus = false) {
  const total = WSCREENS.length;
  const isSummary = wState.screen >= total;
  const screen = isSummary ? null : WSCREENS[wState.screen];
  $w('w-section').textContent = isSummary ? 'MEGA WIZARD / COMPLETE' : screen.section.toUpperCase();
  $w('w-step').textContent = isSummary ? 'Summary' : `Screen ${screen.n} of ${total}`;
  $w('w-progress').max = total + 1;
  $w('w-progress').value = wState.screen + 1;
  $w('w-title').textContent = isSummary ? 'Your consultation summary' : screen.title;
  $w('w-purpose').textContent = isSummary
    ? 'Generated from the recorded answers, in the Client Report (Report A) structure. Health and medication notes are excluded. Review before sharing — copying does not send anything.'
    : screen.purpose;
  const holdReasons = safetyHoldReasons(wState.answers);
  $w('w-hold').hidden = !holdReasons.length;
  $w('w-hold').textContent = holdReasons.length ? '⚠ SAFETY HOLD — ' + holdReasons.join(' ') : '';
  $w('w-jump').value = String(wState.screen);
  const fieldsBox = $w('w-fields');
  fieldsBox.replaceChildren();
  if (!isSummary) for (const f of screen.fields) fieldsBox.append(renderField(f));
  $w('w-summary-box').hidden = !isSummary;
  if (isSummary) {
    $w('w-summary').value = buildWizardSummary(WIZARD_TEMPLATE, wState.answers);
    const missing = [];
    for (const s of WSCREENS) for (const f of s.fields) {
      if (!f.required) continue;
      const v = wState.answers[f.id];
      if (v === undefined || v === '' || (Array.isArray(v) && !v.length)) missing.push(f.label);
    }
    $w('w-gaps').textContent = missing.length
      ? `${missing.length} required answer(s) not recorded. Use Back to complete them, or record a skip reason in the relevant notes field.`
      : 'All required answers are recorded.';
  }
  $w('w-back').disabled = wState.screen === 0;
  $w('w-next').hidden = isSummary;
  $w('w-next').textContent = wState.screen === total - 1 ? 'Finish → Summary' : 'Continue →';
  $w('w-new').hidden = !(wState.screen === 0 || isSummary);
  if (focus) { window.scrollTo(0, 0); $w('w-title').focus({preventScroll: true}); }
}
function navigateWizard(delta) {
  wState.screen = Math.max(0, Math.min(WSCREENS.length, wState.screen + delta));
  saveWizard(); renderWizard(true);
}
for (let i = 0; i <= WSCREENS.length; i++) {
  const opt = document.createElement('option');
  opt.value = String(i);
  opt.textContent = i < WSCREENS.length ? `${WSCREENS[i].n}. ${WSCREENS[i].title}` : 'Summary';
  $w('w-jump').append(opt);
}
$w('w-jump').addEventListener('change', () => {
  wState.screen = Number($w('w-jump').value);
  saveWizard(); renderWizard(true);
});
$w('w-back').addEventListener('click', () => navigateWizard(-1));
$w('w-next').addEventListener('click', () => navigateWizard(1));
$w('w-new').addEventListener('click', () => {
  if (!confirm('Start a new Mega Wizard record? This clears the current wizard answers from this browser only. The main consultation record is not touched.')) return;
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
    $w('w-offline').textContent = 'App files are ready for offline use in this browser.';
  }).catch(() => { $w('w-offline').textContent = 'Offline installation is unavailable here. The local app folder works without a connection.'; });
} else {
  $w('w-offline').textContent = 'Local-file mode works offline. Home Screen installation requires a secure web address.';
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {buildWizardSummary, formatValue, safetyHoldReasons, redFlagTriggered};
}

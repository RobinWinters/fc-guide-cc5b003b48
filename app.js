'use strict';
const KEY = 'live-fit-fc-v1';
const $ = id => document.getElementById(id);
const allFields = new Map();
for (const stage of STAGES) for (const field of stage.fields) {
  if (!allFields.has(field.id)) allFields.set(field.id, field);
}
let storageBlocked = false;
let storageMessage = '';
const blankState = () => ({version: 1, stage: 0, screen: 0, answers: {}, timers: STAGES.map(() => ({elapsed: 0, started: null}))});
function load() {
  const fresh = blankState();
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return fresh;
    const saved = JSON.parse(raw);
    if (!saved || saved.version !== 1 || !Number.isInteger(saved.stage) || saved.stage < 0 || saved.stage >= STAGES.length || !saved.answers || typeof saved.answers !== 'object' || !Array.isArray(saved.timers) || saved.timers.length !== 8) throw Error('Invalid record');
    fresh.stage = saved.stage;
    fresh.screen = Number.isInteger(saved.screen) && saved.screen >= 0 && saved.screen < FLOW.length
      ? saved.screen : FLOW.findIndex(screen => screen.stage === saved.stage);
    for (const [key, value] of Object.entries(saved.answers)) {
      const field = allFields.get(key);
      if (!field || typeof value !== 'string') continue;
      if (field.type === 'select' && value !== '' && !field.options.includes(value)) continue;
      fresh.answers[key] = value;
    }
    fresh.timers = saved.timers.map((timer, index) => {
      if (!timer || !Number.isFinite(timer.elapsed) || timer.elapsed < 0 || !(timer.started === null || (Number.isFinite(timer.started) && timer.started > 0))) throw Error('Invalid timer');
      return {elapsed: timer.elapsed, started: index === fresh.stage ? timer.started : null};
    });
  } catch (error) {
    storageBlocked = true;
    storageMessage = 'The saved consultation could not be read. It has not been overwritten. Reload to retry, or choose New consultation to clear it. New answers cannot be saved yet.';
  }
  return fresh;
}
let state = load();
function showStorageWarning(message) {
  $('storage-warning').textContent = message;
  $('storage-warning').hidden = !message;
}
function save() {
  if (storageBlocked) {
    $('save-status').textContent = 'Not saved';
    showStorageWarning(storageMessage);
    return false;
  }
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
    $('save-status').textContent = 'Saved on this device';
    showStorageWarning('');
    return true;
  } catch (error) {
    $('save-status').textContent = 'Not saved';
    showStorageWarning('Saving is unavailable in this browser or storage is full. Keep this page open and copy the summary before leaving.');
    return false;
  }
}
function node(tag, text, className) {
  const element = document.createElement(tag);
  if (text !== undefined) element.textContent = text;
  if (className) element.className = className;
  return element;
}
function renderBlocks(container, blocks) {
  for (const block of blocks) {
    const card = node('div', undefined, 'script-card');
    card.append(node('h2', block.title));
    // Plain text only. Client answers never become HTML.
    card.append(node(block.kind === 'quote' ? 'blockquote' : 'p', block.text));
    if (block.kind === 'editorial') card.append(node('p', 'App recording note', 'source-note'));
    container.append(card);
  }
}
function renderFields() {
  $('fields').replaceChildren();
  for (const id of FLOW[state.screen].fields) {
    const field = allFields.get(id);
    const wrapper = node('div', undefined, 'field');
    const label = node('label', field.label);
    label.htmlFor = field.id;
    let input;
    if (field.type === 'textarea') {
      input = node('textarea');
      input.rows = 4;
    } else if (field.type === 'select') {
      input = node('select');
      const empty = node('option', 'Not recorded');
      empty.value = '';
      input.append(empty);
      for (const choice of field.options) {
        const option = node('option', choice);
        option.value = choice;
        input.append(option);
      }
    } else {
      input = node('input');
      input.type = field.type;
    }
    input.id = input.name = field.id;
    input.value = state.answers[field.id] || '';
    input.autocomplete = 'off';
    wrapper.append(label, input);
    if (field.hint) {
      const hint = node('p', field.hint, 'hint');
      hint.id = field.id + '-hint';
      input.setAttribute('aria-describedby', hint.id);
      wrapper.append(hint);
    }
    $('fields').append(wrapper);
  }
}
function elapsed(index = state.stage) {
  const timer = state.timers[index];
  return timer.elapsed + (timer.started === null ? 0 : Math.max(0, Date.now() - timer.started));
}
function pause(index = state.stage) {
  const timer = state.timers[index];
  timer.elapsed = elapsed(index);
  timer.started = null;
}
function clockFormat(ms) {
  const total = Math.floor(Math.max(0, ms) / 1000);
  return `${String(Math.floor(total / 60)).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`;
}
function renderTimer() {
  const ms = elapsed();
  const budget = STAGES[state.stage].minutes;
  $('timer').textContent = clockFormat(ms);
  $('timer-toggle').textContent = state.timers[state.stage].started === null ? 'Start' : 'Pause';
  $('timer-toggle').setAttribute('aria-label', `${$('timer-toggle').textContent} stage timer`);
  $('remaining').textContent = budget === null ? 'Same-evening work' : ms <= budget * 60000 ? `${clockFormat(budget * 60000 - ms)} remaining` : `${clockFormat(ms - budget * 60000)} over budget`;
}
const value = key => (state.answers[key] || '').trim() || 'Not recorded';
function readableDate(key) {
  const raw = state.answers[key];
  if (!raw) return 'Not recorded';
  const [date, time] = raw.split('T');
  const parts = date.split('-').map(Number);
  if (parts.length !== 3 || parts.some(n => !Number.isFinite(n))) return raw;
  const result = new Date(parts[0], parts[1] - 1, parts[2]).toLocaleDateString('en-US', {year:'numeric', month:'short', day:'numeric'});
  return result + (time ? ` at ${time}` : '');
}
function makeSummary() {
  const decision = state.answers.decision;
  let next = value('nextStep');
  if (decision === 'Yes') next += `\nFirst booked session: ${readableDate('firstSession')}.`;
  else if (state.answers.followupPermission === 'No follow-up requested') next += '\nNo follow-up requested.';
  else if (state.answers.followup) next += `\nAgreed follow-up: ${readableDate('followup')}.`;
  return [
    `Subject: Your consultation summary — ${value('name')}`,
    `Consultation date: ${readableDate('date')}\nTrainer: Robin, Live Fit Gym`,
    `Your goal, in your words:\n${value('goal')}`,
    `The date that matters:\n${value('trigger')} — ${readableDate('triggerDate')}`,
    `Your 90-day milestone:\n${value('milestone')}\nTarget date: ${readableDate('milestoneDate')}`,
    `What we found today:\n${value('findings')}`,
    `The plan I recommend:\n${value('program')}\nFrequency: ${value('frequency')}\nBlock length: ${value('window')}\nSchedule: ${value('schedule')}\nCheck-ins: ${value('accountability')}\nRe-tests: ${value('retests')}`,
    ...(state.answers.support ? [`Other included support:\n${value('support')}`] : []),
    ...(state.answers.rationale ? [`Why this plan:\n${value('rationale')}`] : []),
    `Your first two weeks:\n${value('behaviors')}\nIf-then plan 1: ${value('ifThen1')}\nIf-then plan 2: ${value('ifThen2')}\nBooked sessions: ${value('sessions')}`,
    `The investment:\nPackage: ${value('package')}\nPrice: ${value('price')}\nPayment terms and inclusions: ${value('terms')}`,
    `Decision: ${value('decision')}\nNext step:\n${next}`,
    '— Robin'
  ].join('\n\n');
}
function updateSummary() {
  if (FLOW[state.screen].type !== 'summary') return;
  $('summary').value = makeSummary();
  const required = ['name','date','goal','milestone','milestoneDate','findings','program','frequency','window','behaviors','ifThen1','ifThen2','package','price','terms','decision','nextStep'];
  if (state.answers.decision === 'Yes') required.push('firstSession','sessions');
  if (state.answers.decision === 'Undecided' && state.answers.followupPermission !== 'No follow-up requested') required.push('followup');
  const missing = required.filter(key => !(state.answers[key] || '').trim());
  $('summary-gaps').textContent = missing.length ? `${missing.length} core answer${missing.length === 1 ? '' : 's'} not recorded. Review the marked fields in the draft.` : 'Core summary fields are filled. Review the wording and dates before sharing.';
}
function render(focus = false) {
  const screen = FLOW[state.screen];
  const stage = screen.stage === null ? null : STAGES[screen.stage];
  const hero = screen.type === 'intro' || screen.type === 'start';
  document.body.classList.toggle('hero-screen', hero);
  $('step-label').textContent = `Step ${state.screen + 1} of ${FLOW.length}`;
  $('stage-label').textContent = stage ? stage.name : screen.type === 'start' ? 'LIVE FIT / CONSULTATION' : 'CONSULTATION / COMPLETE';
  $('progress').max = FLOW.length;
  $('progress').value = state.screen + 1;
  $('timer-card').hidden = !stage;
  $('hero-image').hidden = !hero;
  if (hero) $('hero-image').src = screen.image;
  $('stage-number').hidden = screen.type !== 'intro';
  $('stage-number').textContent = stage ? String(screen.stage + 1).padStart(2,'0') : '';
  $('stage-title').textContent = screen.type === 'start' ? 'A stronger\nstarting point.' : screen.type === 'intro' ? stage.name : screen.type === 'summary' ? 'The next chapter.' : '';
  $('stage-title').hidden = !hero && screen.type !== 'summary';
  $('stage-budget').hidden = screen.type !== 'intro';
  $('stage-budget').textContent = stage ? `${stage.minutes === null ? 'SAME EVENING' : stage.minutes + ' MINUTES'} / ${STAGE_PURPOSES[screen.stage]}` : '';
  $('start-content').hidden = screen.type !== 'start';
  $('prompts').replaceChildren();
  if (stage) renderBlocks($('prompts'), screen.blocks.map(i => stage.blocks[i]));
  $('prompts').className = hero ? 'intro-cues' : 'step-prompts';
  // Notes remain supporting coach cues; quotations lead their capture screen.
  [...$('prompts').children].forEach((card,i) => card.classList.toggle('coach-cue',stage.blocks[screen.blocks[i]].kind !== 'quote'));
  renderFields();
  $('summary-section').hidden = screen.type !== 'summary';
  $('back').disabled = state.screen === 0;
  $('next').hidden = screen.type === 'summary';
  $('next').textContent = screen.type === 'start' ? 'Begin consultation ↗' : screen.type === 'intro' ? 'Let’s begin →' : 'Continue →';
  $('new').hidden = screen.type !== 'start' && screen.type !== 'summary';
  $('copy-status').textContent = '';
  renderTimer(); updateSummary();
  $('stage').classList.remove('enter');
  void $('stage').offsetWidth;
  $('stage').classList.add('enter');
  if (focus) {
    window.scrollTo(0,0);
    const target = $('stage-title').hidden ? $('step-focus') : $('stage-title');
    target.focus({preventScroll:true});
  }
}
function navigate(delta) {
  const next = Math.max(0, Math.min(FLOW.length-1, state.screen + delta));
  const fromStage = FLOW[state.screen].stage;
  const toStage = FLOW[next].stage;
  if (fromStage !== toStage) {
    pause();
    if (toStage !== null) {
      state.stage = toStage;
      state.timers[toStage].started = Date.now();
    }
  }
  state.screen = next;
  save(); render(true);
}
$('answers').addEventListener('submit', event => { event.preventDefault(); navigate(1); });
$('answers').addEventListener('keydown', event => {
  if (event.key !== 'Enter' || event.isComposing || event.target.tagName === 'SELECT') return;
  if (event.target.tagName === 'TEXTAREA' && !(event.metaKey || event.ctrlKey)) return;
  event.preventDefault();
  const inputs = [...$('fields').querySelectorAll('input,textarea,select')];
  const next = inputs[inputs.indexOf(event.target)+1];
  if (next) next.focus(); else navigate(1);
});
$('answers').addEventListener('input', event => {
  const key = event.target.name;
  if (!allFields.has(key)) return;
  state.answers[key] = event.target.value;
  save();
  updateSummary();
  $('copy-status').textContent = '';
});
$('back').addEventListener('click', () => navigate(-1));
$('next').addEventListener('click', () => navigate(1));
$('timer-toggle').addEventListener('click', () => {
  if (state.timers[state.stage].started === null) state.timers[state.stage].started = Date.now();
  else pause();
  save(); renderTimer();
});
$('timer-reset').addEventListener('click', () => {
  state.timers[state.stage] = {elapsed:0,started:null};
  save(); renderTimer();
});
for (const card of OBJECTIONS) {
  const detail = node('details');
  detail.append(node('summary', card.title));
  const body = node('div');
  renderBlocks(body, card.blocks);
  detail.append(body);
  $('cards').append(detail);
}
$('help').addEventListener('click', () => $('objections').showModal());
$('close-help').addEventListener('click', () => $('objections').close());
$('new').addEventListener('click', () => $('reset-dialog').showModal());
$('cancel-reset').addEventListener('click', () => $('reset-dialog').close());
$('confirm-reset').addEventListener('click', () => {
  // Remove only this app's key; preserve unrelated localStorage.
  try {
    localStorage.removeItem(KEY);
  } catch (error) {
    $('reset-dialog').close();
    showStorageWarning('The saved consultation could not be cleared. No new consultation was started. Clear this site’s storage in browser settings before changing clients.');
    return;
  }
  state = blankState();
  storageBlocked = false;
  storageMessage = '';
  $('reset-dialog').close();
  for (const detail of $('cards').querySelectorAll('details')) detail.open = false;
  save(); render(true);
});
$('copy').addEventListener('click', async () => {
  const summary = $('summary');
  const text = summary.value;
  try {
    if (!navigator.clipboard || !window.isSecureContext) throw Error('Clipboard unavailable');
    await navigator.clipboard.writeText(text);
    $('copy-status').textContent = 'Copied. Review before sharing.';
  } catch (error) {
    summary.focus(); summary.select(); summary.setSelectionRange(0, text.length);
    let copied = false;
    try { copied = document.execCommand('copy'); } catch (ignored) { /* Manual selection remains available. */ }
    $('copy-status').textContent = copied ? 'Copied. Review before sharing.' : 'Text selected. Touch and hold, then choose Copy, or use your keyboard’s copy command.';
  }
});
window.addEventListener('pagehide', () => { pause(); save(); });
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') save(); });
window.addEventListener('storage', event => {
  if (event.key === KEY || event.key === null) {
    pause();
    storageBlocked = true;
    storageMessage = 'This consultation changed in another tab. Reload to use its latest version. Changes in this tab are not being saved.';
    save(); renderTimer();
  }
});
render();
// Probe storage once on startup, including private/file browsing restrictions.
save();
setInterval(renderTimer, 250);
if ('serviceWorker' in navigator && /^(https?:)$/.test(location.protocol) && window.isSecureContext) {
  $('offline-status').textContent = 'Preparing offline app files…';
  navigator.serviceWorker.register('./sw.js').then(() => navigator.serviceWorker.ready).then(() => {
    $('offline-status').textContent = 'App files are ready for offline use in this browser.';
  }).catch(() => { $('offline-status').textContent = 'Offline installation is unavailable here. The local app folder works without a connection.'; });
} else {
  $('offline-status').textContent = 'Local-file mode works offline. Home Screen installation requires a secure web address.';
}

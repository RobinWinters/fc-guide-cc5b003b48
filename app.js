'use strict';
const KEY = 'live-fit-fc-v1';
const $ = id => document.getElementById(id);
const allFields = new Map();
for (const stage of STAGES) for (const field of stage.fields) {
  if (!allFields.has(field.id)) allFields.set(field.id, field);
}
let storageBlocked = false;
let storageMessage = '';
const blankState = () => ({version: 1, stage: 0, screen: 0, resume: 0, answers: {}, timers: STAGES.map(() => ({elapsed: 0, started: null}))});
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
    fresh.resume = (Number.isInteger(saved && saved.resume) && saved.resume > 0 && saved.resume < FLOW.length)
      ? saved.resume : (fresh.screen > 0 ? fresh.screen : 0);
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
// Pre-loaded quick-tap answers. Chips write into the same answer record as
// typing does, through the field's own input element and its input event, so
// autosave, reload restore and the summary all see exactly the same text.
// mode 'set': one tap replaces the value (single-answer text fields).
// mode 'list': taps toggle items in a '; '-joined list.
// mode 'add': taps append a phrase to free text; a phrase already present is
// not added twice. Every chipped field keeps its normal text box for
// anything the chips do not cover.
const CHIPS = {
  goal:{mode:'add',options:['Lose weight and keep it off','Get stronger','Build muscle and tone up','Feel better day to day','Move without pain','Train for an event','Feel confident in my clothes','Keep up with my kids or grandkids']},
  history:{mode:'add',options:['Gym membership, stopped going','Personal trainer before','Group classes','Home workouts or videos','Sports background','Diets only, no training','Nothing structured yet','Stopped because of an injury']},
  obstacle:{mode:'add',options:['Time and schedule','Motivation and consistency','Work','Family demands','Pain or an injury','Not knowing what to do','The gym feels intimidating','Food and habits']},
  trigger:{mode:'add',options:["Doctor's advice or a health scare",'An upcoming event: wedding, trip or photos',"Clothes don't fit",'Tired of feeling like this','Saw a recent photo of myself','Keeping up with family','A fresh start']},
  healthNotes:{mode:'list',options:['Nothing reported','Lower back pain','Knee pain','Shoulder pain','Neck pain','Hip pain','Previous surgery','Heart or blood pressure','Diabetes','Asthma','Takes daily medication','Cleared by a doctor to train']},
  ten:{mode:'add',options:['More time','A clear plan','Someone holding me accountable','Less pain','Support at home','The cost sorted out','Proof that it works']},
  discoveryConfirmed:{mode:'add',options:['Confirmed as stated','Corrections added below','Client asked to revisit a point']},
  openNotes:{mode:'add',options:['No adjustments requested','Short on time today','Wants to skip measurements today']},
  inaction:{mode:'add',options:['Still avoiding the stairs','Another summer feeling like this','The number still going the wrong way','Less energy for the family','More aches and stiffness']},
  frequency:{mode:'set',options:['1x per week','2x per week','3x per week','2x coached + 1x on my own','3x coached + own training']},
  window:{mode:'set',options:['12 weeks','6 months','12 weeks to start, then review','Ongoing']},
  mechanism:{mode:'add',options:['Fixed session times in the calendar','Shorter sessions to start','Morning sessions before work','Check-ins between sessions','A home backup plan for busy weeks']},
  realityResponse:{mode:'add',options:['Accepted as stated','Wants to start smaller','Concerned about soreness','Concerned about time','Wants to reconsider the frequency']},
  squat:{mode:'add',options:['Heels stayed down','Heels lifted','Knees tracked over the toes','Knees caved in','Trunk leaned well forward','Arms dropped forward','Depth was limited','Smooth and controlled','Skipped']},
  hinge:{mode:'add',options:['Dowel stayed in contact','Back rounded','Weight drifted away from the legs','Felt it in the hamstrings and glutes','Felt it mostly in the back','Hips moved back well','Skipped']},
  split:{mode:'add',options:['Steady on both sides','Wobbly on the left','Wobbly on the right','Front knee tracked straight','Trunk stayed tall','Needed a hand support','Clear left-right difference','Skipped']},
  push:{mode:'add',options:['Full push-up, controlled','Elevated push-up used','Hips sagged','Elbows flared wide','Partial range only','Strong, even press','Skipped']},
  ankle:{mode:'add',options:['Left about 10 cm','Right about 10 cm','Left under 10 cm','Right under 10 cm','Heel lifted on the left','Heel lifted on the right','Even on both sides']},
  carry:{mode:'add',options:['Grip held the full time','Grip gave out early','Trunk stayed tall and straight','Leaned away from the weight','Steady, even steps','Uneven steps','Skipped']},
  painFlags:{mode:'list',options:['No pain reported','Pain reported, noted here','Stopped a check early','Skipped a check','Client declined a check']},
  quickWin:{mode:'add',options:['Cue given, re-test improved','Cue given, no change','Setup changed, re-test improved','No quick win this time']},
  findings:{mode:'add',options:['Ankle range limits squat depth','Single-leg control needs work','Hinge pattern needs coaching','Pressing strength is a good base','Grip and trunk strength are solid','A left-right difference to train']},
  milestone:{mode:'add',options:['Train 2x a week for 12 straight weeks','Lose 5 lb','Lose 10 lb','Deadlift bodyweight','10 full push-ups','Walk 30 minutes without stopping']},
  behaviors:{mode:'list',options:['Attend both booked sessions each week','A 10-minute walk after dinner','Protein at every meal','In bed by 10:30 pm','Gym clothes laid out the night before','Log food 5 days a week']},
  ifThen1:{mode:'add',options:['If work runs late, then I train at 7 am instead','If I miss a session, then I rebook in the same week','If I am too tired, then I still come and do the short version','If I eat out, then I pick the protein and vegetables first']},
  ifThen2:{mode:'add',options:['If work runs late, then I train at 7 am instead','If I miss a session, then I rebook in the same week','If I am too tired, then I still come and do the short version','If I eat out, then I pick the protein and vegetables first']},
  goalConfirmation:{mode:'add',options:['Confirmed on read-back','Client adjusted the milestone','Client adjusted the timeline']},
  program:{mode:'add',options:['Strength foundations block','Fat-loss block','Mobility and strength block','Return-to-training block','12-week progressive program']},
  schedule:{mode:'list',options:['Mon and Thu','Tue and Fri','Mon, Wed and Fri','Weekday mornings','Weekday evenings','One weekend session']},
  accountability:{mode:'list',options:['Weekly check-in message','Day-3 check-in after session 1','Re-tests every 4 weeks','Day-30 review','A shared session log']},
  retests:{mode:'set',options:['Every 4 weeks','Week 4 and week 8','Day-30 and day-90 reviews']},
  support:{mode:'list',options:['Nutrition guidance','Sleep routine support','A home mobility routine','A step target between sessions']},
  rationale:{mode:'add',options:['Built around the goal they stated','Addresses the obstacle they named','Starts from the movement findings today','Fits the schedule they can actually keep']},
  prescriptionResponse:{mode:'add',options:['Agreed','Excited','Hesitant about the cost','Hesitant about the time','Wants changes']},
  package:{mode:'set',options:['12 sessions (1x a week, 12 weeks)','24 sessions (2x a week, 12 weeks)','36 sessions (3x a week, 12 weeks)','Monthly ongoing']},
  terms:{mode:'add',options:['Paid in full','Split payments per gym policy','Includes the program and check-ins','Includes re-tests every 4 weeks']},
  concern:{mode:'add',options:['Cost, the total','Cost, month to month','Needs to talk to a spouse or partner','Time','Wants to try on their own first','Needs time to think','No concern raised']},
  sessions:{mode:'add',options:['Booked in the room for the first two weeks','First session within 72 hours','First session within 7 days']},
  nextStep:{mode:'add',options:['First session booked','Summary sent tonight','Follow-up call agreed','Client decides by the follow-up date','No next step, client declined']},
  afterNotes:{mode:'add',options:['Summary sent the same evening','Follow-up scheduled','Baseline booked for session 1']}
};
function chipPressed(field, input, option) {
  const spec = CHIPS[field.id];
  const current = input.value.trim();
  if (spec.mode === 'set') return current === option;
  if (spec.mode === 'list') return current.split(';').map(part => part.trim()).includes(option);
  return current.includes(option);
}
function applyChip(field, input, option) {
  const spec = CHIPS[field.id];
  const current = input.value.trim();
  let next;
  if (spec.mode === 'set') {
    next = option;
  } else if (spec.mode === 'list') {
    const parts = current ? current.split(';').map(part => part.trim()).filter(Boolean) : [];
    const at = parts.indexOf(option);
    if (at >= 0) parts.splice(at, 1); else parts.push(option);
    next = parts.join('; ');
  } else {
    if (current.includes(option)) return;
    next = current ? `${current} ${option}` : option;
  }
  input.value = next;
  // Route through the field's own input event so the answer lands in the
  // same record, autosave and summary path as typed text.
  input.dispatchEvent(new Event('input', {bubbles: true}));
}
function renderChips(wrapper, field, input) {
  const spec = CHIPS[field.id];
  if (!spec) return;
  const box = node('div', undefined, 'chips');
  box.setAttribute('role', 'group');
  box.setAttribute('aria-label', `Quick answers for ${field.label}`);
  const caption = node('span', 'Quick tap', 'chips-label');
  box.append(caption);
  const buttons = [];
  for (const option of spec.options) {
    const chip = node('button', option, 'chip');
    chip.type = 'button';
    chip.setAttribute('aria-pressed', String(chipPressed(field, input, option)));
    chip.addEventListener('click', () => {
      applyChip(field, input, option);
      for (const peer of buttons) peer.setAttribute('aria-pressed', String(chipPressed(field, input, peer.textContent)));
    });
    buttons.push(chip);
    box.append(chip);
  }
  wrapper.append(box);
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
    renderChips(wrapper, field, input);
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
  $('resume').hidden = !(screen.type === 'start' && state.resume > 0);
  if (!$('resume').hidden) $('resume').textContent = `Resume consultation — step ${state.resume + 1} of ${FLOW.length}`;
  $('prompts').replaceChildren();
  if (stage) renderBlocks($('prompts'), screen.blocks.map(i => stage.blocks[i]));
  $('prompts').className = hero ? 'intro-cues' : 'step-prompts';
  // Notes remain supporting coach cues; quotations lead their capture screen.
  [...$('prompts').children].forEach((card,i) => card.classList.toggle('coach-cue',stage.blocks[screen.blocks[i]].kind !== 'quote'));
  renderFields();
  $('home').hidden = screen.type === 'start';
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
  if (next > 0) state.resume = next;
  save(); render(true);
}
$('answers').addEventListener('submit', event => { event.preventDefault(); navigate(1); });
$('answers').addEventListener('keydown', event => {
  if (event.key !== 'Enter' || event.isComposing || event.target.tagName === 'SELECT' || event.target.tagName === 'BUTTON') return;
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
$('home').addEventListener('click', () => {
  // Home never clears the record: answers and timers stay saved on device.
  if (state.screen === 0) { window.scrollTo(0, 0); return; }
  pause();
  state.screen = 0;
  save(); render(true);
});
$('resume').addEventListener('click', () => { if (state.screen === 0 && state.resume > 0) navigate(state.resume); });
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
window.FCGetConsultState = () => state;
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

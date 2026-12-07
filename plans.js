'use strict';
(function () {
  const view = document.getElementById('clients');
  if (!view || !window.FCDB) return;
  const $p = id => document.getElementById(id);
  const SETTINGS_KEY = 'live-fit-fc-settings';
  const TOP_FIELDS = ['frequency', 'split', 'progression', 'training_limit', 'sessions', 'review_date', 'human_review_required', 'warnings'];
  const SESSION_FIELDS = ['name', 'focus', 'scaling', 'progression_rule'];
  const MOVE_FIELDS = {
    squat: 'Overhead squat', hinge: 'Hip hinge', split: 'Split stance / reverse lunge',
    push: 'Push-up or elevated push', ankle: 'Ankle knee-to-wall', carry: 'Carry or grip hold',
    posture: 'Standing posture', singleleg: 'Single-leg balance / squat', gait: 'Gait / walking',
    shoulder: 'Shoulder flexion / overhead reach', rotation: 'Thoracic rotation / seated rotation',
    row: 'Row pattern / horizontal pull', plank: 'Plank / trunk endurance', hipmob: 'Hip mobility'
  };
  let context = null;
  let draftPlan = null;

  const trim = value => typeof value === 'string' ? value.trim() : '';
  const now = () => new Date().toISOString();
  const today = () => { const date = new Date(); return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`; };
  const makeId = () => crypto.randomUUID();

  function readSettings() {
    try {
      const raw = localStorage.getItem(SETTINGS_KEY);
      const value = raw ? JSON.parse(raw) : {};
      return {gatewayUrl: trim(value.gatewayUrl), gatewayToken: String(value.gatewayToken || '')};
    } catch (error) { return {gatewayUrl: '', gatewayToken: ''}; }
  }

  function answersFrom(consultation) {
    if (!consultation || typeof consultation !== 'object') return {};
    if (consultation.summary && typeof consultation.summary === 'object') {
      if (consultation.summary.answers && typeof consultation.summary.answers === 'object') return consultation.summary.answers;
      return consultation.summary;
    }
    if (consultation.answers && typeof consultation.answers === 'object') return consultation.answers;
    return consultation;
  }

  function cleanAssessment(item) {
    if (!item || typeof item !== 'object' || Array.isArray(item)) return null;
    const result = {};
    for (const key of ['move', 'fault_id', 'name', 'observed']) {
      const value = item[key];
      if (typeof value === 'string' && trim(value)) result[key] = trim(value);
      else if (key === 'fault_id' && Number.isFinite(value)) result[key] = value;
    }
    return Object.keys(result).length ? result : null;
  }

  function assessmentObservations(consultation, answers) {
    const explicit = consultation && (consultation.assessment_faults || consultation.assessmentFaults ||
      (consultation.summary && (consultation.summary.assessment_faults || consultation.summary.assessmentFaults)) ||
      answers.assessment_faults || answers.assessmentFaults);
    if (Array.isArray(explicit)) return explicit.map(cleanAssessment).filter(Boolean);
    return Object.entries(MOVE_FIELDS).map(([field, move]) => {
      const observed = trim(answers[field]);
      return observed ? {move, observed} : null;
    }).filter(Boolean);
  }

  function stopFlags(answers) {
    const raw = trim(answers.painFlags).toLowerCase();
    const flags = [];
    // Only generic constraint signals leave this field; its recorded text never does.
    if (/stop|stopped/.test(raw)) flags.push('reported stop during the movement snapshot');
    if (/declin/.test(raw)) flags.push('client declined part of the movement snapshot');
    if (/skip/.test(raw)) flags.push('client skipped part of the movement snapshot');
    if (/pain/.test(raw)) flags.push('reported pain signal during the movement snapshot');
    return flags;
  }

  function buildRequest(client, consultation) {
    const answers = answersFrom(consultation);
    const request = {
      client_id: client && client.id,
      consultation: {},
      assessment_faults: assessmentObservations(consultation, answers),
      constraints: {
        reported_stop_flags: stopFlags(answers),
        training_limit: trim(client && client.trainingLimit) || null,
        must_avoid_medical_claims: true
      }
    };
    for (const key of ['goal', 'milestone', 'frequency', 'window', 'program', 'schedule', 'support', 'rationale']) {
      const value = trim(answers[key]);
      if (value) request.consultation[key] = value;
    }
    if (!request.client_id) delete request.client_id;
    return request;
  }

  function buildPrompt(client, consultation) {
    const system = 'You are an experienced strength coach drafting a training plan for trainer review. Treat every assessment fault as observations, not diagnoses. Make no medical claims. Respect the client constraints and any reported stop flags. Output ONLY one JSON object matching the requested response schema, with no prose outside it.';
    const request = buildRequest(client, consultation);
    const user = 'Draft a plan from this saved consultation and assessment record. Keep the response within the allowlisted schema and keep human review required.\n\n' + JSON.stringify(request, null, 2);
    return {system, user};
  }
  window.FCBuildPlanPrompt = buildPrompt;

  function isObject(value) { return value !== null && typeof value === 'object' && !Array.isArray(value); }
  function typeError(errors, field, expected) { errors.push(`${field} must be ${expected}.`); }

  function validatePlan(value) {
    const errors = [];
    if (!isObject(value)) return {ok: false, errors: ['Plan must be a JSON object.']};
    for (const key of Object.keys(value)) if (!TOP_FIELDS.includes(key)) errors.push(`Unknown plan field: ${key}.`);

    const plan = {
      frequency: '', split: '', progression: [], training_limit: null, sessions: [],
      review_date: '', human_review_required: true, warnings: []
    };
    for (const key of ['frequency', 'split', 'review_date']) {
      if (value[key] === undefined) continue;
      if (typeof value[key] !== 'string') typeError(errors, key, 'a string');
      else plan[key] = value[key].trim();
    }
    if (value.training_limit !== undefined) {
      if (value.training_limit !== null && typeof value.training_limit !== 'string') typeError(errors, 'training_limit', 'a string or null');
      else plan.training_limit = value.training_limit === null ? null : value.training_limit.trim();
    }
    if (value.progression !== undefined) {
      if (!Array.isArray(value.progression) || value.progression.some(item => typeof item !== 'string')) typeError(errors, 'progression', 'an array of strings');
      else plan.progression = value.progression.map(item => item.trim());
    }
    if (value.warnings !== undefined) {
      if (!Array.isArray(value.warnings) || value.warnings.some(item => typeof item !== 'string')) typeError(errors, 'warnings', 'an array of strings');
      else plan.warnings = value.warnings.map(item => item.trim());
    }
    if (value.human_review_required !== undefined && typeof value.human_review_required !== 'boolean') typeError(errors, 'human_review_required', 'a boolean');
    if (value.sessions !== undefined) {
      if (!Array.isArray(value.sessions)) typeError(errors, 'sessions', 'an array');
      else {
        value.sessions.forEach((session, index) => {
          if (!isObject(session)) { errors.push(`sessions[${index}] must be an object.`); return; }
          for (const key of Object.keys(session)) if (!SESSION_FIELDS.includes(key)) errors.push(`Unknown session field: ${key}.`);
          for (const key of ['name', 'focus']) if (typeof session[key] !== 'string' || !trim(session[key])) errors.push(`sessions[${index}] requires ${key}.`);
          for (const key of ['scaling', 'progression_rule']) if (session[key] !== undefined && typeof session[key] !== 'string') typeError(errors, `sessions[${index}].${key}`, 'a string');
        });
        if (!value.sessions.length) errors.push('At least one session is required.');
        plan.sessions = value.sessions.map(session => ({name: trim(session.name), focus: trim(session.focus), scaling: trim(session.scaling), progression_rule: trim(session.progression_rule)}));
      }
    } else errors.push('At least one session is required.');
    return errors.length ? {ok: false, errors} : {ok: true, plan};
  }
  window.FCValidatePlan = validatePlan;

  function parsePlanText(raw) {
    let text = String(raw || '').trim();
    const match = text.match(/^```(?:json)?\s*([\s\S]*?)\s*```$/i);
    if (match) text = match[1].trim();
    try { return {value: JSON.parse(text)}; }
    catch (error) { return {errors: ['Plan response is not valid JSON.']}; }
  }

  function showErrors(errors, target = 'plan-validation-errors') { $p(target).textContent = errors && errors.length ? errors.join('\n') : ''; }
  function showGenerator() { $p('client-detail-view').hidden = true; $p('plan-generator-view').hidden = false; $p('plan-generator-heading').focus(); }
  function closeGenerator() { $p('plan-generator-view').hidden = true; $p('client-detail-view').hidden = false; showErrors([]); $p('plan-editor-errors').textContent = ''; refreshGenerateButton(); }
  function promptText() { return `SYSTEM:\n${context.prompt.system}\n\nUSER:\n${context.prompt.user}`; }

  function renderWarnings(warnings) {
    const box = $p('plan-warnings'); box.replaceChildren();
    for (const warning of warnings.length ? warnings : ['No additional warnings provided.']) {
      const line = document.createElement('p'); line.className = 'plan-warning'; line.textContent = warning; box.append(line);
    }
  }
  function openEditor(plan, source) {
    draftPlan = plan; context.source = source;
    $p('plan-fallback-panel').hidden = true; $p('plan-editor').hidden = false; $p('plan-state').textContent = 'Review the generated draft before saving.';
    $p('plan-frequency').value = plan.frequency; $p('plan-split').value = plan.split;
    $p('plan-progression').value = plan.progression.join('\n'); $p('plan-training-limit').value = plan.training_limit || '';
    $p('plan-review-date').value = plan.review_date || ''; renderWarnings(plan.warnings);
    const sessions = $p('plan-sessions'); sessions.replaceChildren();
    plan.sessions.forEach((session, index) => {
      const box = document.createElement('section'); box.className = 'plan-session';
      const heading = document.createElement('h5'); heading.textContent = `Session ${index + 1}`; box.append(heading);
      for (const [key, label, rows] of [['name', 'Name', 1], ['focus', 'Focus', 2], ['scaling', 'Scaling', 2], ['progression_rule', 'Progression rule', 2]]) {
        const labelNode = document.createElement('label'); labelNode.textContent = label;
        const input = document.createElement(rows > 1 ? 'textarea' : 'input'); input.name = key; input.rows = rows; input.value = session[key] || ''; labelNode.append(input); box.append(labelNode);
      }
      sessions.append(box);
    });
    $p('plan-frequency').focus();
  }

  function fallback() {
    $p('plan-editor').hidden = true; $p('plan-fallback-panel').hidden = false; $p('plan-prompt').value = promptText();
    $p('plan-state').textContent = 'AI route not configured. Use the copy-and-paste fallback.'; $p('pasted-plan').value = ''; showErrors([]);
  }

  async function callGateway() {
    const settings = readSettings();
    if (!settings.gatewayUrl) { fallback(); return; }
    $p('plan-state').textContent = 'Requesting a draft…'; $p('plan-fallback-panel').hidden = true; $p('plan-editor').hidden = true;
    try {
      const response = await fetch(settings.gatewayUrl, {method: 'POST', headers: {'Content-Type': 'text/plain;charset=utf-8'}, body: JSON.stringify({token: settings.gatewayToken, action: 'generate', system: context.prompt.system, user: context.prompt.user})});
      let result;
      try { result = await response.json(); } catch (error) { throw Error('Gateway response was unreadable.'); }
      if (result && result.ok === false && result.error === 'ai_not_configured') { fallback(); return; }
      if (!result || result.ok !== true || typeof result.content !== 'string') throw Error(String(result && result.error || 'Gateway request failed.'));
      const parsed = parsePlanText(result.content);
      if (parsed.errors) { fallback(); $p('plan-state').textContent = 'The gateway returned an invalid draft.'; showErrors(parsed.errors); return; }
      const checked = validatePlan(parsed.value);
      if (!checked.ok) { fallback(); $p('plan-state').textContent = 'The gateway returned an invalid draft.'; showErrors(checked.errors); return; }
      showGenerator(); openEditor(checked.plan, 'gateway');
    } catch (error) {
      $p('plan-state').textContent = String(error && error.message || 'Gateway request failed.');
      $p('plan-editor').hidden = true; $p('plan-fallback-panel').hidden = true;
    }
  }

  async function generate() {
    const clientId = $p('client-detail-view').dataset.clientId;
    if (!clientId) return;
    const [client, consultations] = await Promise.all([window.FCDB.get('clients', clientId), window.FCDB.byClient('consultations', clientId)]);
    if (!client || !consultations.length) { refreshGenerateButton(); return; }
    const consultation = consultations.sort((a, b) => String(b.date || b.createdAt || '').localeCompare(String(a.date || a.createdAt || '')))[0];
    context = {client, consultation, prompt: buildPrompt(client, consultation), source: ''};
    showGenerator();
    await callGateway();
  }

  async function usePasted() {
    const parsed = parsePlanText($p('pasted-plan').value);
    if (parsed.errors) { showErrors(parsed.errors); return; }
    const checked = validatePlan(parsed.value);
    if (!checked.ok) { showErrors(checked.errors); return; }
    openEditor(checked.plan, 'paste');
  }

  function readEditor() {
    return {
      frequency: trim($p('plan-frequency').value), split: trim($p('plan-split').value),
      progression: $p('plan-progression').value.split('\n').map(trim).filter(Boolean),
      training_limit: trim($p('plan-training-limit').value) || null, review_date: trim($p('plan-review-date').value),
      human_review_required: true, warnings: draftPlan ? draftPlan.warnings.slice() : [],
      sessions: [...document.querySelectorAll('#plan-sessions .plan-session')].map(section => {
        const values = {}; for (const key of SESSION_FIELDS) values[key] = trim(section.querySelector(`[name="${key}"]`).value); return values;
      })
    };
  }

  function planText(plan) {
    return [
      'Draft — review before use.', `Frequency: ${plan.frequency || 'Not recorded'}`, `Split: ${plan.split || 'Not recorded'}`,
      `Progression: ${plan.progression.join(' · ') || 'Not recorded'}`, `Training limit: ${plan.training_limit || 'Not recorded'}`,
      `Review date: ${plan.review_date || 'Not recorded'}`, ...plan.sessions.map((session, index) => `Session ${index + 1}: ${session.name} — ${session.focus}. ${session.scaling}. ${session.progression_rule}.`),
      ...(plan.warnings.length ? [`Warnings: ${plan.warnings.join(' · ')}`] : [])
    ].join('\n');
  }

  async function savePlan(event) {
    event.preventDefault();
    const checked = validatePlan(readEditor());
    if (!checked.ok) { showErrors(checked.errors, 'plan-editor-errors'); return; }
    if (!context || !context.client) return;
    const stamp = now(); const plan = checked.plan; const clientName = trim(context.client.name) || 'Unnamed client';
    const record = {clientId: context.client.id, title: `Generated plan — ${plan.review_date || today()}`, text: planText(plan), body: planText(plan), source: context.source, createdAt: stamp, updatedAt: stamp, structured: plan, status: 'draft'};
    const payload = {uuid: makeId(), kind: 'plan', clientName, createdAt: stamp, rows: {Programs: [[clientName, plan.frequency, plan.split, plan.progression.join(' · '), plan.training_limit || '', '']]}};
    try {
      await window.FCDB.put('plans', record);
      await window.FCDB.put('outbox', {kind: 'plan', clientId: context.client.id, payload, status: 'queued', createdAt: stamp});
      if (typeof window.FCRenderClientRecords === 'function') await window.FCRenderClientRecords();
      closeGenerator();
    } catch (error) { $p('plan-editor-errors').textContent = 'This draft could not be saved on this device.'; }
  }

  function copyPrompt() {
    const text = $p('plan-prompt').value;
    const fallbackBox = $p('plan-prompt');
    const selected = () => { fallbackBox.focus(); fallbackBox.select(); fallbackBox.setSelectionRange(0, text.length); };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(() => { $p('plan-copy-status').textContent = 'Prompt copied. Review before sharing.'; }).catch(() => { selected(); $p('plan-copy-status').textContent = 'Prompt selected. Touch and hold, then choose Copy, or use your keyboard’s copy command.'; });
    else { selected(); let copied = false; try { copied = document.execCommand('copy'); } catch (error) {} $p('plan-copy-status').textContent = copied ? 'Prompt copied. Review before sharing.' : 'Prompt selected. Touch and hold, then choose Copy, or use your keyboard’s copy command.'; }
  }

  async function refreshGenerateButton() {
    const id = $p('client-detail-view').dataset.clientId; const button = $p('generate-plan-button');
    if (!id || $p('client-detail-view').hidden) { button.disabled = true; $p('generate-plan-hint').textContent = ''; return; }
    const consultations = await window.FCDB.byClient('consultations', id); button.disabled = consultations.length === 0;
    $p('generate-plan-hint').textContent = consultations.length ? 'Uses the latest saved consultation. Private notes stay on this device.' : 'Save a consultation for this client before generating a plan.';
  }

  $p('generate-plan-button').addEventListener('click', generate);
  $p('copy-plan-prompt').addEventListener('click', copyPrompt);
  $p('use-pasted-plan').addEventListener('click', usePasted);
  $p('retry-plan-gateway').addEventListener('click', callGateway);
  $p('cancel-generated-plan').addEventListener('click', closeGenerator);
  new MutationObserver(refreshGenerateButton).observe($p('client-detail-view'), {attributes: true, attributeFilter: ['hidden', 'data-client-id']});
  view.addEventListener('clients:opened', refreshGenerateButton);
  $p('plan-editor').addEventListener('submit', savePlan);
  refreshGenerateButton();
}());

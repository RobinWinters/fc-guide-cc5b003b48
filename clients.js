'use strict';
(function () {
  const view = document.getElementById('clients');
  if (!view) return;
  const $c = id => document.getElementById(id);
  let currentClient = null;
  let formMode = 'create';
  let previousFocus = null;
  let consultState = null;

  const today = () => { const now = new Date(); return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`; };
  const now = () => new Date().toISOString();
  const value = key => String((consultState && consultState.answers && consultState.answers[key]) || '').trim();
  const clean = value => value || '';
  const join = parts => parts.map(part => clean(part)).filter(Boolean).join(' · ');
  const clientLabel = client => client && client.name ? client.name : 'Unnamed client';
  function notice(message) { $c('clients-storage-notice').textContent = message || ''; $c('clients-storage-notice').hidden = !message; }
  function setConsultState() { consultState = typeof window.FCGetConsultState === 'function' ? window.FCGetConsultState() : null; }
  function makeId() { return crypto.randomUUID(); }
  function formatDate(raw) {
    if (!raw) return 'No date';
    const parts = String(raw).split('T')[0].split('-').map(Number);
    if (parts.length !== 3 || parts.some(number => !Number.isFinite(number))) return raw;
    return new Date(parts[0], parts[1] - 1, parts[2]).toLocaleDateString('en-US', {year:'numeric', month:'short', day:'numeric'});
  }
  function formatDateTime(raw) { return raw ? (raw.includes('T') ? `${formatDate(raw)} at ${raw.split('T')[1]}` : formatDate(raw)) : 'No due date'; }
  function showOnly(id) { for (const section of ['clients-list-view', 'client-form-view', 'client-detail-view', 'save-client-view']) $c(section).hidden = section !== id; }
  async function ready() {
    const ok = await window.FCDB.ready;
    if (!ok) { notice('Client records are unavailable in this browser. The consultation still works, but clients cannot be saved here.'); return false; }
    notice(''); return true;
  }
  async function renderList() {
    if (!(await ready())) return;
    currentClient = null; $c('client-detail-view').dataset.clientId = ''; showOnly('clients-list-view');
    const clients = (await window.FCDB.all('clients')).sort((a, b) => String(b.updatedAt || '').localeCompare(String(a.updatedAt || '')));
    const list = $c('client-list'); list.replaceChildren(); $c('clients-empty').hidden = clients.length > 0;
    for (const client of clients) {
      const row = document.createElement('button'); row.type = 'button'; row.className = 'client-row'; row.dataset.clientId = client.id;
      const name = document.createElement('strong'); name.textContent = clientLabel(client);
      const meta = document.createElement('span'); meta.textContent = `${client.status || 'No status'}${client.goal ? ` · ${client.goal}` : ''}`;
      row.append(name, meta); row.addEventListener('click', () => openDetail(client.id)); list.append(row);
    }
  }
  function clearClientForm() { $c('client-form').reset(); $c('client-status').value = 'Active'; }
  function openClientForm(client, mode = 'create') {
    formMode = mode; currentClient = client || null; showOnly('client-form-view');
    $c('client-form-heading').textContent = mode === 'edit' ? `Edit ${clientLabel(client)}` : mode === 'save' ? 'New client for this consultation' : 'New client';
    $c('delete-client').hidden = mode !== 'edit'; clearClientForm();
    if (client) for (const key of ['name', 'email', 'phone', 'status', 'goal', 'trainingLimit', 'notes']) $c(`client-${key === 'trainingLimit' ? 'training-limit' : key}`).value = client[key] || '';
    $c('client-name').focus();
  }
  async function saveClient(event) {
    event.preventDefault(); if (!(await ready())) return;
    const data = Object.fromEntries(new FormData($c('client-form')).entries());
    if (!data.name.trim()) { $c('client-name').focus(); return; }
    const stamp = now();
    try {
      currentClient = await window.FCDB.put('clients', {...(currentClient || {}), ...data, createdAt: currentClient ? currentClient.createdAt : stamp, updatedAt: stamp});
      if (formMode === 'edit') await openDetail(currentClient.id); else await renderList();
    } catch (error) { notice('Client records could not be saved in this browser.'); }
  }
  async function deleteClient() {
    if (!currentClient || !window.confirm(`Delete ${clientLabel(currentClient)} and all of this client's local records?`)) return;
    if (!(await ready())) return;
    try {
      for (const store of ['consultations', 'sessions', 'plans', 'followups', 'outbox']) {
        const records = store === 'outbox' ? (await window.FCDB.all(store)).filter(record => record.clientId === currentClient.id) : await window.FCDB.byClient(store, currentClient.id);
        for (const record of records) await window.FCDB.remove(store, record.id);
      }
      await window.FCDB.remove('clients', currentClient.id); await renderList();
    } catch (error) { notice('This client could not be deleted.'); }
  }
  function infoLine(label, text) { const line = document.createElement('p'); const strong = document.createElement('strong'); strong.textContent = `${label}: `; line.append(strong, document.createTextNode(text || 'Not recorded')); return line; }
  async function openDetail(id) {
    if (!(await ready())) return;
    const client = await window.FCDB.get('clients', id); if (!client) return renderList();
    currentClient = client; $c('client-detail-view').dataset.clientId = client.id; showOnly('client-detail-view'); $c('client-detail-heading').textContent = clientLabel(client);
    const info = $c('client-info'); info.replaceChildren();
    info.append(infoLine('Status', client.status), infoLine('Goal', client.goal), infoLine('Email', client.email), infoLine('Phone', client.phone), infoLine('Training limit', client.trainingLimit), infoLine('Notes', client.notes));
    $c('session-form').reset(); $c('session-date').value = today(); $c('plan-form').reset(); $c('followup-form').reset(); await renderDetailRecords();
  }
  function textRecord(text, className = '') { const node = document.createElement('p'); node.className = className; node.textContent = text; return node; }
  async function renderDetailRecords() {
    if (!currentClient) return;
    const consultations = (await window.FCDB.byClient('consultations', currentClient.id)).sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));
    const consultationBox = $c('client-consultations'); consultationBox.replaceChildren();
    for (const record of consultations) { const answers = record.summary && record.summary.answers ? record.summary.answers : record.summary || {}; const row = document.createElement('article'); row.className = 'record-row'; row.append(textRecord(formatDate(record.date), 'record-date'), textRecord(join([answers.goal, answers.decision]) || 'Consultation saved.')); consultationBox.append(row); }
    if (!consultations.length) consultationBox.append(textRecord('No consultations saved yet.', 'hint'));
    const sessions = (await window.FCDB.byClient('sessions', currentClient.id)).sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));
    const sessionBox = $c('client-sessions'); sessionBox.replaceChildren();
    for (const session of sessions) { const row = document.createElement('article'); row.className = 'record-row'; row.append(textRecord(`${formatDate(session.date)} · ${session.type || 'Session'}`, 'record-date'), textRecord(join([session.topLoads, session.notes]) || 'No notes.')); sessionBox.append(row); }
    if (!sessions.length) sessionBox.append(textRecord('No sessions saved yet.', 'hint'));
    const plans = (await window.FCDB.byClient('plans', currentClient.id)).sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')));
    const planBox = $c('client-plans'); planBox.replaceChildren();
    for (const plan of plans) { const row = document.createElement('article'); row.className = 'record-row'; row.append(textRecord(`${plan.title} · ${formatDate(plan.createdAt)}`, 'record-date'), textRecord(plan.text || plan.body || '')); planBox.append(row); }
    if (!plans.length) planBox.append(textRecord('No plans saved yet.', 'hint'));
    const followups = (await window.FCDB.byClient('followups', currentClient.id)).sort((a, b) => String(a.due || '').localeCompare(String(b.due || '')));
    const followupBox = $c('client-followups'); followupBox.replaceChildren();
    for (const followup of followups) {
      const row = document.createElement('button'); row.type = 'button'; row.className = `record-row followup-row ${followup.status === 'done' ? 'is-done' : ''}`; row.dataset.followupId = followup.id;
      row.append(textRecord(followup.item, 'record-date'), textRecord(`${formatDateTime(followup.due)} · ${followup.status || 'open'}`));
      row.addEventListener('click', async () => { await window.FCDB.put('followups', {...followup, status: followup.status === 'done' ? 'open' : 'done'}); await renderDetailRecords(); }); followupBox.append(row);
    }
    if (!followups.length) followupBox.append(textRecord('No follow-ups saved yet.', 'hint'));
  }
  window.FCRenderClientRecords = renderDetailRecords;
  function buildConsultPayload(state, client) {
    const answers = state && state.answers ? state.answers : {}; const nextStep = String(answers.nextStep || '').trim(); const followup = String(answers.followup || '').trim();
    const status = answers.followupPermission ? 'Permitted' : 'Pending';
    return {uuid: makeId(), kind: 'consult', clientName: clientLabel(client), createdAt: now(), rows: {
      Roster: [[answers.name || client.name || '', answers.decision || '', answers.goal || '', answers.package || '', answers.frequency || '', client.email || '', '', '', '', join([answers.sessions, answers.firstSession]), join([answers.findings, answers.rationale, answers.nextStep, answers.afterNotes]), join([answers.program, answers.window, answers.milestone, answers.milestoneDate])]],
      'Session Log': [[answers.date || today(), answers.name || client.name || '', '', 'Consult', '', join([answers.findings, answers.nextStep])]],
      'Follow-Ups': nextStep || followup ? [[answers.name || client.name || '', nextStep, followup, status]] : null
    }};
  }
  window.FCBuildConsultPayload = buildConsultPayload;
  async function renderPicker() {
    setConsultState(); if (!(await ready())) return; showOnly('save-client-view'); $c('save-client-confirmation').textContent = '';
    const list = $c('save-client-picker'); list.replaceChildren(); const clients = (await window.FCDB.all('clients')).sort((a, b) => String(b.updatedAt || '').localeCompare(String(a.updatedAt || '')));
    if (!clients.length) list.append(textRecord('No existing clients. Create one below.', 'hint'));
    for (const client of clients) { const row = document.createElement('button'); row.type = 'button'; row.className = 'client-row'; row.append(textRecord(clientLabel(client)), textRecord(join([client.status, client.goal]))); row.addEventListener('click', () => saveConsultation(client)); list.append(row); }
  }
  async function saveConsultation(client) {
    setConsultState(); if (!consultState || !(await ready())) return;
    const stamp = now(); const payload = buildConsultPayload(consultState, client);
    try {
      await window.FCDB.put('consultations', {clientId: client.id, date: value('date') || today(), summary: JSON.parse(JSON.stringify(consultState.answers || {})), createdAt: stamp});
      if (value('nextStep') || value('followup')) await window.FCDB.put('followups', {clientId: client.id, item: value('nextStep'), due: value('followup'), status: value('followupPermission') ? 'Permitted' : 'Pending', createdAt: stamp});
      await window.FCDB.put('outbox', {kind: 'consult', clientId: client.id, payload, status: 'queued', createdAt: stamp}); $c('save-client-confirmation').textContent = `Saved to ${clientLabel(client)}`;
    } catch (error) { $c('save-client-confirmation').textContent = 'Could not save this consultation to the client.'; }
  }
  function newClientFromConsult() { setConsultState(); openClientForm({name: value('name'), goal: value('goal'), status: 'Active'}, 'save'); }
  async function savePickerClient(event) {
    event.preventDefault();
    if (formMode !== 'save') return saveClient(event);
    if (!(await ready())) return;
    const data = Object.fromEntries(new FormData($c('client-form')).entries()); if (!data.name.trim()) return $c('client-name').focus();
    const stamp = now();
    try { const client = await window.FCDB.put('clients', {...data, createdAt: stamp, updatedAt: stamp}); showOnly('save-client-view'); await saveConsultation(client); }
    catch (error) { notice('Client records could not be saved in this browser.'); }
  }
  function open() { previousFocus = document.activeElement; setConsultState(); view.showModal(); view.scrollTop = 0; document.body.classList.add('clients-open'); renderList(); }
  function openSavePicker() { previousFocus = document.activeElement; setConsultState(); view.showModal(); view.scrollTop = 0; document.body.classList.add('clients-open'); renderPicker(); }
  function close() { view.close(); document.body.classList.remove('clients-open'); if (previousFocus && previousFocus.focus) previousFocus.focus(); }

  $c('open-clients').addEventListener('click', open); $c('close-clients').addEventListener('click', close); $c('new-client').addEventListener('click', () => openClientForm()); $c('cancel-client').addEventListener('click', renderList);
  $c('client-form').addEventListener('submit', savePickerClient); $c('delete-client').addEventListener('click', deleteClient); $c('edit-client').addEventListener('click', () => openClientForm(currentClient, 'edit')); $c('back-to-clients').addEventListener('click', renderList);
  $c('save-to-client').addEventListener('click', openSavePicker); $c('save-new-client').addEventListener('click', newClientFromConsult);
  $c('session-form').addEventListener('submit', async event => { event.preventDefault(); if (!(await ready())) return; const data = Object.fromEntries(new FormData(event.currentTarget).entries()); await window.FCDB.put('sessions', {...data, clientId: currentClient.id, createdAt: now()}); await renderDetailRecords(); event.currentTarget.reset(); $c('session-date').value = today(); });
  $c('plan-form').addEventListener('submit', async event => { event.preventDefault(); if (!(await ready())) return; const data = Object.fromEntries(new FormData(event.currentTarget).entries()); await window.FCDB.put('plans', {...data, body: data.text, source: 'manual', clientId: currentClient.id, createdAt: now(), updatedAt: now()}); await renderDetailRecords(); event.currentTarget.reset(); });
  $c('followup-form').addEventListener('submit', async event => { event.preventDefault(); if (!(await ready())) return; const data = Object.fromEntries(new FormData(event.currentTarget).entries()); await window.FCDB.put('followups', {...data, clientId: currentClient.id, status: 'open', createdAt: now()}); await renderDetailRecords(); event.currentTarget.reset(); });
  view.addEventListener('cancel', event => { event.preventDefault(); close(); });
}());

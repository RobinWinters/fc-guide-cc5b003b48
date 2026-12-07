'use strict';
(function () {
  const SETTINGS_KEY = 'live-fit-fc-settings';
  const $s = id => document.getElementById(id);
  const view = document.getElementById('clients');
  if (!view || !window.FCDB) return;
  let syncing = false;

  function readSettings() {
    try {
      const raw = localStorage.getItem(SETTINGS_KEY);
      const value = raw ? JSON.parse(raw) : {};
      return {gatewayUrl: String(value.gatewayUrl || ''), gatewayToken: String(value.gatewayToken || '')};
    } catch (error) { return {gatewayUrl: '', gatewayToken: ''}; }
  }
  function writeSettings(settings) {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify({gatewayUrl: settings.gatewayUrl, gatewayToken: settings.gatewayToken}));
  }
  function stamp(raw) {
    if (!raw) return 'No date';
    const date = new Date(raw);
    return Number.isNaN(date.getTime()) ? String(raw) : date.toLocaleDateString('en-US', {year: 'numeric', month: 'short', day: 'numeric'});
  }
  function clientName(record, clients) {
    const client = clients.find(item => item.id === record.clientId);
    return (client && client.name) || (record.payload && record.payload.clientName) || 'Unnamed client';
  }
  function rowsText(payload) {
    const blocks = [];
    for (const [tab, rows] of Object.entries((payload && payload.rows) || {})) {
      if (rows === null) continue;
      blocks.push(tab);
      for (const row of rows || []) if (row !== null) blocks.push(row.map(cell => cell == null ? '' : String(cell)).join('\t'));
    }
    return blocks.join('\n');
  }
  function setSettingsStatus(text) { $s('settings-status').textContent = text || ''; }
  function refreshSettingsForm() {
    const settings = readSettings();
    $s('gateway-url').value = settings.gatewayUrl;
    $s('gateway-token').value = settings.gatewayToken;
    $s('sync-now').disabled = !settings.gatewayUrl || syncing;
    $s('sync-hint').textContent = settings.gatewayUrl ? 'Queued rows stay on this device until you sync.' : 'Configure a gateway in Settings to sync queued rows.';
  }
  async function allOutbox() {
    return (await window.FCDB.all('outbox')).sort((a, b) => String(a.createdAt || '').localeCompare(String(b.createdAt || '')));
  }
  async function renderOutbox() {
    if (!(await window.FCDB.ready)) return;
    const [records, clients] = await Promise.all([allOutbox(), window.FCDB.all('clients')]);
    const queued = records.filter(record => record.status === 'queued').length;
    const sent = records.filter(record => record.status === 'sent').length;
    $s('outbox-counts').textContent = `${queued} queued · ${sent} sent`;
    const list = $s('outbox-list'); list.replaceChildren();
    for (const record of records) {
      const row = document.createElement('article'); row.className = `outbox-row ${record.status === 'sent' ? 'is-sent' : ''}`;
      const heading = document.createElement('div'); heading.className = 'outbox-row-heading';
      const label = document.createElement('strong'); label.textContent = `${record.kind || 'item'} · ${clientName(record, clients)} · ${stamp(record.createdAt)}`;
      const status = document.createElement('span'); status.textContent = record.status === 'sent' ? 'Sent' : 'Queued';
      heading.append(label, status); row.append(heading);
      if (record.error) { const error = document.createElement('p'); error.className = 'hint outbox-error'; error.textContent = record.error; row.append(error); }
      const actions = document.createElement('div'); actions.className = 'outbox-actions';
      const copy = document.createElement('button'); copy.type = 'button'; copy.className = 'quiet'; copy.textContent = 'Copy rows'; copy.addEventListener('click', () => copyRows(record));
      const download = document.createElement('button'); download.type = 'button'; download.className = 'quiet'; download.textContent = 'Download .tsv'; download.addEventListener('click', () => downloadRows(record));
      actions.append(copy, download);
      if (record.status === 'sent') {
        const requeue = document.createElement('button'); requeue.type = 'button'; requeue.className = 'quiet'; requeue.textContent = 'Re-queue';
        requeue.addEventListener('click', async () => { await window.FCDB.put('outbox', {...record, status: 'queued', sentAt: '', error: ''}); await renderOutbox(); });
        actions.append(requeue);
      }
      row.append(actions); list.append(row);
    }
  }
  async function copyRows(record) {
    const text = rowsText(record.payload);
    const fallback = $s('outbox-copy-fallback'); fallback.value = text;
    try {
      if (!navigator.clipboard || !window.isSecureContext) throw Error('Clipboard unavailable');
      await navigator.clipboard.writeText(text);
      $s('sync-result').textContent = 'Rows copied. Review before sharing.';
    } catch (error) {
      fallback.focus(); fallback.select(); fallback.setSelectionRange(0, text.length);
      let copied = false;
      try { copied = document.execCommand('copy'); } catch (ignored) {}
      $s('sync-result').textContent = copied ? 'Rows copied. Review before sharing.' : 'Rows selected. Touch and hold, then choose Copy, or use your keyboard’s copy command.';
    }
  }
  function downloadRows(record) {
    const blob = new Blob([rowsText(record.payload)], {type: 'text/tab-separated-values;charset=utf-8'});
    const link = document.createElement('a'); link.href = URL.createObjectURL(blob);
    link.download = `client-book-${String(record.payload && record.payload.uuid || '').slice(0, 8)}.tsv`;
    document.body.append(link); link.click(); link.remove(); setTimeout(() => URL.revokeObjectURL(link.href), 0);
  }
  async function syncNow() {
    if (syncing) return {synced: 0, failed: 0};
    const settings = readSettings();
    if (!settings.gatewayUrl) { refreshSettingsForm(); return {synced: 0, failed: 0}; }
    syncing = true; refreshSettingsForm();
    let synced = 0; let failed = 0;
    try {
      const queued = (await allOutbox()).filter(record => record.status === 'queued');
      for (const record of queued) {
        try {
          const response = await fetch(settings.gatewayUrl, {method: 'POST', headers: {'Content-Type': 'text/plain;charset=utf-8'}, body: JSON.stringify({token: settings.gatewayToken, action: 'sync', payload: record.payload})});
          if (response.type === 'opaque') {
            await window.FCDB.put('outbox', {...record, status: 'sent', sentAt: new Date().toISOString(), error: 'unconfirmed'}); synced += 1; continue;
          }
          let result;
          try { result = await response.json(); } catch (error) {
            await window.FCDB.put('outbox', {...record, status: 'sent', sentAt: new Date().toISOString(), error: 'unconfirmed'}); synced += 1; continue;
          }
          if (result && result.ok === true) {
            await window.FCDB.put('outbox', {...record, status: 'sent', sentAt: new Date().toISOString(), error: ''}); synced += 1;
          } else {
            const message = result && result.error ? String(result.error) : `gateway_${response.status || 'error'}`;
            await window.FCDB.put('outbox', {...record, error: message}); failed += 1;
          }
        } catch (error) {
          await window.FCDB.put('outbox', {...record, error: String(error && error.message || 'sync failed')}); failed += 1;
        }
      }
    } finally {
      syncing = false; refreshSettingsForm(); await renderOutbox();
    }
    $s('sync-result').textContent = `Synced ${synced}, ${failed} failed${failed ? ' — see item' : ''}`;
    return {synced, failed};
  }
  function toggleSettings() {
    const button = $s('settings-toggle'); const panel = $s('settings-panel'); const open = panel.hidden;
    panel.hidden = !open; button.setAttribute('aria-expanded', String(open)); if (open) $s('gateway-url').focus();
  }
  $s('settings-toggle').addEventListener('click', toggleSettings);
  $s('settings-form').addEventListener('submit', event => { event.preventDefault(); const data = Object.fromEntries(new FormData(event.currentTarget).entries()); writeSettings({gatewayUrl: String(data.gatewayUrl || '').trim(), gatewayToken: String(data.gatewayToken || '')}); setSettingsStatus('Settings saved on this device.'); refreshSettingsForm(); });
  $s('clear-settings').addEventListener('click', () => { localStorage.removeItem(SETTINGS_KEY); setSettingsStatus('Settings cleared.'); refreshSettingsForm(); });
  $s('sync-now').addEventListener('click', syncNow);
  window.FCSyncNow = syncNow;
  refreshSettingsForm();
  view.addEventListener('clients:opened', renderOutbox);
  new MutationObserver(() => { if (!view.hidden && view.open) renderOutbox(); }).observe(view, {attributes: true, attributeFilter: ['open']});
  renderOutbox();
}());

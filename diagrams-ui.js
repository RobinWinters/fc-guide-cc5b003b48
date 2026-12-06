'use strict';
(() => {
  const $ = (id) => document.getElementById(id);
  const dialog = $('diagrams');
  if (!dialog || typeof DIAGRAMS !== 'object') return;
  const title = $('diagrams-title');
  const viewGroup = $('diagrams-views');
  const stage = $('diagrams-stage');
  const checks = $('diagrams-checkpoints');
  const list = $('diagrams-faults');
  const MOVES = ['squat', 'hinge', 'split', 'push', 'ankle', 'carry', 'posture', 'singleleg', 'gait', 'shoulder', 'rotation', 'row', 'plank', 'hipmob'];
  let opener = null;
  let scrollY = 0;
  let move = null;
  let view = null;

  function faultByNumber(n) {
    return DIAGRAMS[move].faults.find((f) => f.n === n);
  }

  function selectFault(n, focusDot) {
    list.querySelectorAll('.fault').forEach((el) => {
      const on = Number(el.dataset.fault) === n;
      el.classList.toggle('selected', on);
      el.setAttribute('aria-expanded', String(on));
    });
    stage.querySelectorAll('.fault-dot').forEach((dot) => {
      dot.classList.toggle('selected', Number(dot.dataset.fault) === n);
    });
    if (focusDot) {
      const dot = stage.querySelector(`.fault-dot[data-fault="${n}"]`);
      if (dot) dot.focus({ preventScroll: true });
    }
  }

  function renderView() {
    viewGroup.querySelectorAll('button').forEach((b) => {
      b.setAttribute('aria-pressed', String(b.dataset.view === view));
    });
    stage.innerHTML = DIAGRAMS[move].views[view];
    stage.querySelectorAll('.fault-dot').forEach((dot) => {
      const n = Number(dot.dataset.fault);
      const activate = () => {
        selectFault(n, false);
        const item = list.querySelector(`.fault[data-fault="${n}"]`);
        if (item) item.scrollIntoView({ block: 'nearest' });
      };
      dot.addEventListener('click', activate);
      dot.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          activate();
        }
      });
    });
  }

  function render() {
    const data = DIAGRAMS[move];
    title.textContent = 'Checkpoints — ' + data.title;
    viewGroup.replaceChildren();
    const names = Object.keys(data.views);
    view = names[0];
    for (const name of names) {
      const b = document.createElement('button');
      b.type = 'button';
      b.dataset.view = name;
      b.textContent = name[0].toUpperCase() + name.slice(1);
      b.setAttribute('aria-pressed', 'false');
      b.addEventListener('click', () => { view = name; renderView(); });
      viewGroup.append(b);
    }
    viewGroup.hidden = names.length < 2;
    checks.replaceChildren();
    for (const text of data.checkpoints) {
      const li = document.createElement('li');
      li.textContent = text;
      checks.append(li);
    }
    list.replaceChildren();
    for (const fault of data.faults) {
      const item = document.createElement('article');
      item.className = 'fault';
      item.dataset.fault = String(fault.n);
      item.setAttribute('aria-expanded', 'false');
      const head = document.createElement('button');
      head.type = 'button';
      head.className = 'fault-head';
      const badge = document.createElement('span');
      badge.className = 'fault-badge';
      badge.textContent = String(fault.n);
      const name = document.createElement('span');
      name.textContent = fault.name;
      head.append(badge, name);
      head.addEventListener('click', () => selectFault(fault.n, true));
      const body = document.createElement('div');
      body.className = 'fault-body';
      for (const [label, text] of [['What you see', fault.see], ['What it usually means', fault.means], ['Quick-win fix', fault.fix]]) {
        const p = document.createElement('p');
        const strong = document.createElement('strong');
        strong.textContent = label + ': ';
        p.append(strong, document.createTextNode(text));
        body.append(p);
      }
      item.append(head, body);
      list.append(item);
    }
    renderView();
  }

  function open(next, button) {
    move = next;
    opener = button;
    scrollY = window.scrollY;
    render();
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
    document.body.classList.add('diagrams-open');
    $('close-diagrams').focus({ preventScroll: true });
  }

  function close() {
    if (dialog.open) dialog.close();
    document.body.classList.remove('diagrams-open');
    window.scrollTo(0, scrollY);
    if (opener && document.contains(opener)) opener.focus({ preventScroll: true });
  }

  $('close-diagrams').addEventListener('click', close);
  dialog.addEventListener('cancel', () => {
    document.body.classList.remove('diagrams-open');
    window.scrollTo(0, scrollY);
    if (opener && document.contains(opener)) opener.focus({ preventScroll: true });
  });

  // Add a Checkpoints button to each Stage 4 move field as app.js renders it.
  // Read-only DOM decoration: this controller never touches consultation data.
  const fields = $('fields');
  function decorate() {
    for (const id of MOVES) {
      const input = document.getElementById(id);
      if (!input) continue;
      const wrapper = input.closest('.field');
      if (!wrapper || wrapper.querySelector('[data-checkpoints]')) continue;
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'quiet checkpoints-btn';
      button.dataset.checkpoints = id;
      button.textContent = 'Checkpoints ↗';
      button.addEventListener('click', () => open(id, button));
      wrapper.append(button);
    }
  }
  if (fields) {
    new MutationObserver(decorate).observe(fields, { childList: true });
    decorate();
  }
})();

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
    const svg = stage.querySelector('svg');
    const HIT_R = 17;
    const MIN_SEP = 35;
    if (svg) {
      const dots = [...svg.querySelectorAll('.fault-dot')].map((group) => {
        const circle = group.querySelector('circle');
        const text = group.querySelector('text');
        const ox = Number(circle.getAttribute('cx'));
        const oy = Number(circle.getAttribute('cy'));
        return {group, circle, text, ox, oy, x: ox, y: oy, n: Number(group.dataset.fault)};
      });
      const clamp = (dot) => {
        dot.x = Math.max(17, Math.min(183, dot.x));
        dot.y = Math.max(17, Math.min(243, dot.y));
      };
      const hasClosePair = () => {
        for (let i = 0; i < dots.length; i++) {
          for (let j = i + 1; j < dots.length; j++) {
            if (Math.hypot(dots[j].x - dots[i].x, dots[j].y - dots[i].y) < MIN_SEP - 0.01) return true;
          }
        }
        return false;
      };
      for (let pass = 0; pass < 400 && hasClosePair(); pass++) {
        for (let i = 0; i < dots.length; i++) {
          for (let j = i + 1; j < dots.length; j++) {
            const first = dots[i];
            const second = dots[j];
            let dx = second.x - first.x;
            let dy = second.y - first.y;
            const distance = Math.hypot(dx, dy);
            if (distance >= MIN_SEP) continue;
            if (distance === 0) {
              const angle = ((first.n * 37 + second.n * 91) % 360) * Math.PI / 180;
              dx = Math.cos(angle);
              dy = Math.sin(angle);
            } else {
              dx /= distance;
              dy /= distance;
            }
            const push = (MIN_SEP - distance) / 2;
            first.x -= dx * push;
            first.y -= dy * push;
            second.x += dx * push;
            second.y += dy * push;
            clamp(first);
            clamp(second);
          }
        }
      }
      for (const dot of dots) {
        if (Math.hypot(dot.x - dot.ox, dot.y - dot.oy) >= 0.75) {
          const leader = document.createElementNS('http://www.w3.org/2000/svg', 'line');
          leader.setAttribute('class', 'fault-leader');
          leader.setAttribute('x1', String(dot.ox));
          leader.setAttribute('y1', String(dot.oy));
          leader.setAttribute('x2', String(dot.x));
          leader.setAttribute('y2', String(dot.y));
          svg.insertBefore(leader, dot.group);
        }
        dot.circle.setAttribute('cx', String(dot.x));
        dot.circle.setAttribute('cy', String(dot.y));
        dot.text.setAttribute('x', String(dot.x));
        dot.text.setAttribute('y', String(dot.y + 5));
        const hit = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        hit.setAttribute('class', 'fault-hit');
        hit.setAttribute('cx', String(dot.x));
        hit.setAttribute('cy', String(dot.y));
        hit.setAttribute('r', String(HIT_R));
        dot.group.insertBefore(hit, dot.group.firstChild);
      }
    }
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

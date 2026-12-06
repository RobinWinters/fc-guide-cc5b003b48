'use strict';
// Deliberately isolated: this controller never reads or writes consultation records.
(() => {
  const dialog = document.getElementById('anatomy');
  const map = document.getElementById('anatomy-map');
  const select = document.getElementById('anatomy-part');
  const search = document.getElementById('anatomy-search');
  const detail = document.getElementById('anatomy-detail');
  const svgNS = map.namespaceURI;
  let view = 'front', layer = 'muscles', selectedId = '', selectedSlug = '', lastPart = null, lastLayer = '';
  let labelsOn = false, vb = null, suppressClick = false;
  const BASE = { muscles: [-30, -20, 1060, 2250], zone: [45, 10, 370, 825] };
  const baseVB = () => (layer === 'muscles' ? BASE.muscles : BASE.zone).slice();
  const parts = () => ANATOMY[layer][view];
  const infoFor = (lay, part) => (ANATOMY_INFO[lay] || {})[part.slug] || null;
  function svg(tag, attributes) {
    const el = document.createElementNS(svgNS, tag);
    for (const [key, value] of Object.entries(attributes)) el.setAttribute(key, value);
    return el;
  }
  function setText(id, text) { document.getElementById(id).textContent = text; }
  function centroid(part) {
    const n = part.points.trim().split(/\s+/).map(Number);
    let x = 0, y = 0, c = 0;
    for (let i = 0; i < n.length; i += 2) { x += n[i]; y += n[i + 1]; c++; }
    return [x / c, y / c];
  }
  function applyVB() { map.setAttribute('viewBox', vb.join(' ')); }
  function zoomBy(factor, cx, cy) {
    const [bx, by, bw, bh] = baseVB();
    const nw = Math.min(bw, Math.max(bw * 0.2, vb[2] * factor));
    const s = nw / vb[2];
    const px = cx === undefined ? vb[0] + vb[2] / 2 : cx;
    const py = cy === undefined ? vb[1] + vb[3] / 2 : cy;
    vb = [px - (px - vb[0]) * s, py - (py - vb[1]) * s, nw, vb[3] * s];
    applyVB();
  }
  function toSVG(event) {
    const r = map.getBoundingClientRect();
    return [vb[0] + (event.clientX - r.left) / r.width * vb[2],
            vb[1] + (event.clientY - r.top) / r.height * vb[3]];
  }
  function fillCard(part, lay, notShown) {
    const info = part ? infoFor(lay, part) : null;
    setText('anatomy-name', part ? part.name : 'Choose a region.');
    setText('anatomy-function', part ? part.function : 'Tap the map or choose from the part list.');
    setText('anatomy-note', part ? part.note : 'Front and back show the regions visible from that side.');
    setText('anatomy-tag-layer', part ? lay[0].toUpperCase() + lay.slice(1) : '');
    setText('anatomy-tag-view', part ? (notShown ? 'Not shown in this view' : (view === 'front' ? 'Front view' : 'Back view')) : '');
    setText('anatomy-desc', info ? info.desc : 'Pick any part on the map to see what it does, what clients often feel there, and what to watch for during the movement checks.');
    setText('anatomy-feel', info ? info.feel : '');
    setText('anatomy-look', info ? info.look : '');
    const moves = document.getElementById('anatomy-moves');
    moves.replaceChildren();
    if (info) for (const move of info.moves) {
      const tag = document.createElement('span');
      tag.className = 'move-tag';
      tag.textContent = move;
      moves.append(tag);
    }
    detail.classList.toggle('has-part', Boolean(part));
    detail.classList.remove('enter');
    void detail.offsetWidth;
    detail.classList.add('enter');
  }
  function choose(id, opts = {}) {
    const part = parts().find(item => item.id === id);
    if (!part) return;
    selectedId = id;
    selectedSlug = part.slug;
    lastPart = part;
    lastLayer = layer;
    select.value = selectedId;
    for (const target of map.querySelectorAll('polygon[data-part]')) target.setAttribute('aria-pressed', String(target.dataset.part === selectedId));
    for (const label of map.querySelectorAll('.plabel')) label.classList.toggle('sel', label.dataset.part === selectedId);
    fillCard(part, layer, false);
    if (opts.scroll !== false) detail.scrollIntoView({ block: 'nearest' });
  }
  function rebuildList() {
    const q = (search.value || '').trim().toLowerCase();
    const sorted = parts().slice().sort((a, b) => a.name.localeCompare(b.name));
    select.replaceChildren(new Option('Choose a region', ''));
    for (const part of sorted) {
      if (q && !part.name.toLowerCase().includes(q)) continue;
      select.add(new Option(part.name, part.id));
    }
    if (selectedId && parts().some(p => p.id === selectedId)) select.value = selectedId;
  }
  function render() {
    for (const button of dialog.querySelectorAll('[data-view]')) button.setAttribute('aria-pressed', String(button.dataset.view === view));
    for (const button of dialog.querySelectorAll('[data-layer]')) button.setAttribute('aria-pressed', String(button.dataset.layer === layer));
    const muscles = layer === 'muscles';
    vb = baseVB();
    applyVB();
    map.setAttribute('aria-label', `${view === 'front' ? 'Front' : 'Back'} ${layer} map. Left and right refer to the person shown.`);
    map.classList.toggle('zone-map', !muscles);
    map.classList.toggle('labels-on', labelsOn);
    map.replaceChildren();
    if (muscles) {
      map.append(svg('path', { d: ANATOMY_SILHOUETTE[view], class: 'silhouette' }));
    } else {
      map.append(svg('image', { href: `img/anatomy-${view}.svg`, x: 0, y: 0, width: 435.687, height: 841.89 }));
    }
    const hitWidth = muscles ? 40 : 20;
    for (const part of parts()) {
      const target = svg('polygon', { points: part.points, 'data-part': part.id, role: 'button', tabindex: 0, 'aria-label': part.name, 'aria-pressed': 'false', 'aria-controls': 'anatomy-detail' });
      const title = svg('title', {});
      title.textContent = part.name;
      target.append(title);
      target.addEventListener('click', () => { if (!suppressClick) choose(part.id); });
      target.addEventListener('keydown', event => {
        if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); choose(part.id); }
      });
      map.append(target);
      const hit = svg('polygon', { points: part.points, class: 'hit', 'data-hit': part.id, 'stroke-width': hitWidth, fill: 'none', 'pointer-events': 'stroke' });
      hit.addEventListener('click', () => { if (!suppressClick) choose(part.id); });
      map.append(hit);
      const [lx, ly] = centroid(part);
      const label = svg('text', { x: lx, y: ly, class: 'plabel', 'data-part': part.id, 'text-anchor': 'middle' });
      label.textContent = part.name.includes(' · ') ? part.name.split(' · ').slice(1).join(' · ') : part.name;
      map.append(label);
    }
    rebuildList();
    if (selectedSlug) {
      const again = parts().find(p => p.slug === selectedSlug);
      if (again) { choose(again.id, { scroll: false }); return; }
      if (lastPart) {
        selectedId = '';
        for (const target of map.querySelectorAll('polygon[data-part]')) target.setAttribute('aria-pressed', 'false');
        fillCard(lastPart, lastLayer, true);
        return;
      }
    }
    fillCard(null, layer, false);
  }
  // ---- zoom & pan -----------------------------------------------------------
  const pointers = new Map();
  const downAt = new Map();
  let lastPinch = 0;
  map.addEventListener('pointerdown', event => {
    pointers.set(event.pointerId, [event.clientX, event.clientY]);
    downAt.set(event.pointerId, [event.clientX, event.clientY]);
    map.setPointerCapture(event.pointerId);
  });
  map.addEventListener('pointermove', event => {
    if (!pointers.has(event.pointerId)) return;
    const prev = pointers.get(event.pointerId);
    pointers.set(event.pointerId, [event.clientX, event.clientY]);
    if (pointers.size === 1) {
      const r = map.getBoundingClientRect();
      const dx = (event.clientX - prev[0]) / r.width * vb[2];
      const dy = (event.clientY - prev[1]) / r.height * vb[3];
      const start = downAt.get(event.pointerId) || prev;
      if (Math.hypot(event.clientX - start[0], event.clientY - start[1]) > 10) suppressClick = true;
      vb[0] -= dx; vb[1] -= dy; applyVB();
    } else if (pointers.size === 2) {
      suppressClick = true;
      const [a, b] = [...pointers.values()];
      const dist = Math.hypot(a[0] - b[0], a[1] - b[1]);
      if (lastPinch > 0 && dist > 0) {
        const mid = { clientX: (a[0] + b[0]) / 2, clientY: (a[1] + b[1]) / 2 };
        const [cx, cy] = toSVG(mid);
        zoomBy(lastPinch / dist, cx, cy);
      }
      lastPinch = dist;
    }
  });
  const endPointer = event => {
    const start = downAt.get(event.pointerId);
    pointers.delete(event.pointerId);
    downAt.delete(event.pointerId);
    if (pointers.size < 2) lastPinch = 0;
    if (pointers.size === 0) {
      // A tap (small total movement) must never eat the click that follows it.
      if (start && Math.hypot(event.clientX - start[0], event.clientY - start[1]) <= 10) suppressClick = false;
      else setTimeout(() => { suppressClick = false; }, 50);
    }
  };
  map.addEventListener('pointerup', endPointer);
  map.addEventListener('pointercancel', endPointer);
  map.addEventListener('wheel', event => {
    event.preventDefault();
    const [cx, cy] = toSVG(event);
    zoomBy(event.deltaY > 0 ? 1.15 : 0.87, cx, cy);
  }, { passive: false });
  document.getElementById('anatomy-zoom-in').addEventListener('click', () => zoomBy(0.7));
  document.getElementById('anatomy-zoom-out').addEventListener('click', () => zoomBy(1.4));
  document.getElementById('anatomy-zoom-reset').addEventListener('click', () => { vb = baseVB(); applyVB(); });
  // ---- controls --------------------------------------------------------------
  for (const button of dialog.querySelectorAll('[data-view]')) button.addEventListener('click', () => { view = button.dataset.view; render(); });
  for (const button of dialog.querySelectorAll('[data-layer]')) button.addEventListener('click', () => { layer = button.dataset.layer; render(); });
  select.addEventListener('change', () => choose(select.value));
  search.addEventListener('input', rebuildList);
  const labelsButton = document.getElementById('anatomy-labels');
  labelsButton.addEventListener('click', () => {
    labelsOn = !labelsOn;
    labelsButton.setAttribute('aria-pressed', String(labelsOn));
    map.classList.toggle('labels-on', labelsOn);
  });
  let opener, scrollPos;
  for (const button of document.querySelectorAll('[data-open-anatomy]')) button.addEventListener('click', () => {
    opener = button; scrollPos = window.scrollY;
    if (!map.childElementCount) render();
    dialog.showModal();
    document.body.classList.add('anatomy-open');
    document.getElementById('close-anatomy').focus({ preventScroll: true });
  });
  document.getElementById('close-anatomy').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => {
    document.body.classList.remove('anatomy-open');
    opener?.focus({ preventScroll: true });
    window.scrollTo(0, scrollPos);
  });
})();

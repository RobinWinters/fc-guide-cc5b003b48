'use strict';
// V13 Anatomy: smooth organic figure rendering. Deliberately isolated: this
// controller never reads or writes consultation records.
// Geometry note: the source dataset in anatomy.js mixes (a) coarse surface-muscle
// polygons (6+ points) that only read correctly when drawn as smoothed curves,
// and (b) authored 4-5 point bounding quads for deep / non-surface parts. V12 drew
// every entry as a straight-edged solid polygon, so the quads landed on top of the
// surface muscles as white rectangles. V13 draws surface shapes as Catmull-Rom
// smoothed closed paths and deep parts as soft dashed region markers.
(() => {
  const dialog = document.getElementById('anatomy');
  const map = document.getElementById('anatomy-map');
  const select = document.getElementById('anatomy-part');
  const search = document.getElementById('anatomy-search');
  const detail = document.getElementById('anatomy-detail');
  const chipsBox = document.getElementById('anatomy-chips');
  const svgNS = map.namespaceURI;
  let view = 'front', layer = 'muscles', selectedId = '', selectedSlug = '', lastPart = null, lastLayer = '';
  let labelsOn = false, vb = null, suppressClick = false;
  const BASE = { muscles: [-30, -20, 1060, 2250], zone: [45, 10, 370, 825] };
  const baseVB = () => (layer === 'muscles' ? BASE.muscles : BASE.zone).slice();
  const parts = () => ANATOMY[layer][view];
  const infoFor = (lay, part) => (ANATOMY_INFO[lay] || {})[part.slug] || null;
  const QUICK = [
    ['muscles', 'infraspinatus', 'Rotator cuff'],
    ['muscles', 'iliopsoas', 'Hip flexors'],
    ['muscles', 'gluteus-maximus', 'Glutes'],
    ['muscles', 'biceps-femoris', 'Hamstrings'],
    ['muscles', 'erector-spinae', 'Lumbar / back'],
    ['muscles', 'chest', 'Chest'],
    ['muscles', 'latissimus-dorsi', 'Lats'],
    ['muscles', 'gastrocnemius', 'Calves'],
  ];
  function svg(tag, attributes) {
    const el = document.createElementNS(svgNS, tag);
    for (const [key, value] of Object.entries(attributes)) el.setAttribute(key, value);
    return el;
  }
  function setText(id, text) { document.getElementById(id).textContent = text; }
  function pts(part) {
    const n = part.points.trim().split(/\s+/).map(Number);
    const out = [];
    for (let i = 0; i < n.length; i += 2) out.push([n[i], n[i + 1]]);
    return out;
  }
  function centroidOf(p) {
    let x = 0, y = 0;
    for (const [px, py] of p) { x += px; y += py; }
    return [x / p.length, y / p.length];
  }
  // Closed Catmull-Rom -> cubic Bezier smooth path through points.
  function smoothClosed(p) {
    const n = p.length;
    if (n < 3) return '';
    let d = `M${((p[0][0] + p[n - 1][0]) / 2).toFixed(1)} ${((p[0][1] + p[n - 1][1]) / 2).toFixed(1)}`;
    for (let i = 0; i < n; i++) {
      const p0 = p[(i - 1 + n) % n], p1 = p[i], p2 = p[(i + 1) % n], p3 = p[(i + 2) % n];
      const c1x = p1[0] + (p2[0] - p0[0]) / 6, c1y = p1[1] + (p2[1] - p0[1]) / 6;
      const c2x = p2[0] - (p3[0] - p1[0]) / 6, c2y = p2[1] - (p3[1] - p1[1]) / 6;
      const mx = (p1[0] + p2[0]) / 2, my = (p1[1] + p2[1]) / 2;
      d += `C${c1x.toFixed(1)} ${c1y.toFixed(1)},${c2x.toFixed(1)} ${c2y.toFixed(1)},${mx.toFixed(1)} ${my.toFixed(1)}`;
    }
    return d + 'Z';
  }
  // Organic blob (wobbly ellipse) for deep / region-only parts.
  function blobPath(p) {
    const [cx, cy] = centroidOf(p);
    let minx = 1e9, maxx = -1e9, miny = 1e9, maxy = -1e9;
    for (const [x, y] of p) { minx = Math.min(minx, x); maxx = Math.max(maxx, x); miny = Math.min(miny, y); maxy = Math.max(maxy, y); }
    const zone = layer !== 'muscles';
    const rx = Math.max(zone ? 14 : 34, (maxx - minx) / 2);
    const ry = Math.max(zone ? 14 : 34, (maxy - miny) / 2);
    const ring = [];
    const wob = [1, 0.86, 1.05, 0.9, 1, 0.88, 1.04, 0.92];
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ring.push([cx + Math.cos(a) * rx * wob[i], cy + Math.sin(a) * ry * wob[(i + 3) % 8]]);
    }
    return smoothClosed(ring);
  }
  function shapeFor(part) {
    const p = pts(part);
    const isRegion = p.length <= 5; // authored bounding quad = deep / not a surface shape
    return { d: isRegion ? blobPath(p) : smoothClosed(p), region: isRegion, centre: centroidOf(p) };
  }
  function smoothSilhouette(dAttr) {
    const nums = dAttr.match(/-?\d+(\.\d+)?/g).map(Number);
    const p = [];
    for (let i = 0; i < nums.length; i += 2) p.push([nums[i], nums[i + 1]]);
    // Downsample the dense outline a little so the spline stays faithful but supple.
    const step = Math.max(1, Math.floor(p.length / 90));
    const slim = p.filter((_, i) => i % step === 0);
    return smoothClosed(slim);
  }
  function applyVB() { map.setAttribute('viewBox', vb.join(' ')); }
  function zoomBy(factor, cx, cy) {
    const [bx, by, bw] = baseVB();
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
    setText('anatomy-name', part ? part.name : 'Tap the body, or pick a common part.');
    setText('anatomy-function', part ? part.function : 'The figure shows the surface muscles. Dashed markers show deep parts by region.');
    setText('anatomy-note', part ? part.note : 'Front and back show the regions visible from that side.');
    setText('anatomy-tag-layer', part ? lay[0].toUpperCase() + lay.slice(1) : '');
    setText('anatomy-tag-view', part ? (notShown ? 'Not shown in this view' : (view === 'front' ? 'Front view' : 'Back view')) : '');
    setText('anatomy-desc', info ? info.desc : 'Pick any part to see what it does, what clients often feel there, and what to watch for during the movement checks.');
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
    // Quick-jump chips stay visible after selection too (fast part-to-part jumps).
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
    for (const target of map.querySelectorAll('path[data-part]')) target.setAttribute('aria-pressed', String(target.dataset.part === selectedId));
    for (const label of map.querySelectorAll('.plabel')) label.classList.toggle('sel', label.dataset.part === selectedId);
    fillCard(part, layer, false);
    const wantScroll = opts.scroll !== undefined ? opts.scroll : window.matchMedia('(max-width: 899px)').matches;
    if (wantScroll) setTimeout(() => detail.scrollIntoView({ block: 'nearest' }), 60);
  }
  function chooseSlug(slug, lay) {
    if (lay && lay !== layer) {
      layer = lay;
      // Prefer the view where the part actually appears.
      if (!ANATOMY[layer][view].some(p => p.slug === slug)) view = view === 'front' ? 'back' : 'front';
      render();
    }
    let part = parts().find(p => p.slug === slug);
    if (!part) {
      const other = view === 'front' ? 'back' : 'front';
      if (ANATOMY[layer][other].some(p => p.slug === slug)) { view = other; render(); part = parts().find(p => p.slug === slug); }
    }
    if (part) choose(part.id, { scroll: true });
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
  function buildChips() {
    if (!chipsBox || chipsBox.childElementCount) return;
    for (const [lay, slug, label] of QUICK) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'anatomy-chip';
      b.textContent = label;
      b.addEventListener('click', () => chooseSlug(slug, lay));
      chipsBox.append(b);
    }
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
      map.append(svg('path', { d: smoothSilhouette(ANATOMY_SILHOUETTE[view]), class: 'silhouette' }));
    } else {
      map.append(svg('image', { href: `img/anatomy-${view}.svg`, x: 0, y: 0, width: 435.687, height: 841.89 }));
    }
    const shapes = parts().map(part => ({ part, ...shapeFor(part) }));
    // Surface shapes first, region markers last so markers sit visibly on top.
    shapes.sort((a, b) => Number(a.region) - Number(b.region));
    for (const { part, d, region, centre } of shapes) {
      const target = svg('path', { d, 'data-part': part.id, class: region ? 'part region' : 'part', role: 'button', tabindex: 0, 'aria-label': part.name + (region ? ' (deep, region shown)' : ''), 'aria-pressed': 'false', 'aria-controls': 'anatomy-detail' });
      const title = svg('title', {});
      title.textContent = part.name;
      target.append(title);
      target.addEventListener('click', event => { if (!suppressClick || !event.isTrusted) choose(part.id); });
      target.addEventListener('keydown', event => {
        if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); choose(part.id); }
      });
      map.append(target);
      const hit = svg('path', { d, class: 'hit', 'data-hit': part.id, 'stroke-width': layer === 'muscles' ? 44 : 20 });
      hit.addEventListener('click', event => { if (!suppressClick || !event.isTrusted) choose(part.id); });
      map.append(hit);
      const label = svg('text', { x: centre[0], y: centre[1], class: 'plabel', 'data-part': part.id, 'text-anchor': 'middle' });
      const seg = part.name.split(' · '); label.textContent = seg.length >= 3 ? seg[1] : (seg[seg.length - 1]);
      map.append(label);
    }
    rebuildList();
    buildChips();
    if (selectedSlug) {
      const again = parts().find(p => p.slug === selectedSlug);
      if (again) { choose(again.id, { scroll: false }); return; }
      if (lastPart) {
        selectedId = '';
        for (const target of map.querySelectorAll('path[data-part]')) target.setAttribute('aria-pressed', 'false');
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
    try { map.setPointerCapture(event.pointerId); } catch (e) { /* noop */ }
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
      if (start && Math.hypot(event.clientX - start[0], event.clientY - start[1]) <= 10) {
        // Tap accuracy: select exactly what elementFromPoint reports as topmost
        // (filled shape first), instead of whichever overlapping hit-stroke
        // happens to receive the compatibility click.
        // Geometric tap test: topmost FILLED shape containing the point wins
        // (hit-stroke bands of neighbouring parts must not steal taps).
        let id = null;
        try {
          // Accurate client->SVG conversion via the screen CTM (toSVG ignores
          // the map's CSS padding and misplaces taps by a few units).
          const ctm = map.getScreenCTM().inverse();
          const pt = new DOMPoint(event.clientX, event.clientY).matrixTransform(ctm);
          const els = map.querySelectorAll('path[data-part]');
          for (let i = els.length - 1; i >= 0 && !id; i--) {
            if (els[i].isPointInFill(pt)) id = els[i].dataset.part;
          }
        } catch (e) { /* fall through to elementFromPoint */ }
        if (!id) {
          const t = document.elementFromPoint(event.clientX, event.clientY);
          id = t && t.dataset ? (t.dataset.part || t.dataset.hit) : null;
        }
        if (id && parts().some(p => p.id === id)) {
          choose(id);
          suppressClick = true;
          setTimeout(() => { suppressClick = false; }, 1500);
        } else suppressClick = false;
      }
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
  select.addEventListener('change', () => choose(select.value, { scroll: true }));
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

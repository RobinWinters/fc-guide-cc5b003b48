'use strict';
// Deliberately isolated: this controller never reads or writes consultation records.
(() => {
  const dialog = document.getElementById('anatomy');
  const map = document.getElementById('anatomy-map');
  const select = document.getElementById('anatomy-part');
  const detail = document.getElementById('anatomy-detail');
  const svgNS = map.namespaceURI;
  let view = 'front', layer = 'muscles', selected = '', opener, scroll;
  const parts = () => ANATOMY[layer][view];
  const infoFor = part => (ANATOMY_INFO[layer] || {})[part.slug] || null;
  function svg(tag, attributes) {
    const el = document.createElementNS(svgNS, tag);
    for (const [key, value] of Object.entries(attributes)) el.setAttribute(key, value);
    return el;
  }
  function setText(id, text) { document.getElementById(id).textContent = text; }
  function choose(id) {
    const part = parts().find(item => item.id === id);
    selected = part ? id : '';
    select.value = selected;
    for (const target of map.querySelectorAll('[data-part]')) target.setAttribute('aria-pressed', String(target.dataset.part === selected));
    const info = part ? infoFor(part) : null;
    setText('anatomy-name', part ? part.name : 'Choose a region.');
    setText('anatomy-function', part ? part.function : 'Tap the map or choose from the part list.');
    setText('anatomy-note', part ? part.note : 'Front and back show the regions visible from that side.');
    setText('anatomy-tag-layer', part ? layer[0].toUpperCase() + layer.slice(1) : '');
    setText('anatomy-tag-view', part ? (view === 'front' ? 'Front view' : 'Back view') : '');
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
    if (part) detail.scrollIntoView({block:'nearest'});
  }
  function render() {
    for (const button of dialog.querySelectorAll('[data-view]')) button.setAttribute('aria-pressed', String(button.dataset.view === view));
    for (const button of dialog.querySelectorAll('[data-layer]')) button.setAttribute('aria-pressed', String(button.dataset.layer === layer));
    const muscles = layer === 'muscles';
    map.setAttribute('viewBox', muscles ? '-30 -20 1060 2250' : '45 10 370 825');
    map.setAttribute('aria-label', `${view === 'front' ? 'Front' : 'Back'} ${layer} map. Left and right refer to the person shown.`);
    map.classList.toggle('zone-map', !muscles);
    map.replaceChildren();
    if (!muscles) map.append(svg('image', {href:`img/anatomy-${view}.svg`, x:0, y:0, width:435.687, height:841.89}));
    select.replaceChildren(new Option('Choose a region', ''));
    for (const part of parts()) {
      const attrs = part.points ? {points:part.points} : {cx:part.ellipse[0],cy:part.ellipse[1],rx:part.ellipse[2],ry:part.ellipse[3]};
      const target = svg(part.points ? 'polygon' : 'ellipse', {...attrs, 'data-part':part.id, role:'button', tabindex:0, 'aria-label':part.name, 'aria-pressed':'false', 'aria-controls':'anatomy-detail'});
      const title = svg('title', {});title.textContent = part.name;target.append(title);
      target.addEventListener('click', () => choose(part.id));
      target.addEventListener('keydown', event => {
        if (event.key === 'Enter' || event.key === ' ') {event.preventDefault();choose(part.id);}
      });
      map.append(target);
      select.add(new Option(part.name, part.id));
    }
    choose('');
  }
  for (const button of dialog.querySelectorAll('[data-view]')) button.addEventListener('click', () => {view = button.dataset.view; render();});
  for (const button of dialog.querySelectorAll('[data-layer]')) button.addEventListener('click', () => {layer = button.dataset.layer; render();});
  select.addEventListener('change', () => choose(select.value));
  for (const button of document.querySelectorAll('[data-open-anatomy]')) button.addEventListener('click', () => {
    opener = button; scroll = window.scrollY;
    if (!map.childElementCount) render();
    dialog.showModal();
    document.body.classList.add('anatomy-open');
    document.getElementById('close-anatomy').focus({preventScroll:true});
  });
  document.getElementById('close-anatomy').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => {
    document.body.classList.remove('anatomy-open');
    opener?.focus({preventScroll:true});window.scrollTo(0, scroll);
  });
})();

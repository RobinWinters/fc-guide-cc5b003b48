'use strict';
// Upgrade from live-fit-fc-static-v2; activation removes earlier app caches.
// V16: Mega Wizard v4 — radical simplification (12 screens, preset-driven).
const CACHE = 'live-fit-fc-static-v16';
const FILES = ['index.html','styles.css','content.js','app.js','db.js','clients.js','sync.js','plans.js','anatomy.js','anatomy-ui.js','diagrams.js','diagrams-ui.js','wizard.html','wizard.css','wizard-template.js','wizard.js','img/anatomy-front.svg','img/anatomy-back.svg','manifest.webmanifest','apple-touch-icon.png','icon-192.png','icon-512.png','img/start.jpg','img/stage-1.jpg','img/stage-2.jpg','img/stage-3.jpg','img/stage-4.jpg','img/stage-5.jpg','img/stage-6.jpg','img/stage-7.jpg','img/stage-8.jpg','img/functional.jpg'];
const assets = FILES.map(file => new URL(file, self.registration.scope).href);
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(assets)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith('live-fit-fc-static-') && key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;
  const asset = assets.includes(url.href) ? url.href : event.request.mode === 'navigate' && url.href.startsWith(self.registration.scope) ? assets[0] : null;
  if (asset) event.respondWith(caches.open(CACHE).then(cache => cache.match(asset)).then(cached => cached || fetch(event.request)));
});

// Don't Slice Me! service worker: the page itself is fetched network-first (so a new version shows up on the next
// visit) and falls back to the cached copy offline; icons, the manifest and fonts are cached on first use.
// Other pages (privacy.html, voorwaarden.html, stats.html) are network-first as well and fall back to their own cached copy (v0.32.8).
const CACHE = 'dontsliceme-v0.43.0';
const ART_CACHE = 'dontsliceme-art-1'; // v0.39 art-loader: the image art (art/*.webp) has its own cache that activate keeps; the page prunes it (ART.FILES)
const ASSETS = ['./', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE && k !== ART_CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET') return;
  try { const hn = new URL(req.url).hostname; if (/\.firebasedatabase\.app$|\.firebaseio\.com$/.test(hn)) return; } catch (x) {} // v0.32.10: the live view's database (its long-poll fallback uses GET scripts) is never cached
  if (req.destination === 'audio' || req.destination === 'video' || req.headers.has('range')) return; // music streams straight from the network (partial responses cannot be cached)
  const nav = req.mode === 'navigate' || req.destination === 'document';
  // v0.32.8 navigations: only the game itself (the scope root, also with a query, or index.html) falls back to the cached game; any other page
  // (privacy.html, stats.html) is network first and falls back to its own cached copy, never to the game
  if (nav) { const root = new URL(self.registration.scope).pathname, at = new URL(req.url).pathname;
    if (at === root || at === root + 'index.html') e.respondWith(fetch(req).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put('./index.html', copy)); return r; }).catch(() => caches.match('./index.html')));
    else e.respondWith(fetch(req).then(r => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(req, copy)); } return r; }).catch(() => caches.match(req, { ignoreSearch: true }).then(hit => hit || Response.error())));
    return; }
  // v0.39 art-loader: a file under <scope>/art/ (a name never changes content) is cache-first and kept in ART_CACHE across releases; only a 200 answer is stored
  let art = false; try { const u = new URL(req.url), sc = new URL(self.registration.scope); art = u.origin === sc.origin && u.pathname.startsWith(sc.pathname + 'art/'); } catch (x) { art = false; }
  if (art) { e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => { if (r.status === 200) { const copy = r.clone(); caches.open(ART_CACHE).then(c => c.put(req, copy)); } return r; }))); return; }
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => { if (r.ok || r.type === 'opaque') { const copy = r.clone(); caches.open(CACHE).then(c => c.put(req, copy)); } return r; }).catch(() => hit)));
});

// v0.32.5 live duel: a push (Web Push with VAPID, sent by the game's server) shows a notification; tapping it opens the game into the lobby
// or the invite. The payload has only { v, k: 'ldinv' | 'ldlobby', n: the friend's display name, id: a random id, exp, lang }; the text is
// built here. Every push shows a notification (iOS revokes the permission otherwise, Chrome would show its own generic one); staleness is
// the push service's TTL, never this phone's clock. An open game window also gets a message, so it asks the server at once.
const LD_SW_TEXT = {
  nl: { ldinv: n => [`${n} daagt je uit voor een live duel`, 'Tik om te antwoorden. De uitnodiging loopt 10 minuten.'], ldlobby: n => [`${n} zit in de lobby!`, 'Je hebt 2 minuten om terug te komen.'] },
  en: { ldinv: n => [`${n} challenges you to a live duel`, 'Tap to answer. The invite is open for 10 minutes.'], ldlobby: n => [`${n} is in the lobby!`, 'You have 2 minutes to come back.'] } };
// v0.33.2 push332: the new kinds (sent only to subscriptions of a v0.33.2 page: v 2). c = how many more friends play (one notification replaces the other).
const PN_SW_K = ['frplay', 'chal', 'freq', 'tnend', 'tnres'];
const PN_SW_TEXT = {
  nl: { frplay: (n, c) => c > 0 ? [`${n} en nog ${c} ${c === 1 ? 'vriend' : 'vrienden'} spelen nu`, 'Daag iemand uit voor een live duel!'] : [`${n} speelt nu`, `Daag ${n} uit voor een live duel!`], chal: n => [`${n} daagt je uit (24 uur)`, 'Klop de score binnen 24 uur.'], freq: n => [`${n} wil je vriend worden`, 'Tik om te antwoorden.'],
    tnend: () => ['Het toernooi sluit vanavond', 'Nog een paar uur om je plaats te verbeteren.'], tnres: () => ['De toernooi-uitslag is er', 'Kijk welke plaats je haalde.'] },
  en: { frplay: (n, c) => c > 0 ? [`${n} and ${c} more ${c === 1 ? 'friend' : 'friends'} are playing`, 'Challenge someone to a live duel!'] : [`${n} is playing now`, `Challenge ${n} to a live duel!`], chal: n => [`${n} challenged you (24 hours)`, 'Beat the score within 24 hours.'], freq: n => [`${n} wants to be friends`, 'Tap to answer.'],
    tnend: () => ['The tournament closes tonight', 'A few more hours to improve your place.'], tnres: () => ['The tournament result is in', 'See which place you got.'] } };
self.addEventListener('push', e => {
  let d = {}; try { d = e.data ? e.data.json() : {}; } catch (x) { d = {}; }
  const pk = PN_SW_K.includes(d.k) ? d.k : '', k = pk || (d.k === 'ldlobby' ? 'ldlobby' : 'ldinv'), n = String(d.n || 'Een vriend').replace(/[^\p{L}\p{N} \-]/gu, '').slice(0, 16) || 'Een vriend', id = String(d.id || '').replace(/[^A-Z0-9]/g, '').slice(0, 12);
  const c = Math.max(0, Math.min(49, Math.floor(+d.c) || 0)), L = d.lang === 'en' ? 'en' : 'nl', [title, body] = pk ? PN_SW_TEXT[L][pk](n, c) : LD_SW_TEXT[L][k](n), url = pk ? './?pk=' + pk + (pk === 'frplay' && !c ? '&pn=' + encodeURIComponent(n) : '') + '&pc=' + c : './?' + (k === 'ldlobby' ? 'ld=' : 'li=') + id;
  e.waitUntil((async () => {
    const wins = await self.clients.matchAll({ type: 'window', includeUncontrolled: true }); for (const w of wins) w.postMessage({ ldpush: { k, id, n } });
    await self.registration.showNotification(title, { body, tag: pk ? (pk === 'frplay' || pk === 'freq' ? pk : pk === 'chal' ? 'chal' + id : 'tn') : 'ld' + id, renotify: !(pk === 'frplay' && c > 0), icon: 'icons/icon-192.png', badge: 'icons/icon-192.png', data: { k, id, url, n, c }, vibrate: pk === 'tnend' || pk === 'tnres' ? [] : [120, 60, 120] });
  })());
});
self.addEventListener('notificationclick', e => {
  e.notification.close(); const d = e.notification.data || {}, url = new URL(d.url || './', self.registration.scope).href;
  e.waitUntil((async () => {
    const wins = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const w of wins) if (w.url.startsWith(self.registration.scope)) { try { await w.focus(); } catch (x) {} w.postMessage({ ldopen: { k: d.k, id: d.id, n: d.n, c: d.c } }); return; }
    await self.clients.openWindow(url);
  })());
});

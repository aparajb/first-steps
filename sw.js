// Bump VERSION whenever you change index.html so phones pick up the new copy.
const VERSION = 'firststeps-v7';
// Small status cache the page writes for push notifications; survives version bumps.
const STATUS = 'fs-status';
const FILES = ['./', './index.html', './manifest.webmanifest', './icons/icon-180.png', './icons/icon-192.png', './icons/icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
// Only clear this app's old copies: other apps on the same origin keep their caches.
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('firststeps-') && k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// Network first (so plan updates show up), falling back to the cache when offline.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request).then(res => {
      const copy = res.clone();
      caches.open(VERSION).then(c => c.put(e.request, copy));
      return res;
    }).catch(() => caches.match(e.request).then(r => r || caches.match('./index.html')))
  );
});

// Push reminders. Payloads are encrypted by the Worker and carry only { app, kind, reminder, title?, body? }.
// The text comes from the status the page last saved (see syncStatus in index.html), so no logs leave the phone.
// iOS revokes subscriptions that receive pushes without a visible notification, so always show one.
const pad = n => String(n).padStart(2, '0');
const localDate = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
const WHEN = { nerve1: 'morning', nerve2: 'midday', nerve3: 'evening' };
async function readStatus() {
  try {
    const res = await (await caches.open(STATUS)).match(new URL('fs-status.json', self.registration.scope).href);
    return res ? await res.json() : null;
  } catch (e) { return null; }
}
async function reminderText(data) {
  const kind = data.kind;
  if (kind === 'test') return { title: 'Reminders are working', body: 'This is how your reminders will look.', left: null };
  const st = await readStatus(), today = localDate(new Date());
  const fresh = st && st.date === today ? st : null;
  // No visit today yet: generic text; the badge shows today's full count if the page saved it yesterday
  const left = fresh ? fresh.left : st && st.tomorrow && st.tomorrow.date === today ? st.tomorrow.total : null;
  const leftTxt = n => n ? `${plural(n, 'exercise')} left today` : 'All done today.';
  if (kind === 'morning') {
    if (fresh && fresh.bedLeft === 0 && fresh.scored) return { title: 'Morning done', body: leftTxt(left), left };
    return { title: 'Before you get up', body: 'Bed routine, then rate your first 10 steps.', left };
  }
  if (WHEN[kind]) {
    const i = +kind.slice(-1) - 1, name = `Nerve slides · ${WHEN[kind]}`;
    if (fresh && fresh.nerve && fresh.nerve[i]) return { title: `${name} done ✓`, body: leftTxt(left), left };
    return { title: name, body: '8 each side, as the physio showed you.', left };
  }
  if (kind === 'evening' && fresh) return { title: leftTxt(left), body: 'Physio block · tap to finish', left };
  return { title: data.title || 'First Steps', body: data.body || 'Time for today\'s physio block.', left };
}
self.addEventListener('push', e => {
  let data = {};
  try { data = e.data ? e.data.json() : {}; } catch (err) {}
  e.waitUntil((async () => {
    const t = await reminderText(data);
    await self.registration.showNotification(t.title, { body: t.body, tag: data.kind || 'reminder', icon: 'icons/icon-192.png', data: { url: './' } });
    if (t.left !== null && self.navigator.setAppBadge) await (t.left ? self.navigator.setAppBadge(t.left) : self.navigator.clearAppBadge()).catch(() => {});
  })());
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    const open = list.find(c => new URL(c.url).pathname.startsWith(new URL(self.registration.scope).pathname));
    return open ? open.focus() : self.clients.openWindow('./');
  }));
});

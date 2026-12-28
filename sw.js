const PREFIX = 'italiano-master:';
const CACHE = PREFIX + 'v89';
const LEGACY = ["italiano-audited-v13", "italiano-final-audit-v9", "italiano-guided-v12", "italiano-plus-v10", "italiano-plus-v11", "italiano-release-v14"];
const ASSETS = [
  './hanoi-narration.js?v=3', './hanoi-continuous.js?v=11', './hanoi-calendar.css?v=14', './hanoi-workshops.js?v=3', './hanoi-guides.js?v=7', './hanoi-foundations.js?v=3', './hanoi-reader.js?v=7', './hanoi-sprint.js?v=10', './hanoi-calendar.js?v=12', './hanoi-transfer.js?v=11',
  './studio.css?v=3', './studio.js?v=10', './course-expansions.js?v=1', './firenze.webp', './mau.webm',
  './patches/vocab-examples-batch-5.json',
  './patches/vocab-examples-batch-4.json',
  './patches/vocab-examples-batch-3.json',
  './patches/vocab-examples-batch-2.json',
  './data/depth-extras.json', './data/answers-extra.json', './patches/vocab-examples-batch-1.json',
  './', './index.html', './curriculum.js?v=2', './italian-deep-practice.js?v=1',
  './study-style.css', './manifest.webmanifest', './icon.svg', './travel-atlas.js',
  './depth-data.js?v=7', './depth-runtime.js?v=3', './data/vocab-meta.json', './data/grammar-tables.json', './learning-plus.js?v=28', './learning-plus.css', './guided-flow.css?v=19', './focus-flow.css?v=5', './answer-alternatives.js?v=2', './depth-pages.js?v=1', './lesson-steps.js?v=5', './italian-ai-grader.js?v=9', './italian-ai-grader.css?v=6', './hanoi-history.js?v=13', './hanoi-study.js?v=3', './hanoi-lessons.js?v=4', './hanoi-talks.js?v=6', './hanoi-reread.js?v=4', './hanoi-roadmap.js?v=21', './guided-flow.js?v=47',
  './daily-review.js?v=4',
  './italian-tour-day.js?v=23', './italian-pronunciation.js?v=26',
  './italian-study-lessons.js?v=23',
  './lesson-patches.js?v=4', './italian-context-dialogues.js?v=4',
  './italian-checker.js?v=2', './italian-checker-ui.js?v=2', './study-upgrade.js?v=20', './verified-italian-lessons.js?v=16',
];

const scope = new URL(self.registration.scope);
const versioned = new Set(ASSETS.filter(asset => asset.includes('?v='))
  .map(asset => new URL(asset, scope).href));

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    const requests = ASSETS.map(asset => new Request(new URL(asset, scope), { cache: 'reload' }));
    await cache.addAll(requests);
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key !== CACHE &&
      (key.startsWith(PREFIX) || LEGACY.includes(key))).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== scope.origin || !url.pathname.startsWith(scope.pathname)) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    if (versioned.has(url.href)) {
      const saved = await cache.match(request);
      if (saved) return saved;
    }
    // Links shared with ?v=... still navigate to the same static app shell.
    // Never strip version parameters from JS, CSS or other subresources.
    const shell = request.mode === 'navigate' &&
      (url.pathname === scope.pathname || url.pathname === scope.pathname + 'index.html');
    const cacheKey = shell ? scope.href : request;
    try {
      const response = await fetch(request);
      if (response.ok) await cache.put(cacheKey, response.clone()).catch(() => {});
      return response;
    } catch {
      return (await cache.match(cacheKey)) || Response.error();
    }
  })());
});


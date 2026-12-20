/* Learn AI Interactive - Service Worker (v6: shell + active-locale chunks + Pyodide) */
const PYODIDE_BASE = 'https://cdn.jsdelivr.net/pyodide/v0.26.2/full/'
const CACHE_PREFIX = 'learnai-v6-'
let CACHE = CACHE_PREFIX + 'init'

const PRECACHE_ROUTES = [
  './',
  './learn/',
  './learn/python-basics/',
  './learn/numpy/',
  './learn/pandas/',
  './learn/matplotlib/',
  './playground/',
  './animations/',
  './projects/',
  './challenges/',
  './dashboard/',
  './glossary/',
  './settings/',
  './onboarding/',
  './manifest.webmanifest',
  PYODIDE_BASE + 'pyodide.js',
  PYODIDE_BASE + 'pyodide.asm.js',
  PYODIDE_BASE + 'pyodide.asm.wasm',
  PYODIDE_BASE + 'python_stdlib.zip'
]

/**
 * v6 W-1: sw-manifest.json is generated at build time (scripts/gen-sw-manifest.mjs):
 *   { buildId, shell: [urls], locales: { en: [urls], fa: [urls], zh: [urls], ... } }
 * - shell     = app shell chunks (framework + route chunks + css) -> precached at install
 * - locales.X = per-locale chunks: title/goal chunk for X, plus the body chunks the
 *               app resolves for X (fa -> fa bodies, en -> en bodies, the 8 fallback
 *               locales -> en bodies). The ACTIVE locale's list is precached at install
 *               (default en) and on every runtime locale change via postMessage.
 * - Chunks of OTHER locales are never precached; they are fetched on demand and
 *   cached after first use by the runtime fetch handler below.
 */
async function loadManifest() {
  try {
    const res = await fetch(new Request('./sw-manifest.json', { cache: 'reload' }))
    if (!res.ok) return null
    return await res.json()
  } catch {
    return null
  }
}

async function precacheList(cache, urls) {
  await Promise.allSettled(urls.map((u) => cache.add(new Request(u, { cache: 'reload' }))))
}

async function precacheLessons(cache) {
  try {
    const res = await fetch(new Request('./lessons-manifest.json', { cache: 'reload' }))
    if (!res.ok) return
    const routes = await res.json()
    if (Array.isArray(routes)) await precacheList(cache, routes)
  } catch {}
}

self.addEventListener('install', (event) => {
  self.skipWaiting()
  event.waitUntil(
    (async () => {
      const manifest = await loadManifest()
      CACHE = CACHE_PREFIX + (manifest && manifest.buildId ? String(manifest.buildId).slice(0, 12) : 'init')
      const cache = await caches.open(CACHE)
      await precacheList(cache, PRECACHE_ROUTES)
      if (manifest) {
        await precacheList(cache, manifest.shell || [])
        await precacheList(cache, (manifest.locales && manifest.locales.en) || [])
      }
      await precacheLessons(cache)
    })()
  )
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))).then(() => self.clients.claim())
    )
  )
})

// v6 W-1: the app announces the active locale; its chunks get precached so the
// next visit is fully offline. Other locales stay on-demand.
self.addEventListener('message', (event) => {
  const data = event.data || {}
  if (data.type !== 'learnai:locale' || !data.locale) return
  event.waitUntil(
    (async () => {
      const manifest = await loadManifest()
      const list = manifest && manifest.locales && manifest.locales[data.locale]
      if (!Array.isArray(list) || !list.length) return
      const cache = await caches.open(CACHE)
      const existing = await caches.match(list[0])
      if (existing) return // this build's locale chunks are already cached
      await precacheList(cache, list)
    })()
  )
})

const CDN_HOSTS = ['cdn.jsdelivr.net', 'fonts.googleapis.com', 'fonts.gstatic.com']

self.addEventListener('fetch', (event) => {
  const req = event.request
  if (req.method !== 'GET') return
  const url = new URL(req.url)

  const isSameOrigin = url.origin === self.location.origin
  const isCdn = CDN_HOSTS.includes(url.hostname)
  if (!isSameOrigin && !isCdn) return

  if (req.mode === 'navigate') {
    event.respondWith(
      caches.match(req).then((hit) => {
        const fetchPromise = fetch(req)
          .then((res) => {
            if (res && res.ok && isSameOrigin) {
              caches.open(CACHE).then((c) => c.put(req, res.clone()))
            }
            return res
          })
          .catch(() => caches.match('./'))
        return hit || fetchPromise
      })
    )
    return
  }

  event.respondWith(
    caches.open(CACHE).then(async (cache) => {
      const hit = await cache.match(req)
      const network = fetch(req)
        .then((res) => {
          if (res && (res.ok || res.type === 'opaque')) cache.put(req, res.clone())
          return res
        })
        .catch(() => null)
      if (hit) return hit
      const fresh = await network
      return fresh || new Response('', { status: 504 })
    })
  )
})

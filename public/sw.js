/* Learn AI Interactive - Service Worker (offline-first) */
const CACHE = 'learnai-v2'
const PYODIDE_BASE = 'https://cdn.jsdelivr.net/pyodide/v0.26.2/full/'
const PRECACHE = [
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

// F-10: precache ALL lesson routes + Pyodide core so lessons AND code execution
// work offline after the first visit. The lesson manifest is generated at build time.
async function precacheLessons(cache) {
  try {
    const res = await fetch(new Request('./lessons-manifest.json', { cache: 'reload' }))
    if (!res.ok) return
    const routes = await res.json()
    if (Array.isArray(routes)) {
      await Promise.allSettled(routes.map((r) => cache.add(new Request(r, { cache: 'reload' }))))
    }
  } catch {}
}

self.addEventListener('install', (event) => {
  self.skipWaiting()
  event.waitUntil(
    caches.open(CACHE).then((cache) =>
      Promise.allSettled(PRECACHE.map((url) => cache.add(new Request(url, { cache: 'reload' }))))
        .then(() => precacheLessons(cache))
    )
  )
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))).then(() => self.clients.claim())
    )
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

// public/sw.js — basit PWA service worker (offline shell + runtime cache)
const CACHE = 'linkdrive-v2'
const SHELL = ['/', '/index.html', '/logo.png', '/manifest.webmanifest']

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()))
})

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  )
})

self.addEventListener('fetch', (e) => {
  const { request } = e
  const url = new URL(request.url)

  // Yalnız same-origin GET; socket.io ve WS'e dokunma
  if (request.method !== 'GET' || url.origin !== self.location.origin) return
  if (url.pathname.startsWith('/socket.io/')) return

  // Sayfa gezinmeleri: network-first, offline'da cache'lenen shell
  if (request.mode === 'navigate') {
    e.respondWith(
      fetch(request).catch(() => caches.match('/index.html'))
    )
    return
  }

  // Statik dosyalar: cache-first, yoksa çek + cache'e koy (stale-while-revalidate)
  e.respondWith(
    caches.match(request).then((cached) => {
      const fetchPromise = fetch(request).then((res) => {
        // Zehirlenme koruması: bir asset isteğine SPA fallback'i (index.html)
        // text/html olarak dönebilir (Netlify /* → /index.html 200). Bunu
        // JS/CSS adresi altında cache'lersek modül MIME hatası kalıcı olur.
        const ct = res.headers.get('content-type') || ''
        const isHtml = ct.includes('text/html')
        if (res.ok && !isHtml) {
          const clone = res.clone()
          caches.open(CACHE).then((c) => c.put(request, clone))
        }
        return res
      }).catch(() => cached)
      return cached || fetchPromise
    })
  )
})

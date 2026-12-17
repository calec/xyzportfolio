// The previous version of cale.xyz (Gatsby) installed an offline service worker
// that can keep serving the old site from cache. This replacement clears those
// caches, unregisters itself, and reloads open tabs onto the live site.
self.addEventListener("install", () => self.skipWaiting())
self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys()
      await Promise.all(keys.map((k) => caches.delete(k)))
      await self.registration.unregister()
      const tabs = await self.clients.matchAll({ type: "window" })
      tabs.forEach((tab) => tab.navigate(tab.url))
    })()
  )
})

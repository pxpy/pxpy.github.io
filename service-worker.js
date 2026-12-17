/**
 * Welcome to your Workbox-powered service worker!
 *
 * You'll need to register this file in your web app and you should
 * disable HTTP caching for this file too.
 * See https://goo.gl/nhQhGp
 *
 * The rest of the code is auto-generated. Please don't update this file
 * directly; instead, make changes to your Workbox build configuration
 * and re-run your build process.
 * See https://goo.gl/2aRDsh
 */

importScripts("https://storage.googleapis.com/workbox-cdn/releases/4.3.1/workbox-sw.js");

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

/**
 * The workboxSW.precacheAndRoute() method efficiently caches and responds to
 * requests for URLs in the manifest.
 * See https://goo.gl/S9QRab
 */
self.__precacheManifest = [
  {
    "url": "assets/js/app.85a722b4.js",
    "revision": "11df37ceac2689c7deb6295c78aed622"
  },
  {
    "url": "assets/css/0.styles.18ac1f54.css",
    "revision": "587a93cde9ae38559cb0fb956d14f62b"
  },
  {
    "url": "assets/fonts/iconfont.938fa69e.woff",
    "revision": "938fa69ea89bccb0f20d643cc5f07cbe"
  },
  {
    "url": "assets/fonts/iconfont.ecabaf00.ttf",
    "revision": "ecabaf00c2c5be9907d524bb21a0f0dc"
  },
  {
    "url": "favicon.ico",
    "revision": "c9f3d10342eca40504b03e308bf06988"
  },
  {
    "url": "favicon.svg",
    "revision": "2985757bc1f3b9d36d582539c43e6a54"
  },
  {
    "url": "logo.png",
    "revision": "8505dd82fda7d88d2510f5c995499523"
  },
  {
    "url": "logo192.png",
    "revision": "3080d24fda2385c14f50833ef61650b6"
  },
  {
    "url": "logo288.png",
    "revision": "889ea0e28ddbb9b861ce02340e8123c3"
  },
  {
    "url": "logo52.png",
    "revision": "80f0bdc495dff0a9d6bc7bc1a2230aa3"
  },
  {
    "url": "manifest.json",
    "revision": "b59d6479dc18b8b3a1824e80bf74b635"
  }
].concat(self.__precacheManifest || []);
workbox.precaching.precacheAndRoute(self.__precacheManifest, {});

workbox.precaching.cleanupOutdatedCaches();

workbox.routing.registerRoute(/^https:\/\/blog\.panxin\.me\/assets\/js\/.*\.js(?:\?.*)?$/, new workbox.strategies.StaleWhileRevalidate({ "cacheName":"blog-js", plugins: [new workbox.expiration.Plugin({ maxEntries: 200, maxAgeSeconds: 2592000, purgeOnQuotaError: false })] }), 'GET');
workbox.routing.registerRoute(/^https:\/\/blog\.panxin\.me\/.*\.html(?:\?.*)?$/, new workbox.strategies.NetworkFirst({ "cacheName":"blog-pages","networkTimeoutSeconds":3, plugins: [new workbox.expiration.Plugin({ maxEntries: 150, maxAgeSeconds: 2592000, purgeOnQuotaError: false })] }), 'GET');
workbox.routing.registerRoute(/^https:\/\/blog\.panxin\.me\/(?:[^?#]*\/)?(?:\?.*)?$/, new workbox.strategies.NetworkFirst({ "cacheName":"blog-pages","networkTimeoutSeconds":3, plugins: [new workbox.expiration.Plugin({ maxEntries: 150, maxAgeSeconds: 2592000, purgeOnQuotaError: false })] }), 'GET');
addEventListener('message', event => {
  const replyPort = event.ports[0]
  const message = event.data
  if (replyPort && message && message.type === 'skip-waiting') {
    event.waitUntil(
      self.skipWaiting().then(
        () => replyPort.postMessage({ error: null }),
        error => replyPort.postMessage({ error })
      )
    )
  }
})

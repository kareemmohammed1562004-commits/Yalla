/* ============================================================
   Service Worker — يخلي الموقع يشتغل كتطبيق على الموبايل (PWA)
   لو غيّرت أي ملف، غيّر رقم CACHE_VERSION عشان التحديث يوصل للمستخدم.
   ============================================================ */
const CACHE_VERSION = "yalla-v27";

// الملفات الأساسية اللي بتتخزن أول مرة
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./style.css",
  "./script.js",
  "./manifest.json",
];

// التثبيت: نزّل الملفات للكاش
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_VERSION)
      .then((cache) =>
        // لو ملف واحد فشل، منوقفش التثبيت كله
        Promise.all(CORE_ASSETS.map((url) => cache.add(url).catch(() => null))),
      )
      .then(() => self.skipWaiting()),
  );
});

// التفعيل: امسح النسخ القديمة
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys.filter((k) => k !== CACHE_VERSION).map((k) => caches.delete(k)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

// الجلب: صفحات HTML من الشبكة الأول (عشان التحديثات)، والباقي من الكاش
self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);
  if (url.origin !== location.origin) return; // خطوط جوجل وغيرها: من الشبكة مباشرة

  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE_VERSION).then((c) => c.put(req, copy));
          return res;
        })
        .catch(() => caches.match("./index.html")),
    );
    return;
  }

  event.respondWith(
    caches.match(req).then(
      (hit) =>
        hit ||
        fetch(req)
          .then((res) => {
            const copy = res.clone();
            caches.open(CACHE_VERSION).then((c) => c.put(req, copy));
            return res;
          })
          .catch(() => hit),
    ),
  );
});

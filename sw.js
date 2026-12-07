// Service worker mínimo: hace que el navegador ofrezca "Instalar app". No guarda nada en caché
// (siempre se abre la versión publicada más nueva).
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});

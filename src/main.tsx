import { createRoot } from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';
import 'leaflet/dist/leaflet.css';
import App from './App.tsx';
import { ErrorBoundary } from './components/ErrorBoundary.tsx';
import './index.css';

// In dev mode, proactively unregister any stale Service Worker so old cached bundles cannot hijack preview.
// In production, register PWA Service Worker and immediately reload when a newer bundle activates.
try {
  if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
    if (import.meta.env.DEV) {
      navigator.serviceWorker
        .getRegistrations()
        .then((regs) => Promise.all(regs.map((r) => r.unregister())))
        .catch(() => undefined);
      if ('caches' in window) {
        window.caches
          .keys()
          .then((keys) => Promise.all(keys.map((k) => window.caches.delete(k))))
          .catch(() => undefined);
      }
    } else {
      let swReloaded = false;
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (swReloaded) return;
        const cooldownKey = 'cz23_sw_reload_ts';
        const lastReload = Number(window.sessionStorage.getItem(cooldownKey) || '0');
        if (Date.now() - lastReload < 10_000) return;
        swReloaded = true;
        window.sessionStorage.setItem(cooldownKey, String(Date.now()));
        window.location.reload();
      });

      const updateSW = registerSW({
        immediate: true,
        onRegisteredSW(_swUrl, registration) {
          if (registration) {
            registration.update().catch(() => undefined);
            window.setInterval(() => {
              registration.update().catch(() => undefined);
            }, 2 * 60 * 1000);
            document.addEventListener('visibilitychange', () => {
              if (document.visibilityState === 'visible') {
                registration.update().catch(() => undefined);
              }
            });
          }
        },
        onNeedRefresh() {
          updateSW(true).catch(() => undefined);
        },
        onRegisterError(error) {
          console.warn('Service Worker registration skipped:', error);
        },
      });
    }
  }
} catch (err) {
  console.warn('Service Worker unavailable in this browser context:', err);
}

if (typeof window !== 'undefined') {
  window.addEventListener('vite:preloadError', (event) => {
    const key = 'cz23_vite_preload_reloaded';
    if (!window.sessionStorage.getItem(key)) {
      event.preventDefault();
      window.sessionStorage.setItem(key, '1');
      window.location.reload();
    }
  });
}

createRoot(document.getElementById('root')!).render(
  <ErrorBoundary>
    <App />
  </ErrorBoundary>
);

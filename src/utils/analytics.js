// Módulo de analítica listo para Google Analytics 4 (GA4) y Meta Pixel (Facebook/Instagram)
// Activa automáticamente el tracking cuando existan VITE_GA_MEASUREMENT_ID y/o VITE_META_PIXEL_ID en Vercel.

let initialized = false;

export function initAnalytics() {
  if (initialized || typeof window === 'undefined') return;
  initialized = true;

  const gaId = import.meta.env.VITE_GA_MEASUREMENT_ID;
  const pixelId = import.meta.env.VITE_META_PIXEL_ID;

  // 1. Google Analytics 4
  if (gaId && typeof gaId === 'string' && gaId.trim()) {
    const cleanGa = gaId.trim();
    const s = document.createElement('script');
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(cleanGa)}`;
    document.head.appendChild(s);

    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() {
      window.dataLayer.push(arguments);
    };
    window.gtag('js', new Date());
    window.gtag('config', cleanGa);
  }

  // 2. Meta Pixel (Facebook / Instagram Ads)
  if (pixelId && typeof pixelId === 'string' && pixelId.trim()) {
    const cleanPixel = pixelId.trim();
    if (!window.fbq) {
      const fbq = function (...args) {
        if (fbq.callMethod) {
          fbq.callMethod.apply(fbq, args);
        } else {
          fbq.queue.push(args);
        }
      };
      fbq.push = fbq;
      fbq.loaded = true;
      fbq.version = '2.0';
      fbq.queue = [];
      window.fbq = fbq;
      if (!window._fbq) window._fbq = fbq;

      const s = document.createElement('script');
      s.async = true;
      s.src = 'https://connect.facebook.net/en_US/fbevents.js';
      document.head.appendChild(s);
    }
    window.fbq('init', cleanPixel);
    window.fbq('track', 'PageView');
  }
}

/**
 * Envía un evento de conversión a GA4 y Meta Pixel (si están configurados)
 */
export function trackEvent(eventName, params = {}) {
  if (typeof window === 'undefined') return;
  try {
    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, params);
    }
    if (typeof window.fbq === 'function') {
      const standardMap = {
        cotizar_whatsapp: 'Contact',
        cotizar_multiple_whatsapp: 'Lead',
        compartir_producto: 'ViewContent',
        inscribir_comercio: 'Lead',
        ver_planes: 'ViewContent',
      };
      const fbEvent = standardMap[eventName];
      if (fbEvent) {
        window.fbq('track', fbEvent, params);
      } else {
        window.fbq('trackCustom', eventName, params);
      }
    }
  } catch {
    // No bloquear nunca la navegación del usuario
  }
}

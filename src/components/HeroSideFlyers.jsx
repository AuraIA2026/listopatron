import React, { useEffect, useState } from 'react';
import './HeroSideFlyers.css';
import { trackEvent } from '../utils/analytics';

const WA_NUMBER = '18099090455';
const waUrl = (text) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;

const BOLSAS_WA_URL = waUrl(
  '¡Hola Listo Patrón! Quiero cotizar trabajos de bolsas de papel con mi logo y aprovechar el 30% OFF.'
);
const COMBO_WA_URL = waUrl(
  '¡Hola Listo Patrón! Quiero cotizar un combo completo de empaques (bolsa, caja y vaso) con mi logo.'
);
const SOPORTE_WA_URL = waUrl(
  '¡Hola Listo Patrón! Necesito información sobre sus servicios, bolsas personalizadas o registro de comercio.'
);
const HELLOU_URL = 'https://hellou-three.vercel.app/';
const PEDIDOS_URL = 'https://listopatron.vercel.app/?page=mandame';
const UNIFORMES_WA_URL = waUrl(
  '¡Hola Listo Patrón! Quiero cotizar uniformes de trabajo personalizados con el logo de mi negocio.'
);
const POS_URL = 'https://pedidoslisto.vercel.app';
const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=com.listopatron.app&pcampaignid=web_share';
const APP_STORE_URL = 'https://apps.apple.com/do/app/listo-patron/id6799846724';

const PARTNER_SLIDES = [
  { src: '/assets/partner/partner_woman.png', alt: 'Comercio aliado Listo Patrón', tag: 'COMERCIO ALIADO', caption: 'Tu local vendiendo más hoy' },
  { src: '/assets/partner/delivery_rider.png', alt: 'Motorista PedidosListo entregando orden', tag: 'FLOTA EN RD', caption: 'Motoristas en ~15 min' },
  { src: '/assets/partner/delivery_food.png', alt: 'Órdenes listas para delivery', tag: 'ÓRDENES EN VIVO', caption: 'Restaurantes y colmados' },
  { src: '/assets/partner/partner_woman.jpg', alt: 'Dueña de cafetería con pedido listo', tag: 'SIN COMISIÓN', caption: 'Caja + NCF incluidos' },
];
const PARTNER_PERKS = [
  'Motoristas en ~15 min',
  'Caja + NCF gratis',
  'Sin equipos extra',
  'Más ventas 24/7',
];

const HELLOU_SLIDES = [
  { src: '/assets/hellou/hellou_screen_home.jpg', alt: 'Pantalla principal de HELLOU App', tag: 'SUPER-APP SOCIAL', caption: 'Conecta. Comparte. Descubre.' },
  { src: '/assets/hellou/hellou_screen_feed.jpg', alt: 'Feed e historias de HELLOU', tag: 'FEED 4K + HISTORIAS', caption: 'Filtros Pro y reacciones' },
  { src: '/assets/hellou/hellou_screen_live.jpg', alt: 'Salas en vivo y comunidad HELLOU', tag: 'LIVE & AUDIO ROOMS', caption: 'Salas en vivo + Copilot IA' },
  { src: '/assets/hellou/hellou_screen_perfil.jpg', alt: 'Perfil de creador en HELLOU', tag: 'PERFIL CREADOR', caption: 'Reels, Dúos y La Plasita' },
];
const HELLOU_PERKS = [
  'Cámara AR + Filtros Pro',
  'Reels, Historias y Dúos',
  'Live y Salas de Audio',
  'HELLOU Copilot IA',
  'La Plasita Marketplace',
];

const BOLSAS_SLIDES = [
  { src: '/tienda/bolsa1.jpg', alt: 'Bolsas de papel personalizadas para delivery', tag: 'IMPRESIÓN FULL', caption: 'Tu logo en cada entrega' },
  { src: '/tienda/bolsa2.jpg', alt: 'Bolsa de papel roja personalizada', tag: 'ESTILO PRO', caption: 'Empaques que enamoran' },
  { src: '/tienda/bolsa5.jpg', alt: 'Bolsa kraft ecológica impresa', tag: 'KRAFT ECO', caption: 'Papel fuerte y natural' },
  { src: '/tienda/bolsa4.jpg', alt: 'Bolsa de papel con asas', tag: 'CON ASAS', caption: 'Listas para llevar' },
  { src: '/tienda/bolsa6.jpg', alt: 'Cajas y estuches personalizados', tag: 'CAJAS Y MÁS', caption: 'Burgers, hot dogs y combos' },
  { src: '/tienda/bolsa8.jpg', alt: 'Empaque completo bolsa y vaso', tag: 'PACK MARCA', caption: 'Bolsa, vaso y uniforme' },
];
const BOLSAS_PERKS = [
  'Diseño a tu medida',
  'Papel kraft resistente',
  'Envíos a todo RD',
  '30% OFF tiempo limitado',
];

const ROPA_SLIDES = [
  { src: '/tienda/ropa/chaleco.jpg', alt: 'Chaleco de seguridad multibolsillos', tag: 'RD$ 890', caption: 'Chaleco Hi-Vis Pro' },
  { src: '/tienda/ropa/overol_reflectivo.jpg', alt: 'Overol naranja reflectivo', tag: 'RD$ 3,600', caption: 'Overol Reflectivo' },
  { src: '/tienda/ropa/chaqueta_frente.jpg', alt: 'Chaqueta Softshell Hi-Vis', tag: 'RD$ 4,750', caption: 'Chaqueta Softshell' },
  { src: '/tienda/ropa/pantalon_amarillo.jpg', alt: 'Pantalón alta visibilidad', tag: 'RD$ 4,260', caption: 'Pantalón Alta Vis.' },
  { src: '/tienda/ropa/cinturon.jpg', alt: 'Cinturón porta herramientas', tag: 'RD$ 3,250', caption: 'Cinturón de Trabajo' },
];
const ROPA_PERKS = [
  'Stock inmediato en RD',
  'Alta visibilidad y reflejo',
  'Envío rápido nacional',
];

const COMBOS_SLIDES = [
  { src: '/tienda/bolsa9.jpg', alt: 'Combo de bolsa y vaso con marca', tag: 'COMBO FULL', caption: 'Bolsa + Vaso + Marca' },
  { src: '/tienda/bolsa10.jpg', alt: 'Empaque profesional personalizado', tag: 'CALIDAD PRO', caption: 'Tinta nítida y firme' },
  { src: '/tienda/bolsa7.jpg', alt: 'Bolsa de papel impresa', tag: 'POR MAYOR', caption: 'Precios de fábrica' },
  { src: '/tienda/bolsa3.jpg', alt: 'Empaques creativos a medida', tag: 'A TU ESTILO', caption: 'Destaca tu restaurante' },
];

const UNIFORMES_SLIDES = [
  { src: '/tienda/ropa/overol_naranja.jpg', alt: 'Overol industrial personalizado', tag: 'OVEROLES', caption: 'Bordado o estampado' },
  { src: '/tienda/ropa/chaqueta_espalda.jpg', alt: 'Chaqueta reflectiva de trabajo', tag: 'CHAQUETAS', caption: 'Alta visibilidad RD' },
  { src: '/tienda/ropa/pantalon_negro_naranja.jpg', alt: 'Pantalón cargo de trabajo', tag: 'PANTALONES', caption: 'Cargo multibolsillos' },
  { src: '/tienda/ropa/cinturon_uso.jpg', alt: 'Cinturón porta herramientas en uso', tag: 'EQUIPAMIENTO', caption: 'Para todo tu equipo' },
];

const PLAN_ITEMS = [
  { name: 'PLAN BÁSICO', price: 'RD$ 500', note: 'Ideal para iniciar' },
  { name: 'PLAN GOLD', price: 'RD$ 1,000', note: '8 contratos / mes' },
  { name: 'PLATINUM', price: 'RD$ 2,000', note: 'Prioridad en búsquedas' },
  { name: 'PLAN VIP', price: 'IND.', note: 'Exposición máxima' },
];

const SERVICIOS_LIST = [
  'Plomería',
  'Electricidad',
  'Aires A/C',
  'Pintura',
  'Mecánica',
  'Limpieza',
];

function useAutoIndex(length, intervalMs, delayMs = 0, paused = false) {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    if (paused || length <= 1) return;
    let id = null;
    const kick = setTimeout(() => {
      if (delayMs > 0) setIdx((p) => (p + 1) % length);
      id = setInterval(() => {
        setIdx((p) => (p + 1) % length);
      }, intervalMs);
    }, delayMs);
    return () => {
      clearTimeout(kick);
      if (id) clearInterval(id);
    };
  }, [length, intervalMs, delayMs, paused]);
  return [idx, setIdx];
}

function SlideStage({ slides, idx, paused, intervalMs, variant = 'dark', imgClass = '', onDot }) {
  const active = slides[idx] || slides[0];
  return (
    <div className={`sq-stage is-${variant}`}>
      <div className="sq-progress" aria-hidden="true">
        <span
          key={`pr-${variant}-${idx}-${paused}`}
          className="sq-progress-bar"
          style={{ animationDuration: `${intervalMs}ms` }}
        />
      </div>
      {slides.map((s, k) => (
        <div
          key={s.src}
          className={`sq-slide ${k === idx ? 'is-active' : ''}`}
          aria-hidden={k !== idx}
        >
          <img
            src={s.src}
            alt={s.alt}
            loading={k === 0 ? 'eager' : 'lazy'}
            decoding="async"
            className={`sq-img ${imgClass}`}
          />
        </div>
      ))}
      <div className={`sq-vignette is-${variant}`} aria-hidden="true" />
      <div key={`cap-${variant}-${idx}`} className="sq-caption">
        <span className="sq-cap-tag">{active.tag}</span>
        <strong className="sq-cap-text">{active.caption}</strong>
      </div>
      <div className="sq-dots" onClick={(e) => e.stopPropagation()}>
        {slides.map((s, k) => (
          <button
            key={s.src}
            type="button"
            className={k === idx ? 'is-active' : ''}
            aria-label={`Slide ${k + 1}`}
            onClick={() => onDot && onDot(k)}
          />
        ))}
      </div>
    </div>
  );
}

/* ==========================================================================
   BLOQUES INDIVIDUALES DE PUBLICIDAD (ESQUINAS CUADRADAS · ANIMADOS)
   ========================================================================== */

export function PartnerAdBlock({ onOpenPartner, grow = false }) {
  const [paused, setPaused] = useState(false);
  const [idx, setIdx] = useAutoIndex(PARTNER_SLIDES.length, 3800, 0, paused);
  const open = (e) => {
    if (e) e.stopPropagation();
    trackEvent('skyscraper_partner_click', { slide: idx + 1 });
    if (onOpenPartner) onOpenPartner();
  };

  return (
    <article
      className={`sq-ad sq-ad--partner ${paused ? 'is-paused' : ''} ${grow ? 'is-grow' : ''}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onClick={open}
    >
      <div className="sq-ad-border-bar" aria-hidden="true" />
      <div className="sq-sheen" aria-hidden="true" />
      <div className="sq-head">
        <span className="sq-pill sq-pill--live">
          <i className="sq-live-dot" aria-hidden="true" />
          PARTNER RD
        </span>
        <span className="sq-stamp sq-stamp--red"><b>90</b><small>DÍAS</small></span>
      </div>
      <div className="sq-title-box">
        <span className="sq-eyebrow">Comercios</span>
        <h3 className="sq-title sq-shimmer-warm">3 MESES<br />GRATIS</h3>
      </div>
      <SlideStage
        slides={PARTNER_SLIDES}
        idx={idx}
        paused={paused}
        intervalMs={3800}
        variant="dark"
        onDot={setIdx}
      />
      <div className="sq-ticker">
        <span key={`pt-${idx}`} className="sq-ticker-text">
          {PARTNER_PERKS[idx % PARTNER_PERKS.length]}
        </span>
      </div>
      <button type="button" className="sq-cta sq-cta--orange" onClick={open}>
        Inscribir Local <span>→</span>
      </button>
    </article>
  );
}

export function HellouAdBlock({ grow = false }) {
  const [paused, setPaused] = useState(false);
  const [idx, setIdx] = useAutoIndex(HELLOU_SLIDES.length, 4000, 1200, paused);
  const open = (e) => {
    if (e) e.stopPropagation();
    trackEvent('skyscraper_hellou_click', { slide: idx + 1 });
    window.open(HELLOU_URL, '_blank', 'noopener,noreferrer');
  };

  return (
    <article
      className={`sq-ad sq-ad--hellou ${paused ? 'is-paused' : ''} ${grow ? 'is-grow' : ''}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onClick={open}
    >
      <div className="sq-hellou-rail" aria-hidden="true" />
      <div className="sq-sheen is-neon" aria-hidden="true" />
      <div className="sq-head">
        <span className="sq-pill sq-pill--neon">
          <i className="sq-neon-dot" aria-hidden="true" />
          NUEVA APP
        </span>
        <span className="sq-badge-ai">IA</span>
      </div>
      <div className="sq-hellou-brand">
        <img src="/assets/hellou_logo.png" alt="HELLOU App" className="sq-hellou-logo" />
        <p className="sq-hellou-sub">Social · Reels · Live · AI</p>
      </div>
      <SlideStage
        slides={HELLOU_SLIDES}
        idx={idx}
        paused={paused}
        intervalMs={4000}
        variant="neon"
        imgClass="sq-img--phone"
        onDot={setIdx}
      />
      <div className="sq-hellou-chips" aria-hidden="true">
        <span>AR</span>
        <span>Reels</span>
        <span>Live</span>
        <span>La Plasita</span>
      </div>
      <div className="sq-ticker is-neon">
        <span key={`ht-${idx}`} className="sq-ticker-text">
          {HELLOU_PERKS[idx % HELLOU_PERKS.length]}
        </span>
      </div>
      <button type="button" className="sq-cta sq-cta--hellou" onClick={open}>
        Explorar Hellou <span>→</span>
      </button>
    </article>
  );
}

export function PlanesAdBlock({ onOpenPlans }) {
  const [idx] = useAutoIndex(PLAN_ITEMS.length, 3200, 600, false);
  const active = PLAN_ITEMS[idx];
  const open = (e) => {
    if (e) e.stopPropagation();
    trackEvent('skyscraper_planes_click', { plan: active.name });
    if (onOpenPlans) onOpenPlans();
  };

  return (
    <article className="sq-ad sq-ad--planes" onClick={open}>
      <div className="sq-sheen" aria-hidden="true" />
      <div className="sq-head">
        <span className="sq-pill sq-pill--gold">LISTO PRO</span>
        <span className="sq-stamp sq-stamp--dark"><b>0%</b><small>COM.</small></span>
      </div>
      <div className="sq-title-box">
        <span className="sq-eyebrow is-gold">Planes para Expertos</span>
        <h3 className="sq-title sq-shimmer-gold">MÁS<br />CLIENTES</h3>
      </div>
      <div key={`pl-${idx}`} className="sq-plan-spotlight">
        <span className="sq-plan-name">{active.name}</span>
        <strong className="sq-plan-price">{active.price}</strong>
        <small className="sq-plan-note">{active.note}</small>
      </div>
      <div className="sq-plan-bars" aria-hidden="true">
        {PLAN_ITEMS.map((p, k) => (
          <span key={p.name} className={k === idx ? 'is-active' : ''} />
        ))}
      </div>
      <p className="sq-mini-copy">3 meses gratis para profesionales verificados en RD.</p>
      <button type="button" className="sq-cta sq-cta--gold" onClick={open}>
        Ver Planes Pro <span>→</span>
      </button>
    </article>
  );
}

export function PedidosAdBlock() {
  const open = (e) => {
    if (e) e.stopPropagation();
    trackEvent('skyscraper_pedidos_click', {});
    window.location.href = PEDIDOS_URL;
  };
  return (
    <article className="sq-ad sq-ad--pedidos" onClick={open}>
      <div className="sq-sheen" aria-hidden="true" />
      <div className="sq-head">
        <span className="sq-pill sq-pill--fire">DELIVERY</span>
        <span className="sq-speed-tag">~15m</span>
      </div>
      <div className="sq-title-box">
        <span className="sq-eyebrow is-cream">PedidosListo</span>
        <h3 className="sq-title is-white">¿TIENES<br />HAMBRE?</h3>
      </div>
      <div className="sq-photo-box">
        <img src="/assets/partner/delivery_food.png" alt="Comida criolla y burgers en PedidosListo" loading="lazy" />
      </div>
      <p className="sq-mini-copy is-light">Restaurantes, colmados y farmacias directo a tu puerta.</p>
      <button type="button" className="sq-cta sq-cta--white" onClick={open}>
        Pedir Ahora <span>→</span>
      </button>
    </article>
  );
}

export function MiComercioAdBlock() {
  const open = (e) => {
    if (e) e.stopPropagation();
    trackEvent('skyscraper_micomercio_click', {});
    window.open(POS_URL, '_blank', 'noopener,noreferrer');
  };
  return (
    <article className="sq-ad sq-ad--pos" onClick={open}>
      <div className="sq-sheen" aria-hidden="true" />
      <div className="sq-head">
        <span className="sq-pill sq-pill--orange-solid">MI COMERCIO</span>
        <span className="sq-speed-tag">NCF</span>
      </div>
      <div className="sq-title-box">
        <span className="sq-eyebrow is-gold">Sistema POS Gratis</span>
        <h3 className="sq-title is-white">CAJA +<br />FACTURAS</h3>
      </div>
      <ul className="sq-feature-list">
        <li>Comprobantes B01 · B02</li>
        <li>Cocina, mesas y órdenes</li>
        <li>Cuadre y reportes Excel</li>
        <li>Funciona en celular o PC</li>
      </ul>
      <button type="button" className="sq-cta sq-cta--orange" onClick={open}>
        Ver Sistema <span>→</span>
      </button>
    </article>
  );
}

export function SeguridadAdBlock() {
  const go = (e) => {
    if (e) e.stopPropagation();
    const el = document.getElementById('buscar-servicios');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };
  return (
    <article className="sq-ad sq-ad--trust" onClick={go}>
      <div className="sq-sheen" aria-hidden="true" />
      <div className="sq-head">
        <span className="sq-pill sq-pill--live">
          <i className="sq-live-dot" aria-hidden="true" />
          VERIFICADO
        </span>
        <span className="sq-speed-tag">RD</span>
      </div>
      <div className="sq-title-box">
        <span className="sq-eyebrow is-cyan">Garantía Total</span>
        <h3 className="sq-title is-white">TRATO<br />SEGURO</h3>
      </div>
      <div className="sq-photo-box sq-photo-box--wide">
        <img src="/assets/partner/partner_woman.jpg" alt="Profesional y comercio verificado en Listo Patrón" loading="lazy" />
      </div>
      <div className="sq-trust-stats">
        <div><strong>500+</strong><span>Expertos</span></div>
        <div><strong>4.9★</strong><span>Calificación</span></div>
      </div>
      <button type="button" className="sq-cta sq-cta--cyan" onClick={go}>
        Contratar Hoy <span>→</span>
      </button>
    </article>
  );
}

export function MotoristasAdBlock() {
  const open = (e) => {
    if (e) e.stopPropagation();
    trackEvent('skyscraper_motoristas_click', {});
    window.location.href = PEDIDOS_URL;
  };
  return (
    <article className="sq-ad sq-ad--moto" onClick={open}>
      <div className="sq-sheen" aria-hidden="true" />
      <div className="sq-head">
        <span className="sq-pill sq-pill--fire">FLOTA RD</span>
        <span className="sq-speed-tag is-gold">GPS</span>
      </div>
      <div className="sq-title-box">
        <span className="sq-eyebrow is-cream">Envíos Express</span>
        <h3 className="sq-title is-white">MOTORISTA<br />EN 15 MIN</h3>
      </div>
      <div className="sq-photo-box sq-photo-box--wide">
        <img src="/assets/partner/delivery_rider.png" alt="Motorista PedidosListo entregando pedido" loading="lazy" />
      </div>
      <p className="sq-mini-copy is-light">Mochilas térmicas oficiales y rastreo en tiempo real.</p>
      <button type="button" className="sq-cta sq-cta--white" onClick={open}>
        Pedir Delivery <span>→</span>
      </button>
    </article>
  );
}

export function UniformesAdBlock() {
  const [paused, setPaused] = useState(false);
  const [idx, setIdx] = useAutoIndex(UNIFORMES_SLIDES.length, 3900, 1100, paused);
  const open = (e) => {
    if (e) e.stopPropagation();
    trackEvent('skyscraper_uniformes_click', { slide: idx + 1 });
    window.open(UNIFORMES_WA_URL, '_blank', 'noopener,noreferrer');
  };
  return (
    <article
      className={`sq-ad sq-ad--uniformes ${paused ? 'is-paused' : ''}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onClick={open}
    >
      <div className="sq-sheen" aria-hidden="true" />
      <div className="sq-head">
        <span className="sq-pill sq-pill--gold">EMPRESAS</span>
        <span className="sq-speed-tag is-gold">LOGO</span>
      </div>
      <div className="sq-title-box">
        <span className="sq-eyebrow is-gold">Para tu Equipo</span>
        <h3 className="sq-title sq-shimmer-gold">UNIFORMES<br />PRO</h3>
      </div>
      <SlideStage
        slides={UNIFORMES_SLIDES}
        idx={idx}
        paused={paused}
        intervalMs={3900}
        variant="light"
        imgClass="sq-img--contain"
        onDot={setIdx}
      />
      <button type="button" className="sq-cta sq-cta--gold" onClick={open}>
        Cotizar Equipo <span>→</span>
      </button>
    </article>
  );
}

export function AppDownloadAdBlock() {
  return (
    <article className="sq-ad sq-ad--app">
      <div className="sq-sheen" aria-hidden="true" />
      <img src="/assets/logo_esquina.png" alt="Listo Patrón" className="sq-app-logo" />
      <h4 className="sq-app-title">Lleva Listo Patrón en tu celular</h4>
      <p className="sq-mini-copy is-light">Disponible gratis en iOS y Android para toda RD.</p>
      <div className="sq-store-stack">
        <a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer" aria-label="Google Play">
          <img
            src="/assets/google_play_badge.png"
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = 'https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg';
            }}
            alt="Google Play"
          />
        </a>
        <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer" aria-label="App Store">
          <img
            src="/assets/app_store_badge.png"
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = 'https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg';
            }}
            alt="App Store"
          />
        </a>
      </div>
    </article>
  );
}

export function BolsasAdBlock({ onCustomize, grow = false }) {
  const [paused, setPaused] = useState(false);
  const [idx, setIdx] = useAutoIndex(BOLSAS_SLIDES.length, 3800, 1900, paused);
  const customize = (e) => {
    if (e) e.stopPropagation();
    trackEvent('skyscraper_bolsas_customize', { slide: idx + 1 });
    if (onCustomize) onCustomize();
    else window.location.href = '/?page=shop&customizer=1';
  };
  const quote = (e) => {
    e.stopPropagation();
    trackEvent('skyscraper_bolsas_whatsapp', { slide: idx + 1 });
    window.open(BOLSAS_WA_URL, '_blank', 'noopener,noreferrer');
  };

  return (
    <article
      className={`sq-ad sq-ad--bolsas ${paused ? 'is-paused' : ''} ${grow ? 'is-grow' : ''}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onClick={customize}
    >
      <div className="sq-ad-border-bar is-gold" aria-hidden="true" />
      <div className="sq-sheen is-bright" aria-hidden="true" />
      <div className="sq-head">
        <span className="sq-pill sq-pill--kraft">✦ FÁBRICA RD</span>
        <span className="sq-stamp sq-stamp--gold"><b>30%</b><small>OFF</small></span>
      </div>
      <div className="sq-title-box">
        <span className="sq-eyebrow is-kraft">Con tu logo</span>
        <h3 className="sq-title sq-shimmer-kraft">BOLSAS<br />DE PAPEL</h3>
      </div>
      <SlideStage
        slides={BOLSAS_SLIDES}
        idx={idx}
        paused={paused}
        intervalMs={3800}
        variant="kraft"
        onDot={setIdx}
      />
      <div className="sq-ticker is-kraft">
        <span key={`bt-${idx}`} className="sq-ticker-text">
          {BOLSAS_PERKS[idx % BOLSAS_PERKS.length]}
        </span>
      </div>
      <div className="sq-btn-stack">
        <button type="button" className="sq-cta sq-cta--dark" onClick={customize}>
          Personalizar <span>→</span>
        </button>
        <button type="button" className="sq-cta-sec" onClick={quote}>
          Cotizar WhatsApp
        </button>
      </div>
    </article>
  );
}

export function RopaAdBlock({ onOpenShop }) {
  const [paused, setPaused] = useState(false);
  const [idx, setIdx] = useAutoIndex(ROPA_SLIDES.length, 3600, 900, paused);
  const open = (e) => {
    if (e) e.stopPropagation();
    trackEvent('skyscraper_ropa_click', { slide: idx + 1 });
    if (onOpenShop) onOpenShop();
    else window.location.href = '/?page=shop';
  };

  return (
    <article
      className={`sq-ad sq-ad--ropa ${paused ? 'is-paused' : ''}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onClick={open}
    >
      <div className="sq-sheen" aria-hidden="true" />
      <div className="sq-head">
        <span className="sq-pill sq-pill--orange-solid">TIENDA PRO</span>
        <span className="sq-price-chip">RD$890+</span>
      </div>
      <div className="sq-title-box">
        <span className="sq-eyebrow">Seguridad &amp; Obra</span>
        <h3 className="sq-title sq-shimmer-warm">ROPA DE<br />TRABAJO</h3>
      </div>
      <SlideStage
        slides={ROPA_SLIDES}
        idx={idx}
        paused={paused}
        intervalMs={3600}
        variant="light"
        imgClass="sq-img--contain"
        onDot={setIdx}
      />
      <div className="sq-ticker is-light">
        <span key={`rt-${idx}`} className="sq-ticker-text">
          {ROPA_PERKS[idx % ROPA_PERKS.length]}
        </span>
      </div>
      <button type="button" className="sq-cta sq-cta--orange" onClick={open}>
        Ver Catálogo <span>→</span>
      </button>
    </article>
  );
}

export function CombosEmpaquesAdBlock() {
  const [paused, setPaused] = useState(false);
  const [idx, setIdx] = useAutoIndex(COMBOS_SLIDES.length, 4100, 1500, paused);
  const open = (e) => {
    if (e) e.stopPropagation();
    trackEvent('skyscraper_combos_click', { slide: idx + 1 });
    window.open(COMBO_WA_URL, '_blank', 'noopener,noreferrer');
  };

  return (
    <article
      className={`sq-ad sq-ad--combos ${paused ? 'is-paused' : ''}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onClick={open}
    >
      <div className="sq-sheen" aria-hidden="true" />
      <div className="sq-head">
        <span className="sq-pill sq-pill--crimson">EMPAQUES</span>
        <span className="sq-speed-tag is-gold">MAYOR</span>
      </div>
      <div className="sq-title-box">
        <span className="sq-eyebrow is-cream">Bolsa · Caja · Vaso</span>
        <h3 className="sq-title is-white">ARMA TU<br />COMBO</h3>
      </div>
      <SlideStage
        slides={COMBOS_SLIDES}
        idx={idx}
        paused={paused}
        intervalMs={4100}
        variant="crimson"
        onDot={setIdx}
      />
      <p className="sq-mini-copy is-light">Impresión corporativa para restaurantes y marcas RD.</p>
      <button type="button" className="sq-cta sq-cta--gold" onClick={open}>
        Cotizar Combo <span>→</span>
      </button>
    </article>
  );
}

export function ServiciosAdBlock() {
  const [idx] = useAutoIndex(SERVICIOS_LIST.length, 1800, 0, false);
  const go = (e) => {
    if (e) e.stopPropagation();
    const el = document.getElementById('buscar-servicios');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };
  return (
    <article className="sq-ad sq-ad--servicios" onClick={go}>
      <div className="sq-sheen" aria-hidden="true" />
      <div className="sq-head">
        <span className="sq-pill sq-pill--cyan">500+ RD</span>
        <span className="sq-speed-tag">24/7</span>
      </div>
      <div className="sq-title-box">
        <span className="sq-eyebrow is-cyan">Expertos Verificados</span>
        <h3 className="sq-title is-white">SERVICIOS<br />AL INSTANTE</h3>
      </div>
      <div className="sq-service-grid">
        {SERVICIOS_LIST.map((srv, k) => (
          <span key={srv} className={`sq-srv-cell ${k === idx ? 'is-lit' : ''}`}>
            {srv}
          </span>
        ))}
      </div>
      <p className="sq-mini-copy is-light">Respuesta promedio en 15 min en todo el país.</p>
      <button type="button" className="sq-cta sq-cta--cyan" onClick={go}>
        Buscar Experto <span>→</span>
      </button>
    </article>
  );
}

export function SoporteAdBlock() {
  const open = (e) => {
    if (e) e.stopPropagation();
    trackEvent('skyscraper_whatsapp_click', {});
    window.open(SOPORTE_WA_URL, '_blank', 'noopener,noreferrer');
  };
  return (
    <article className="sq-ad sq-ad--soporte" onClick={open}>
      <div className="sq-sheen" aria-hidden="true" />
      <span className="sq-pill sq-pill--emerald">
        <i className="sq-live-dot" aria-hidden="true" />
        EN LÍNEA
      </span>
      <h4 className="sq-app-title">Atención Directa por WhatsApp</h4>
      <p className="sq-mini-copy is-light">Bolsas, uniformes o registro de comercio en minutos.</p>
      <strong className="sq-wa-phone">809-909-0455</strong>
      <button type="button" className="sq-cta sq-cta--emerald" onClick={open}>
        Escribir Ahora <span>→</span>
      </button>
    </article>
  );
}

/* ==========================================================================
   COLUMNAS RASCACIELOS COMPLETAS (IZQUIERDA Y DERECHA)
   ========================================================================== */

export function HeroLeftSkyscraper({ onOpenPartner, onOpenPlans }) {
  return (
    <aside className="lp-skyscraper lp-skyscraper--left" aria-label="Publicidad destacada izquierda">
      <PartnerAdBlock onOpenPartner={onOpenPartner} />
      <HellouAdBlock />
      <PlanesAdBlock onOpenPlans={onOpenPlans} />
      <PedidosAdBlock />
      <MiComercioAdBlock />
      <SeguridadAdBlock />
      <AppDownloadAdBlock />
    </aside>
  );
}

export function HeroRightSkyscraper({ onCustomize, onOpenShop }) {
  return (
    <aside className="lp-skyscraper lp-skyscraper--right" aria-label="Publicidad destacada derecha">
      <BolsasAdBlock onCustomize={onCustomize} />
      <RopaAdBlock onOpenShop={onOpenShop} />
      <CombosEmpaquesAdBlock />
      <MotoristasAdBlock />
      <ServiciosAdBlock />
      <UniformesAdBlock />
      <SoporteAdBlock />
    </aside>
  );
}

/* Fila móvil / tablet con las 4 promos principales */
export function HeroMobileFlyersGrid({ onOpenPartner, onCustomize }) {
  return (
    <div className="lp-hero-flyers-mobile-row" aria-label="Promociones destacadas">
      <PartnerAdBlock onOpenPartner={onOpenPartner} />
      <BolsasAdBlock onCustomize={onCustomize} />
      <HellouAdBlock />
      <PedidosAdBlock />
    </div>
  );
}

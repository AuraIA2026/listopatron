import React, { useEffect, useState } from 'react';
import './HeroSideFlyers.css';
import { trackEvent } from '../utils/analytics';

const WA_NUMBER = '18099090455';
const BOLSAS_WA_URL = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(
  '¡Hola Listo Patrón! Quiero cotizar trabajos de bolsas de papel con mi logo y aprovechar el 30% OFF.'
)}`;

const PARTNER_SLIDES = [
  {
    src: '/assets/partner/partner_woman.png',
    alt: 'Comercio aliado Listo Patrón con bolsa de delivery',
    tag: 'COMERCIO ALIADO',
    caption: 'Tu local vendiendo más hoy',
  },
  {
    src: '/assets/partner/delivery_rider.png',
    alt: 'Motorista PedidosListo entregando orden a cliente',
    tag: 'FLOTA EN RD',
    caption: 'Motoristas en ~15 min',
  },
  {
    src: '/assets/partner/delivery_food.png',
    alt: 'Órdenes listas para delivery de comida criolla',
    tag: 'ÓRDENES EN VIVO',
    caption: 'Restaurantes y colmados',
  },
  {
    src: '/assets/partner/partner_woman.jpg',
    alt: 'Dueña de cafetería mostrando su pedido listo',
    tag: 'SIN COMISIÓN',
    caption: 'Caja + NCF incluidos',
  },
];

const PARTNER_PERKS = [
  '🛵 Motoristas en ~15 min',
  '🧾 Caja + NCF gratis',
  '📱 Sin equipos extra',
  '📈 Más ventas 24/7',
];

const BOLSAS_SLIDES = [
  {
    src: '/tienda/bolsa1.jpg',
    alt: 'Bolsas de papel personalizadas para delivery',
    tag: 'IMPRESIÓN FULL',
    caption: 'Tu logo en cada entrega',
  },
  {
    src: '/tienda/bolsa2.jpg',
    alt: 'Bolsa de papel roja personalizada para hamburguesería',
    tag: 'ESTILO PRO',
    caption: 'Empaques que enamoran',
  },
  {
    src: '/tienda/bolsa5.jpg',
    alt: 'Bolsa kraft ecológica impresa con marca',
    tag: 'KRAFT ECO',
    caption: 'Papel fuerte y natural',
  },
  {
    src: '/tienda/bolsa4.jpg',
    alt: 'Bolsa de papel con asas personalizadas',
    tag: 'CON ASAS',
    caption: 'Listas para llevar',
  },
  {
    src: '/tienda/bolsa6.jpg',
    alt: 'Cajas y estuches personalizados para comida',
    tag: 'CAJAS Y MÁS',
    caption: 'Burgers, hot dogs y combos',
  },
  {
    src: '/tienda/bolsa8.jpg',
    alt: 'Empaque completo bolsa y vaso con marca',
    tag: 'PACK MARCA',
    caption: 'Bolsa, vaso y uniforme',
  },
];

const BOLSAS_PERKS = [
  '🎨 Diseño a tu medida',
  '🌿 Papel kraft resistente',
  '📦 Envíos a todo RD',
  '🔥 30% OFF por tiempo limitado',
];

const SLIDE_MS = 3800;

function AmbientSparks({ tone = 'orange' }) {
  return (
    <div className={`lp-flyer-sparks is-${tone}`} aria-hidden="true">
      <span className="s1" />
      <span className="s2" />
      <span className="s3" />
      <span className="s4" />
      <span className="s5" />
    </div>
  );
}

export function HeroPartnerFlyer({ onOpenPartner }) {
  const [idx, setIdx] = useState(0);
  const [perkIdx, setPerkIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => {
      setIdx((prev) => (prev + 1) % PARTNER_SLIDES.length);
      setPerkIdx((prev) => (prev + 1) % PARTNER_PERKS.length);
    }, SLIDE_MS);
    return () => clearInterval(t);
  }, [paused]);

  const handleOpen = (e) => {
    if (e) e.stopPropagation();
    trackEvent('hero_side_flyer_partner_click', { slide: idx + 1 });
    if (onOpenPartner) onOpenPartner();
  };

  const active = PARTNER_SLIDES[idx];

  return (
    <aside
      className={`lp-side-flyer lp-side-flyer--partner ${paused ? 'is-paused' : ''}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onClick={handleOpen}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleOpen(e);
        }
      }}
      aria-label="Comercios Partner: 3 meses gratis. Haz clic para registrar tu local"
    >
      <div className="lp-flyer-glow-ring" aria-hidden="true" />
      <div className="lp-flyer-inner">
        <div className="lp-flyer-sheen" aria-hidden="true" />
        <AmbientSparks tone="orange" />

        {/* Cabecera */}
        <div className="lp-flyer-header">
          <div className="lp-flyer-pill lp-flyer-pill--live">
            <span className="lp-live-dot" aria-hidden="true" />
            <span>PARTNER RD</span>
          </div>
          <span className="lp-flyer-sticker lp-flyer-sticker--red" aria-hidden="true">
            <b>90</b>
            <small>DÍAS</small>
          </span>
        </div>

        <div className="lp-flyer-title-wrap">
          <span className="lp-flyer-eyebrow">Comercios</span>
          <h3 className="lp-flyer-title lp-shimmer-text">
            3 MESES<br />GRATIS
          </h3>
        </div>

        {/* Ventana visual animada */}
        <div className="lp-flyer-stage">
          <div className="lp-flyer-progress" aria-hidden="true">
            <span
              key={`p-${idx}-${paused}`}
              className="lp-flyer-progress-bar"
              style={{ animationDuration: `${SLIDE_MS}ms` }}
            />
          </div>

          {PARTNER_SLIDES.map((slide, k) => (
            <div
              key={slide.src}
              className={`lp-flyer-slide ${k === idx ? 'is-active' : ''}`}
              aria-hidden={k !== idx}
            >
              <img
                src={slide.src}
                alt={slide.alt}
                loading="eager"
                decoding="async"
                className="lp-flyer-img"
              />
            </div>
          ))}

          <div className="lp-flyer-stage-vignette" aria-hidden="true" />
          <div key={`pc-${idx}`} className="lp-flyer-caption">
            <span className="lp-flyer-cap-tag">{active.tag}</span>
            <strong className="lp-flyer-cap-text">{active.caption}</strong>
          </div>

          <div className="lp-flyer-dots" onClick={(e) => e.stopPropagation()}>
            {PARTNER_SLIDES.map((s, k) => (
              <button
                key={s.src}
                type="button"
                className={k === idx ? 'is-active' : ''}
                aria-label={`Ver imagen ${k + 1} de Comercios Partner`}
                onClick={() => {
                  setIdx(k);
                  setPerkIdx(k % PARTNER_PERKS.length);
                }}
              />
            ))}
          </div>
        </div>

        {/* Ticker animado de beneficios */}
        <div className="lp-flyer-ticker" aria-live="off">
          <span key={`pk-${perkIdx}`} className="lp-flyer-ticker-item">
            {PARTNER_PERKS[perkIdx]}
          </span>
        </div>

        {/* CTA */}
        <button type="button" className="lp-flyer-cta lp-flyer-cta--partner" onClick={handleOpen}>
          <span>Inscribir Local</span>
          <span className="lp-cta-arrow" aria-hidden="true">→</span>
        </button>
      </div>
    </aside>
  );
}

export function HeroBolsasFlyer({ onCustomize }) {
  const [idx, setIdx] = useState(0);
  const [perkIdx, setPerkIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  // Desfase de 1.9s para que ambos flyers alternen de forma orgánica
  useEffect(() => {
    if (paused) return;
    let intervalId = null;
    const kickId = setTimeout(() => {
      setIdx((prev) => (prev + 1) % BOLSAS_SLIDES.length);
      setPerkIdx((prev) => (prev + 1) % BOLSAS_PERKS.length);
      intervalId = setInterval(() => {
        setIdx((prev) => (prev + 1) % BOLSAS_SLIDES.length);
        setPerkIdx((prev) => (prev + 1) % BOLSAS_PERKS.length);
      }, SLIDE_MS);
    }, 1900);

    return () => {
      clearTimeout(kickId);
      if (intervalId) clearInterval(intervalId);
    };
  }, [paused]);

  const handleCustomize = (e) => {
    if (e) e.stopPropagation();
    trackEvent('hero_side_flyer_bolsas_customize', { slide: idx + 1 });
    if (onCustomize) {
      onCustomize();
    } else {
      window.location.href = '/?page=shop&customizer=1';
    }
  };

  const handleQuote = (e) => {
    e.stopPropagation();
    trackEvent('hero_side_flyer_bolsas_whatsapp', { slide: idx + 1 });
    window.open(BOLSAS_WA_URL, '_blank', 'noopener,noreferrer');
  };

  const active = BOLSAS_SLIDES[idx];

  return (
    <aside
      className={`lp-side-flyer lp-side-flyer--bolsas ${paused ? 'is-paused' : ''}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onClick={handleCustomize}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleCustomize(e);
        }
      }}
      aria-label="Trabajos de bolsas de papel personalizadas con 30% OFF. Haz clic para personalizar"
    >
      <div className="lp-flyer-glow-ring" aria-hidden="true" />
      <div className="lp-flyer-inner">
        <div className="lp-flyer-sheen" aria-hidden="true" />
        <AmbientSparks tone="gold" />

        {/* Cabecera */}
        <div className="lp-flyer-header">
          <div className="lp-flyer-pill lp-flyer-pill--kraft">
            <span className="lp-sparkle-ico" aria-hidden="true">✦</span>
            <span>FÁBRICA RD</span>
          </div>
          <span className="lp-flyer-sticker lp-flyer-sticker--gold" aria-hidden="true">
            <b>30%</b>
            <small>OFF</small>
          </span>
        </div>

        <div className="lp-flyer-title-wrap">
          <span className="lp-flyer-eyebrow is-kraft">Con tu logo</span>
          <h3 className="lp-flyer-title is-kraft lp-shimmer-text-kraft">
            BOLSAS<br />DE PAPEL
          </h3>
        </div>

        {/* Ventana visual animada */}
        <div className="lp-flyer-stage is-kraft">
          <div className="lp-flyer-progress is-kraft" aria-hidden="true">
            <span
              key={`b-${idx}-${paused}`}
              className="lp-flyer-progress-bar is-kraft"
              style={{ animationDuration: `${SLIDE_MS}ms` }}
            />
          </div>

          {BOLSAS_SLIDES.map((slide, k) => (
            <div
              key={slide.src}
              className={`lp-flyer-slide ${k === idx ? 'is-active' : ''}`}
              aria-hidden={k !== idx}
            >
              <img
                src={slide.src}
                alt={slide.alt}
                loading="eager"
                decoding="async"
                className="lp-flyer-img lp-flyer-img--bag"
              />
            </div>
          ))}

          <div className="lp-flyer-stage-vignette is-kraft" aria-hidden="true" />
          <div key={`bc-${idx}`} className="lp-flyer-caption">
            <span className="lp-flyer-cap-tag is-kraft">{active.tag}</span>
            <strong className="lp-flyer-cap-text">{active.caption}</strong>
          </div>

          <div className="lp-flyer-dots" onClick={(e) => e.stopPropagation()}>
            {BOLSAS_SLIDES.map((s, k) => (
              <button
                key={s.src}
                type="button"
                className={k === idx ? 'is-active' : ''}
                aria-label={`Ver bolsa ${k + 1}`}
                onClick={() => {
                  setIdx(k);
                  setPerkIdx(k % BOLSAS_PERKS.length);
                }}
              />
            ))}
          </div>
        </div>

        {/* Ticker animado de beneficios */}
        <div className="lp-flyer-ticker is-kraft" aria-live="off">
          <span key={`bk-${perkIdx}`} className="lp-flyer-ticker-item">
            {BOLSAS_PERKS[perkIdx]}
          </span>
        </div>

        {/* Botones de acción */}
        <div className="lp-flyer-actions">
          <button
            type="button"
            className="lp-flyer-cta lp-flyer-cta--bolsas"
            onClick={handleCustomize}
          >
            <span>🎨 Personalizar</span>
          </button>
          <button
            type="button"
            className="lp-flyer-cta-sec"
            onClick={handleQuote}
            title="Cotizar bolsas de papel por WhatsApp"
          >
            💬 Cotizar por WhatsApp
          </button>
        </div>
      </div>
    </aside>
  );
}

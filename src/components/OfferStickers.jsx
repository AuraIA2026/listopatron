import React, { useState, useEffect, useId } from 'react';
import './OfferStickers.css';

const COUNTDOWN_STORAGE_KEY = 'lp_bolsas_offer_deadline_v1';
const SIX_DAYS_MS = 6 * 24 * 60 * 60 * 1000;

function getOrCreateDeadline(days = 6) {
  const durationMs = days * 24 * 60 * 60 * 1000;
  if (typeof window === 'undefined') return Date.now() + durationMs;
  try {
    const saved = Number(window.localStorage.getItem(COUNTDOWN_STORAGE_KEY));
    if (saved && Number.isFinite(saved) && saved > Date.now() + 1000) {
      return saved;
    }
    const next = Date.now() + durationMs;
    window.localStorage.setItem(COUNTDOWN_STORAGE_KEY, String(next));
    return next;
  } catch {
    return Date.now() + durationMs;
  }
}

function splitRemaining(ms) {
  const safe = Math.max(0, ms);
  const totalSec = Math.floor(safe / 1000);
  const d = Math.floor(totalSec / 86400);
  const h = Math.floor((totalSec % 86400) / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const s = totalSec % 60;
  const pad = (n) => String(n).padStart(2, '0');
  return { d, h: pad(h), m: pad(m), s: pad(s) };
}

/**
 * Reloj regresivo en vivo (por defecto 6 días) para stickers de oferta limitada
 */
export function OfferCountdownClock({ days = 6, compact = false }) {
  const [deadline, setDeadline] = useState(() => getOrCreateDeadline(days));
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const id = setInterval(() => {
      const current = Date.now();
      if (current >= deadline) {
        const next = current + (days * 24 * 60 * 60 * 1000 || SIX_DAYS_MS);
        try {
          window.localStorage.setItem(COUNTDOWN_STORAGE_KEY, String(next));
        } catch {
          // ignore storage errors
        }
        setDeadline(next);
      }
      setNow(current);
    }, 1000);
    return () => clearInterval(id);
  }, [deadline, days]);

  const { d, h, m, s } = splitRemaining(deadline - now);

  return (
    <span className={`lp-countdown-pill ${compact ? 'is-compact' : ''}`} aria-live="off">
      <span className="lp-countdown-dot" aria-hidden="true" />
      <span className="lp-countdown-icon" aria-hidden="true">⏱</span>
      <span className="lp-countdown-digits">
        <span>{d}d</span>
        <em>:</em>
        <span>{h}h</span>
        <em>:</em>
        <span>{m}m</span>
        <em>:</em>
        <span>{s}s</span>
      </span>
    </span>
  );
}

// Genera un polígono estrella dentada de N puntas (sticker clásico de oferta)
function buildStarburstPath(points = 16, outerR = 46, innerR = 37, cx = 50, cy = 50) {
  const coords = [];
  const step = Math.PI / points;
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const angle = i * step - Math.PI / 2;
    const x = cx + r * Math.cos(angle);
    const y = cy + r * Math.sin(angle);
    coords.push(`${x.toFixed(2)},${y.toFixed(2)}`);
  }
  return coords.join(' ');
}

const STAR_POINTS_16 = buildStarburstPath(16, 45, 36.5);

const STAR_GRADIENTS = {
  red: ['#FF1E56', '#D90429'],
  gold: ['#FFF200', '#F59E0B'],
  orange: ['#FF8C00', '#E63900'],
  green: ['#10B981', '#047857'],
  purple: ['#8B5CF6', '#EC4899'],
};

/**
 * Sticker estrella dentada (die-cut) animado para ofertas
 */
export function StarburstSticker({
  topText = '¡OFERTA!',
  mainText = '20% OFF',
  subText = 'HOY',
  theme = 'red',
  size = 108,
  rotate = -10,
  countdownDays = null,
  className = '',
  style = {},
  onClick,
  title,
}) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const gradId = `lpStarGrad_${theme}_${uid}`;
  const [c1, c2] = STAR_GRADIENTS[theme] || STAR_GRADIENTS.red;

  return (
    <button
      type="button"
      onClick={onClick}
      title={title || `${topText} ${mainText}`}
      className={`lp-star-sticker lp-star-theme-${theme} ${countdownDays ? 'has-countdown' : ''} ${className}`}
      style={{
        '--st-size': `${size}px`,
        '--st-rot': `${rotate}deg`,
        ...style,
      }}
    >
      <svg className="lp-star-svg" viewBox="0 0 100 100" aria-hidden="true">
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={c1} />
            <stop offset="100%" stopColor={c2} />
          </linearGradient>
        </defs>
        {/* Borde blanco estilo vinyl die-cut */}
        <polygon
          points={STAR_POINTS_16}
          fill="#FFFFFF"
          stroke="#FFFFFF"
          strokeWidth="8"
          strokeLinejoin="round"
        />
        {/* Cuerpo degradado */}
        <polygon
          points={STAR_POINTS_16}
          fill={`url(#${gradId})`}
          stroke="rgba(255,255,255,0.45)"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        {/* Aro punteado interior */}
        <circle
          cx="50"
          cy="50"
          r="31"
          fill="none"
          stroke="rgba(255,255,255,0.55)"
          strokeWidth="1.4"
          strokeDasharray="3.5 3"
        />
      </svg>

      <span className="lp-star-sparkle sp-1" aria-hidden="true">✦</span>
      <span className="lp-star-sparkle sp-2" aria-hidden="true">✦</span>

      <span className="lp-star-content">
        {topText && <span className="lp-star-top">{topText}</span>}
        <span className="lp-star-main">{mainText}</span>
        {subText && <span className="lp-star-sub">{subText}</span>}
      </span>

      {countdownDays && (
        <span className="lp-star-clock-anchor">
          <OfferCountdownClock days={countdownDays} compact />
        </span>
      )}
    </button>
  );
}

/**
 * Sticker tipo píldora / etiqueta die-cut con costura punteada y brillo animado
 */
export function FlashTagSticker({
  icon = '🔥',
  title = 'SÚPER OFERTA',
  subtitle = 'Por tiempo limitado',
  variant = 'fire', // 'fire' | 'gold' | 'emerald' | 'electric'
  rotate = -4,
  compact = false,
  className = '',
  style = {},
  onClick,
  ariaLabel,
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel || (typeof subtitle === 'string' && subtitle ? `${title} - ${subtitle}` : title)}
      className={`lp-flash-sticker lp-flash-${variant} ${compact ? 'compact' : ''} ${className}`}
      style={{
        '--st-rot': `${rotate}deg`,
        ...style,
      }}
    >
      <span className="lp-flash-icon" aria-hidden="true">{icon}</span>
      <span className="lp-flash-texts">
        <span className="lp-flash-title">{title}</span>
        {subtitle && (
          typeof subtitle === 'string'
            ? <span className="lp-flash-sub">{subtitle}</span>
            : <span className="lp-flash-sub lp-flash-sub-node">{subtitle}</span>
        )}
      </span>
    </button>
  );
}

/**
 * Sticker etiqueta colgante de precio con balanceo suave
 */
export function PriceDropSticker({
  label = 'OFERTA',
  sub = '-20%',
  rotate = 4,
  className = '',
  style = {},
  onClick,
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`lp-price-sticker ${className}`}
      style={{
        '--st-rot': `${rotate}deg`,
        ...style,
      }}
    >
      <span className="lp-price-hole" aria-hidden="true" />
      <span className="lp-price-label">{label}</span>
      {sub && <span className="lp-price-sub">{sub}</span>}
    </button>
  );
}

/**
 * Mini sticker animado para esquinas de tarjetas de categorías o servicios
 */
export function MiniCardSticker({
  text = '🔥 OFERTA',
  variant = 'fire', // 'fire' | 'gold' | 'emerald'
  rotate = 8,
  style = {},
}) {
  return (
    <span
      className={`lp-mini-card-sticker ${variant === 'fire' ? '' : variant}`}
      style={{ '--st-rot': `${rotate}deg`, ...style }}
      aria-hidden="true"
    >
      {text}
    </span>
  );
}

/**
 * Sticker estilo burbuja pop / megáfono explosivo para llamadas a la acción
 */
export function ComicPopSticker({
  emoji = '📣',
  bigText = '¡APROVECHA HOY!',
  smallText = 'Oferta por tiempo limitado',
  rotate = -5,
  style = {},
  className = '',
  onClick,
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`lp-comic-sticker ${className}`}
      style={{ '--st-rot': `${rotate}deg`, ...style }}
    >
      <span className="lp-comic-emoji" aria-hidden="true">{emoji}</span>
      <span className="lp-comic-texts">
        <span className="lp-comic-big">{bigText}</span>
        {smallText && <span className="lp-comic-small">{smallText}</span>}
      </span>
    </button>
  );
}

/**
 * Sticker flotante interactivo de Ofertas (esquina inferior izquierda)
 * Abre un panel rápido con todas las promociones activas de Listo Patrón.
 */
export function FloatingOfferStickerDock({
  onOpenPlans,
  onOpenPartner,
  onOpenShop,
  onOpenBolsasWhatsApp,
}) {
  const [open, setOpen] = useState(false);

  const offers = [
    {
      id: 'partner',
      badgeTop: '3 MESES',
      badgeBottom: 'GRATIS',
      bg: 'linear-gradient(135deg, #FF2A5F, #FF6B00)',
      title: 'PedidosListo Partner',
      desc: 'Inscribe tu comercio hoy + caja con NCF incluida.',
      action: () => {
        setOpen(false);
        if (onOpenPartner) onOpenPartner();
      },
    },
    {
      id: 'bolsas',
      badgeTop: '30%',
      badgeBottom: 'OFF',
      bg: 'linear-gradient(135deg, #F59E0B, #D97706)',
      title: 'Bolsas con tu Logo',
      desc: '30% OFF · Oferta limitada',
      hasClock: true,
      action: () => {
        setOpen(false);
        if (onOpenBolsasWhatsApp) onOpenBolsasWhatsApp();
      },
    },
    {
      id: 'planes',
      badgeTop: 'RD$500',
      badgeBottom: '/MES',
      bg: 'linear-gradient(135deg, #10B981, #047857)',
      title: 'Planes Profesionales Pro',
      desc: '¡Primeros 3 meses gratis! Cero comisiones por servicio.',
      action: () => {
        setOpen(false);
        if (onOpenPlans) onOpenPlans();
      },
    },
    {
      id: 'tienda',
      badgeTop: 'DESDE',
      badgeBottom: 'RD$890',
      bg: 'linear-gradient(135deg, #7C3AED, #DB2777)',
      title: 'Ofertas en Tienda Oficial',
      desc: 'Uniformes, chalecos y equipos con envío a todo RD.',
      action: () => {
        setOpen(false);
        if (onOpenShop) onOpenShop();
      },
    },
  ];

  return (
    <div className="lp-offer-dock-wrap" aria-label="Ofertas especiales">
      {open && (
        <div className="lp-offer-panel" role="dialog" aria-label="Ofertas activas de Listo Patrón">
          <div className="lp-offer-panel-head">
            <div>
              <h4>🎁 ¡Ofertas Activas Hoy!</h4>
              <p>Promociones exclusivas de Listo Patrón RD</p>
            </div>
            <button
              type="button"
              className="lp-offer-panel-close"
              onClick={() => setOpen(false)}
              aria-label="Cerrar ofertas"
            >
              ✕
            </button>
          </div>

          <div className="lp-offer-panel-list">
            {offers.map((item) => (
              <button
                key={item.id}
                type="button"
                className="lp-offer-card-item"
                onClick={item.action}
              >
                <div className="lp-offer-mini-badge" style={{ background: item.bg }}>
                  <strong>{item.badgeTop}</strong>
                  <span>{item.badgeBottom}</span>
                </div>
                <div className="lp-offer-card-info">
                  <div className="lp-offer-card-title">{item.title}</div>
                  <div className="lp-offer-card-desc">{item.desc}</div>
                  {item.hasClock && (
                    <div style={{ marginTop: '4px' }}>
                      <OfferCountdownClock days={6} compact />
                    </div>
                  )}
                </div>
                <span className="lp-offer-card-go" aria-hidden="true">→</span>
              </button>
            ))}
          </div>
        </div>
      )}

      <button
        type="button"
        className="lp-offer-dock-btn"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        title="Ver ofertas activas de Listo Patrón"
      >
        <span className="lp-offer-dock-visual">
          <span className="lp-offer-dock-star" aria-hidden="true">🎁</span>
          <span className="lp-offer-dock-text">
            <span className="lp-offer-dock-kicker">¡Aprovecha!</span>
            <span className="lp-offer-dock-title">Ofertas Hoy</span>
          </span>
          <span className="lp-offer-dock-count">4 🔥</span>
        </span>
      </button>
    </div>
  );
}

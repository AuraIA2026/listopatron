import React, { useEffect, useState } from 'react';
import './SocialProofToast.css';

const DISMISS_KEY = 'lp_social_proof_dismissed_session';

const HOME_EVENTS = [
  { icon: '🔥', title: 'Un restaurante en Santiago cotizó Bolsas Kraft · 30% OFF', meta: 'Hace 2 min · Tienda Oficial' },
  { icon: '⚡', title: 'Servicio de Electricista confirmado en Santo Domingo', meta: 'Hace 4 min · Verificado RD' },
  { icon: '🏪', title: 'Nuevo comercio activó 90 días gratis en Pedidos Listo', meta: 'Hace 6 min · Punta Cana' },
  { icon: '📦', title: 'Cotizaron 3,000 Cajas de Hamburguesa Full Color', meta: 'Hace 9 min · La Romana' },
  { icon: '🔩', title: 'Servicio de Plomería completado con 5.0 ★', meta: 'Hace 11 min · San Cristóbal' },
  { icon: '🎒', title: 'Negocio en La Vega cotizó Mochilas Térmicas + Uniformes', meta: 'Hace 14 min · Envío todo RD' },
];

const SHOP_EVENTS = [
  { icon: '🛍️', title: 'Restaurante en Santo Domingo cotizó Bolsas Kraft · 30% OFF', meta: 'Hace 2 min · Oferta Limitada' },
  { icon: '📦', title: 'Pizzería en Santiago sumó Cajas + Bolsas a cotización', meta: 'Hace 5 min · Directo de fábrica' },
  { icon: '🎒', title: 'Delivery en Punta Cana cotizó Mochilas Térmicas con logo', meta: 'Hace 8 min · Envío todo RD' },
  { icon: '👑', title: 'Cafetería en La Vega solicitó el Kit Completo de Marca', meta: 'Hace 12 min · 30% OFF activo' },
  { icon: '🍟', title: 'Negocio en San Pedro cotizó Cajas con Porta-Salsa', meta: 'Hace 15 min · Lanzamiento' },
];

/**
 * Aviso flotante sutil de actividad reciente en RD (aparece cada ~24s, se oculta solo y es descartable)
 */
export default function SocialProofToast({ context = 'home' }) {
  const events = context === 'shop' ? SHOP_EVENTS : HOME_EVENTS;
  const [dismissed, setDismissed] = useState(() => {
    try {
      return sessionStorage.getItem(DISMISS_KEY) === '1';
    } catch {
      return false;
    }
  });
  const [visible, setVisible] = useState(false);
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (dismissed) return undefined;
    // Primera aparición suave a los 6 segundos
    const firstTimer = setTimeout(() => {
      setVisible(true);
    }, 6000);
    return () => clearTimeout(firstTimer);
  }, [dismissed]);

  useEffect(() => {
    if (dismissed || paused) return undefined;
    if (visible) {
      // Se mantiene visible 5.5 segundos y se oculta
      const hideTimer = setTimeout(() => setVisible(false), 5500);
      return () => clearTimeout(hideTimer);
    }
    // Espera 18 segundos antes de mostrar el siguiente
    const nextTimer = setTimeout(() => {
      setIdx((prev) => (prev + 1) % events.length);
      setVisible(true);
    }, 18000);
    return () => clearTimeout(nextTimer);
  }, [visible, paused, dismissed, events.length]);

  if (dismissed || !visible) return null;

  const item = events[idx];

  const handleClose = () => {
    setDismissed(true);
    setVisible(false);
    try {
      sessionStorage.setItem(DISMISS_KEY, '1');
    } catch {
      // ignore storage errors
    }
  };

  return (
    <aside
      className="lp-proof-toast"
      role="status"
      aria-live="polite"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="lp-proof-icon" aria-hidden="true">{item.icon}</div>
      <div className="lp-proof-body">
        <div className="lp-proof-title">{item.title}</div>
        <div className="lp-proof-meta">
          <span className="lp-proof-dot" aria-hidden="true" />
          <span>{item.meta}</span>
        </div>
      </div>
      <button
        type="button"
        className="lp-proof-close"
        onClick={handleClose}
        aria-label="Cerrar notificación de actividad"
        title="Ocultar avisos"
      >
        ✕
      </button>
    </aside>
  );
}

import React, { useState } from 'react';
import { OfferCountdownClock } from './OfferStickers';
import { trackEvent } from '../utils/analytics';
import './ShopExtras.css';

const WA_NUMBER = '18099090455';

const PRODUCT_TYPES = [
  { id: 'bolsas', icon: '🛍️', label: 'Bolsas Kraft con Logo' },
  { id: 'cajas', icon: '📦', label: 'Cajas Burger / Comida' },
  { id: 'papas', icon: '🍟', label: 'Cajas Papas / Snacks' },
  { id: 'uniformes', icon: '🎒', label: 'Mochilas y Uniformes' },
  { id: 'kit', icon: '👑', label: 'Kit Completo de Marca' },
];

const QUANTITIES = [
  { id: '500', label: '500 uds.' },
  { id: '1000', label: '1,000 uds.' },
  { id: '3000', label: '3,000 uds.' },
  { id: '5000', label: '5,000+ uds. 🔥' },
];

const LOGO_STATUS = [
  { id: 'si', label: '✅ Sí, ya tengo mi logo' },
  { id: 'ayuda', label: '🎨 Necesito ayuda con diseño' },
];

const SHOP_FAQS = [
  {
    q: '¿Cuál es el pedido mínimo para bolsas o cajas personalizadas?',
    a: 'Trabajamos desde lotes pequeños para emprendedores hasta tiradas mayoristas de 3,000 y 5,000+ unidades. Escríbenos por WhatsApp el producto que necesitas y te enviamos las escalas con el 30% OFF aplicado.',
  },
  {
    q: '¿Envían a toda República Dominicana?',
    a: 'Sí. Hacemos entregas directas en Santo Domingo y Santiago, y despachamos a todas las provincias del país (Punta Cana, La Romana, Puerto Plata, San Cristóbal, La Vega, San Francisco y más) por Caribe Tours, Metro Pac o transporte acordado.',
  },
  {
    q: '¿Qué pasa si todavía no tengo el arte o diseño listo?',
    a: 'No te preocupes. Si ya tienes tu logo lo adaptamos al formato del empaque, y si estás empezando nuestro equipo te orienta para montar un diseño profesional y llamativo antes de imprimir.',
  },
  {
    q: '¿Cómo funciona la oferta limitada de 30% OFF?',
    a: 'Al cotizar por WhatsApp mientras el reloj regresivo está activo, reservamos el descuento especial de 30% OFF para tu pedido personalizado de bolsas, cajas o kit de marca.',
  },
  {
    q: '¿Puedo combinar bolsas, cajas, mochilas y uniformes en un solo pedido?',
    a: '¡Claro! Usa el botón "+ Sumar a cotización múltiple" en cada producto o elige "Kit Completo de Marca" aquí arriba para recibir un presupuesto unificado con descuento por paquete.',
  },
  {
    q: '¿Cuáles son los métodos de pago aceptados?',
    a: 'Aceptamos transferencias bancarias (Banreservas, Popular, BHD), tarjetas y pago contra entrega en artículos de stock disponibles. Para pedidos personalizados se coordina el avance y saldo al entregar.',
  },
];

export function PackagingQuoteWizard() {
  const [selectedType, setSelectedType] = useState(PRODUCT_TYPES[0]);
  const [selectedQty, setSelectedQty] = useState(QUANTITIES[2]);
  const [logoOption, setLogoOption] = useState(LOGO_STATUS[0]);
  const [businessName, setBusinessName] = useState('');
  const [city, setCity] = useState('Santo Domingo');

  const buildWhatsAppUrl = () => {
    const biz = businessName.trim() ? `\n*Negocio:* ${businessName.trim()}` : '';
    const msg =
      `¡Hola Listo Patrón! Usé el cotizador rápido de la tienda web y quiero aprovechar la oferta de *30% OFF*:${biz}` +
      `\n*Ciudad:* ${city}` +
      `\n*Producto:* ${selectedType.icon} ${selectedType.label}` +
      `\n*Cantidad aproximada:* ${selectedQty.label}` +
      `\n*Diseño / Logo:* ${logoOption.label}` +
      `\n\n¿Me pueden enviar la cotización y tiempo de entrega?`;
    return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;
  };

  return (
    <section className="lp-wiz-wrap" id="cotizador-rapido" aria-label="Cotizador rápido de empaques en 3 pasos">
      <div className="lp-wiz-head">
        <div>
          <span className="lp-wiz-kicker">⚡ Cotizador Rápido en 3 Pasos</span>
          <h2>
            Arma tu pedido personalizado con <span>30% OFF</span>
          </h2>
          <p>Elige lo que necesita tu negocio y recibe tu cotización directa por WhatsApp en minutos.</p>
        </div>
        <div className="lp-wiz-timer-box">
          <span className="lp-wiz-timer-label">🔥 Oferta 30% OFF termina en:</span>
          <OfferCountdownClock days={6} />
        </div>
      </div>

      <div className="lp-wiz-grid">
        <div className="lp-wiz-steps">
          {/* Paso 1 */}
          <div>
            <div className="lp-wiz-step-label">
              <span className="lp-wiz-step-num">1</span>
              <span>¿Qué quieres personalizar?</span>
            </div>
            <div className="lp-wiz-options">
              {PRODUCT_TYPES.map((pt) => (
                <button
                  key={pt.id}
                  type="button"
                  className={`lp-wiz-opt-btn ${selectedType.id === pt.id ? 'on' : ''}`}
                  onClick={() => setSelectedType(pt)}
                >
                  <span>{pt.icon}</span>
                  <span>{pt.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Paso 2 */}
          <div>
            <div className="lp-wiz-step-label">
              <span className="lp-wiz-step-num">2</span>
              <span>Cantidad aproximada</span>
            </div>
            <div className="lp-wiz-options">
              {QUANTITIES.map((q) => (
                <button
                  key={q.id}
                  type="button"
                  className={`lp-wiz-opt-btn ${selectedQty.id === q.id ? 'on' : ''}`}
                  onClick={() => setSelectedQty(q)}
                >
                  <span>{q.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Paso 3 */}
          <div>
            <div className="lp-wiz-step-label">
              <span className="lp-wiz-step-num">3</span>
              <span>Tu logo y datos del negocio</span>
            </div>
            <div className="lp-wiz-options">
              {LOGO_STATUS.map((ls) => (
                <button
                  key={ls.id}
                  type="button"
                  className={`lp-wiz-opt-btn ${logoOption.id === ls.id ? 'on' : ''}`}
                  onClick={() => setLogoOption(ls)}
                >
                  <span>{ls.label}</span>
                </button>
              ))}
            </div>
            <div className="lp-wiz-inputs">
              <input
                type="text"
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                placeholder="Nombre de tu restaurante o negocio"
                aria-label="Nombre de tu negocio"
              />
              <select value={city} onChange={(e) => setCity(e.target.value)} aria-label="Ciudad">
                <option value="Santo Domingo">📍 Santo Domingo</option>
                <option value="Santiago">📍 Santiago</option>
                <option value="Punta Cana / Bávaro">📍 Punta Cana / Bávaro</option>
                <option value="La Romana">📍 La Romana</option>
                <option value="Puerto Plata">📍 Puerto Plata</option>
                <option value="San Cristóbal">📍 San Cristóbal</option>
                <option value="La Vega / Cibao">📍 La Vega / Cibao</option>
                <option value="Otra provincia RD">📍 Otra provincia RD</option>
              </select>
            </div>
          </div>
        </div>

        {/* Resumen y CTA */}
        <div className="lp-wiz-summary">
          <span className="lp-wiz-summary-badge">🔥 30% OFF · Oferta Limitada Aplicada</span>
          <h3>Resumen de tu cotización</h3>
          <div className="lp-wiz-summary-list">
            <div className="lp-wiz-summary-row">
              <span>Producto</span>
              <strong>{selectedType.icon} {selectedType.label}</strong>
            </div>
            <div className="lp-wiz-summary-row">
              <span>Cantidad</span>
              <strong>{selectedQty.label}</strong>
            </div>
            <div className="lp-wiz-summary-row">
              <span>Diseño</span>
              <strong>{logoOption.id === 'si' ? 'Logo listo' : 'Con apoyo de diseño'}</strong>
            </div>
            <div className="lp-wiz-summary-row">
              <span>Entrega en</span>
              <strong>{city}</strong>
            </div>
          </div>

          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('cotizar_whatsapp', { source: 'quote_wizard', product: selectedType.label, qty: selectedQty.label, city })}
            className="lp-wiz-cta"
          >
            💬 Recibir Cotización por WhatsApp →
          </a>
          <p className="lp-wiz-note">Respuesta rápida · Sin compromiso · Envíos a todo el país 🇩🇴</p>
        </div>
      </div>
    </section>
  );
}

export function ShopFaqSection() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section className="lp-shop-faq" id="faq-tienda" aria-label="Preguntas frecuentes de la tienda">
      <div className="lp-shop-faq-head">
        <h2>
          Dudas sobre <span>empaques y envíos</span>
        </h2>
        <p>Todo lo que necesitas saber antes de fabricar tus bolsas, cajas o uniformes personalizados.</p>
      </div>

      <div className="lp-shop-faq-grid">
        {SHOP_FAQS.map((item, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div key={item.q} className={`lp-shop-faq-item ${isOpen ? 'open' : ''}`}>
              <button
                type="button"
                className="lp-shop-faq-q"
                aria-expanded={isOpen}
                onClick={() => setOpenIdx(isOpen ? -1 : idx)}
              >
                <span>{item.q}</span>
                <span className="lp-shop-faq-plus" aria-hidden="true">{isOpen ? '−' : '+'}</span>
              </button>
              {isOpen && <p className="lp-shop-faq-a">{item.a}</p>}
            </div>
          );
        })}
      </div>
    </section>
  );
}

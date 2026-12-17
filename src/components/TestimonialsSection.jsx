import React, { useState } from 'react';
import './TestimonialsSection.css';

const REVIEWS = [
  {
    id: 1,
    group: 'clientes',
    name: 'Laura Martínez',
    initials: 'LM',
    avatarBg: 'linear-gradient(135deg, #FF7A1F, #E04800)',
    role: 'Cliente · Plomería',
    city: 'Santo Domingo',
    tag: 'Servicio en 18 min',
    quote:
      'Se rompió una tubería de cocina un domingo y en menos de 20 minutos llegó un plomero verificado. Todo claro desde el inicio, cero sorpresas y súper profesional.',
  },
  {
    id: 2,
    group: 'comercios',
    name: 'Kelvin Rosario',
    initials: 'KR',
    avatarBg: 'linear-gradient(135deg, #059669, #047857)',
    role: 'Dueño · Chimi & Burger RD',
    city: 'Santiago',
    tag: 'PedidosListo Partner',
    quote:
      'Con Pedidos Listo manejamos las órdenes, la caja con comprobante B02 y los motoristas desde el mismo celular. Los 90 días gratis nos ayudaron a duplicar el delivery.',
  },
  {
    id: 3,
    group: 'tienda',
    name: 'Paola Almonte',
    initials: 'PA',
    avatarBg: 'linear-gradient(135deg, #7C3AED, #6D28D9)',
    role: 'Propietaria · Café & Panadería',
    city: 'Punta Cana',
    tag: 'Bolsas 30% OFF',
    quote:
      'Cotizamos nuestras bolsas kraft con logo y cajas de burger por WhatsApp con el 30% OFF. Llegaron nítidas, resistentes y nuestros clientes ahora nos reconocen en la calle.',
  },
  {
    id: 4,
    group: 'clientes',
    name: 'Miguel Ángel Pérez',
    initials: 'MP',
    avatarBg: 'linear-gradient(135deg, #0284C7, #0369A1)',
    role: 'Cliente · Electricista',
    city: 'La Romana',
    tag: 'Experto Verificado',
    quote:
      'Me encantó poder ver las calificaciones y la verificación antes de abrir la puerta de mi casa. El técnico resolvió el panel eléctrico rapidísimo y dejó todo limpio.',
  },
  {
    id: 5,
    group: 'comercios',
    name: 'Yissel Peña',
    initials: 'YP',
    avatarBg: 'linear-gradient(135deg, #D97706, #B45309)',
    role: 'Gerente · Pica Pollo Express',
    city: 'San Cristóbal',
    tag: 'Caja + Motoristas',
    quote:
      'Antes perdíamos pedidos cuando se llenaba el WhatsApp. Ahora la alarma suena en pantalla, imprimimos la comanda y pedimos un motorista cercano con un toque.',
  },
  {
    id: 6,
    group: 'tienda',
    name: 'Hector Guzmán',
    initials: 'HG',
    avatarBg: 'linear-gradient(135deg, #E11D48, #BE123C)',
    role: 'Fundador · Delivery Express',
    city: 'La Vega',
    tag: 'Mochilas y Uniformes',
    quote:
      'Equipamos a todo nuestro equipo con mochilas térmicas personalizadas y camisas con nuestro logo. Excelente calidad de costura y envío rápido hasta el Cibao.',
  },
];

const TABS = [
  { id: 'all', label: '⭐ Todas las reseñas' },
  { id: 'clientes', label: '🏠 Clientes' },
  { id: 'comercios', label: '🏪 Comercios Partner' },
  { id: 'tienda', label: '🛍️ Tienda y Empaques' },
];

export default function TestimonialsSection() {
  const [tab, setTab] = useState('all');

  const visible = tab === 'all' ? REVIEWS : REVIEWS.filter((r) => r.group === tab);

  return (
    <section className="lp-testi-sec" id="testimonios" aria-label="Reseñas verificadas">
      <div className="lp-testi-inner">
        <div className="lp-testi-head">
          <div className="lp-testi-pill">★ 4.9 / 5 · Confianza comprobada en RD</div>
          <h2 className="lp-testi-title">
            Lo que dicen nuestros <span>clientes y comercios</span>
          </h2>
          <p className="lp-testi-sub">
            Historias reales de hogares, restaurantes y negocios dominicanos que ya trabajan con Listo Patrón.
          </p>

          <div className="lp-testi-tabs" role="tablist" aria-label="Filtrar reseñas">
            {TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={tab === t.id}
                className={`lp-testi-tab ${tab === t.id ? 'active' : ''}`}
                onClick={() => setTab(t.id)}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="lp-testi-grid">
          {visible.map((rev) => (
            <article key={rev.id} className="lp-testi-card">
              <div className="lp-testi-top">
                <span className="lp-testi-stars" aria-label="5 de 5 estrellas">★★★★★</span>
                <span className="lp-testi-verified">✓ {rev.tag}</span>
              </div>
              <p className="lp-testi-quote">“{rev.quote}”</p>
              <div className="lp-testi-author">
                <div className="lp-testi-avatar" style={{ background: rev.avatarBg }}>
                  {rev.initials}
                </div>
                <div>
                  <div className="lp-testi-name">{rev.name}</div>
                  <div className="lp-testi-meta">
                    {rev.role} · 📍 {rev.city}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

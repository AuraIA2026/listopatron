import React, { useState, useEffect, useRef } from 'react';
import { trackEvent } from '../utils/analytics';

const WA_NUMBER = '18099090455';
const waHref = (msg) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;

export default function WhatsAppQuickMenu({ onGoCustomizer }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    const onDocClick = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onDocClick);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onDocClick);
    };
  }, [open]);

  const options = [
    {
      id: 'bolsas',
      icon: '🛍️',
      title: 'Cotizar Bolsas y Empaques',
      sub: '30% OFF · Diseño gratis con tu logo',
      badge: '30% OFF',
      badgeBg: '#F26000',
      href: waHref('¡Hola Listo Patrón! Quiero cotizar bolsas y empaques personalizados con mi logo (oferta 30% OFF).'),
    },
    {
      id: 'planes',
      icon: '💳',
      title: 'Activar Plan Profesional',
      sub: 'Estándar, Gold, Platinum o VIP',
      badge: 'PRO',
      badgeBg: '#0F172A',
      href: waHref('¡Hola Listo Patrón! Quiero información y ayuda para activar mi Plan Profesional en la app.'),
    },
    {
      id: 'partner',
      icon: '🏪',
      title: 'Registrar mi Comercio',
      sub: 'PedidosListo · 90 días 0% comisión',
      badge: 'GRATIS',
      badgeBg: '#16A34A',
      href: waHref('¡Hola Listo Patrón! Tengo un negocio y quiero registrar mi comercio en PedidosListo (3 meses gratis).'),
    },
    {
      id: 'soporte',
      icon: '💬',
      title: 'Soporte y Ayuda 24/7',
      sub: 'Hablar directo con un asesor',
      badge: 'ONLINE',
      badgeBg: '#25D366',
      href: waHref('¡Hola Listo Patrón! Necesito asistencia rápida en la plataforma.'),
    },
  ];

  return (
    <div ref={wrapRef}>
      {open && (
        <div
          role="dialog"
          aria-label="Menú rápido de WhatsApp Listo Patrón"
          style={{
            position: 'fixed',
            right: '20px',
            bottom: '88px',
            width: 'min(330px, calc(100vw - 28px))',
            background: '#FFFFFF',
            borderRadius: '22px',
            boxShadow: '0 22px 50px rgba(15, 23, 42, 0.34)',
            border: '1.5px solid #DCFCE7',
            overflow: 'hidden',
            zIndex: 99992,
            fontFamily: "'Outfit', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
            animation: 'lpWaMenuIn 0.2s ease-out both',
          }}
        >
          <style>{`
            @keyframes lpWaMenuIn {
              from { opacity: 0; transform: translateY(10px) scale(0.97); }
              to { opacity: 1; transform: translateY(0) scale(1); }
            }
          `}</style>
          <div
            style={{
              background: 'linear-gradient(135deg, #128C7E 0%, #25D366 100%)',
              color: '#FFFFFF',
              padding: '14px 16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '10px',
            }}
          >
            <div>
              <div style={{ fontSize: '14.5px', fontWeight: '900', lineHeight: 1.2 }}>
                WhatsApp Listo Patrón 24/7
              </div>
              <div style={{ fontSize: '11.5px', opacity: 0.92, fontWeight: '600', marginTop: '2px' }}>
                Elige el tema y te atendemos de una vez 👇
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Cerrar menú de WhatsApp"
              style={{
                width: '28px',
                height: '28px',
                borderRadius: '50%',
                border: 'none',
                background: 'rgba(255,255,255,0.2)',
                color: '#FFFFFF',
                fontWeight: '900',
                cursor: 'pointer',
              }}
            >
              ✕
            </button>
          </div>

          <div style={{ padding: '10px', display: 'flex', flexDirection: 'column', gap: '7px' }}>
            {options.map((opt) => (
              <a
                key={opt.id}
                href={opt.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  trackEvent('whatsapp_menu_rapido', { topic: opt.id });
                  setOpen(false);
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '10px 11px',
                  borderRadius: '14px',
                  border: '1px solid #E2E8F0',
                  background: '#F8FAFC',
                  textDecoration: 'none',
                  color: '#0F172A',
                  transition: 'background 0.15s, border-color 0.15s',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = '#F0FDF4';
                  e.currentTarget.style.borderColor = '#86EFAC';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = '#F8FAFC';
                  e.currentTarget.style.borderColor = '#E2E8F0';
                }}
              >
                <span style={{ fontSize: '20px', flexShrink: 0 }}>{opt.icon}</span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: '13px', fontWeight: '900', color: '#0F172A', lineHeight: 1.2 }}>
                    {opt.title}
                  </div>
                  <div style={{ fontSize: '11px', fontWeight: '600', color: '#64748B', marginTop: '1px' }}>
                    {opt.sub}
                  </div>
                </div>
                <span
                  style={{
                    background: opt.badgeBg,
                    color: '#FFFFFF',
                    fontSize: '9.5px',
                    fontWeight: '900',
                    padding: '3px 7px',
                    borderRadius: '999px',
                    flexShrink: 0,
                  }}
                >
                  {opt.badge}
                </span>
              </a>
            ))}

            <button
              type="button"
              onClick={() => {
                trackEvent('whatsapp_menu_personalizador', { source: 'wa_quick_menu' });
                setOpen(false);
                if (onGoCustomizer) onGoCustomizer();
                else window.location.href = '/?page=shop&customizer=1';
              }}
              style={{
                width: '100%',
                marginTop: '2px',
                background: 'linear-gradient(135deg, #111318 0%, #1E2430 100%)',
                color: '#FFFFFF',
                border: '1.5px solid #F26000',
                borderRadius: '12px',
                padding: '9px 12px',
                fontSize: '12px',
                fontWeight: '900',
                cursor: 'pointer',
              }}
            >
              🎨 Personalizar mi Bolsa / Caja / Vaso en Vivo →
            </button>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="whatsapp-float-chip"
        aria-expanded={open}
        aria-label="Abrir menú rápido de WhatsApp Listo Patrón"
        title="Elegir motivo de contacto por WhatsApp"
        style={{ border: 'none', cursor: 'pointer', textAlign: 'left' }}
      >
        <svg className="whatsapp-icon-svg" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
        <div className="whatsapp-chip-text">
          <span className="whatsapp-chip-sub">{open ? 'Cerrar opciones' : 'Soporte Directo'}</span>
          <span className="whatsapp-chip-title">WhatsApp 24/7 {open ? '▾' : '▴'}</span>
        </div>
      </button>
    </div>
  );
}

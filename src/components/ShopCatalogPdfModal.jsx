import React, { useState, useEffect } from 'react';
import { trackEvent } from '../utils/analytics';

const HELLOU_APP_URL = 'https://hellou-three.vercel.app/';

export default function ShopCatalogPdfModal({ isOpen, onClose, products = [] }) {
  const [notice, setNotice] = useState('');
  const [filterScope, setFilterScope] = useState('branding'); // 'branding' | 'all'

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const brandingProducts = products.filter((p) => p.quoteOnly);
  const catalogItems = filterScope === 'branding' ? brandingProducts : products;

  const catalogUrl = (() => {
    if (typeof window === 'undefined') return 'https://listopatron.com.do/?page=shop';
    const base = window.location.origin || 'https://listopatron.com.do';
    return filterScope === 'branding' ? `${base}/?page=shop&cat=empaques` : `${base}/?page=shop`;
  })();

  const shareMessage = `📦 Catálogo Oficial Listo Patrón — Bolsas personalizadas, cajas full color, vasos, uniformes y empaques para negocios en RD (con oferta especial de fábrica).\n\nVer catálogo y cotizar por WhatsApp: ${catalogUrl}`;

  const copyText = async (text, okMsg) => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        setNotice(okMsg);
        setTimeout(() => setNotice(''), 2800);
        return true;
      }
    } catch {
      // fallback ignored
    }
    return false;
  };

  const escapeHtml = (str = '') =>
    String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  const resolveAbsoluteImg = (src = '') => {
    if (typeof window === 'undefined') return src;
    try {
      return new URL(src, window.location.href).href;
    } catch {
      return src;
    }
  };

  const handlePrintPdf = () => {
    trackEvent('descargar_catalogo_pdf', {
      scope: filterScope,
      count: catalogItems.length,
    });

    const logoSrc = resolveAbsoluteImg('./assets/logo_listo_patron_nuevo.png');
    const todayStr = new Date().toLocaleDateString('es-DO', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });

    const cardsHtml = catalogItems
      .map((item) => {
        const imgUrl = resolveAbsoluteImg(item.image);
        const tagLabel = item.quoteOnly
          ? item.offerTag || 'OFERTA ESPECIAL'
          : `RD$ ${Number(item.price || 0).toLocaleString()}`;
        const actionLine = item.quoteOnly
          ? '💬 Cotizar precio directo de fábrica por WhatsApp'
          : '🛒 Disponible en Tienda Online Listo Patrón';

        return `
          <article class="pdf-card">
            <div class="pdf-card-img-wrap">
              <img src="${escapeHtml(imgUrl)}" alt="${escapeHtml(item.name)}" />
              <span class="pdf-card-badge">${escapeHtml(tagLabel)}</span>
            </div>
            <div class="pdf-card-body">
              <h3>${escapeHtml(item.name)}</h3>
              <p>${escapeHtml(item.description || '')}</p>
              <div class="pdf-card-cta">${actionLine}</div>
            </div>
          </article>
        `;
      })
      .join('');

    const htmlDoc = `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="utf-8" />
  <title>Catálogo Oficial Listo Patrón — Empaques y Branding</title>
  <style>
    @page { size: letter portrait; margin: 12mm; }
    * { box-sizing: border-box; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
    body {
      margin: 0;
      font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
      color: #0F172A;
      background: #FFFFFF;
    }
    .pdf-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      background: linear-gradient(135deg, #111318 0%, #1E2430 100%);
      color: #FFFFFF;
      border-radius: 16px;
      padding: 18px 22px;
      margin-bottom: 16px;
      border-bottom: 4px solid #F26000;
    }
    .pdf-brand { display: flex; align-items: center; gap: 12px; }
    .pdf-brand img { height: 42px; width: auto; object-fit: contain; }
    .pdf-brand h1 { margin: 0; font-size: 20px; font-weight: 900; letter-spacing: -0.3px; }
    .pdf-brand p { margin: 2px 0 0; font-size: 11.5px; color: #CBD5E1; font-weight: 600; }
    .pdf-contact { text-align: right; font-size: 11px; line-height: 1.5; }
    .pdf-contact strong { color: #FF8A3D; font-size: 12.5px; }
    .pdf-promo {
      background: #FFF7ED;
      border: 1.5px solid #FDBA74;
      border-radius: 12px;
      padding: 10px 14px;
      margin-bottom: 16px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 12px;
      font-weight: 700;
      color: #9A3412;
    }
    .pdf-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 12px;
    }
    .pdf-card {
      border: 1px solid #E2E8F0;
      border-radius: 14px;
      overflow: hidden;
      background: #FFFFFF;
      break-inside: avoid;
      page-break-inside: avoid;
      display: flex;
      flex-direction: column;
    }
    .pdf-card-img-wrap {
      position: relative;
      height: 132px;
      background: #F8FAFC;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
    }
    .pdf-card-img-wrap img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .pdf-card-badge {
      position: absolute;
      top: 8px;
      left: 8px;
      background: #F26000;
      color: #FFFFFF;
      font-size: 9px;
      font-weight: 900;
      padding: 3px 8px;
      border-radius: 999px;
      letter-spacing: 0.4px;
    }
    .pdf-card-body {
      padding: 10px 11px 11px;
      display: flex;
      flex-direction: column;
      flex: 1;
    }
    .pdf-card-body h3 {
      margin: 0 0 4px;
      font-size: 11.5px;
      font-weight: 800;
      color: #0F172A;
      line-height: 1.25;
    }
    .pdf-card-body p {
      margin: 0 0 8px;
      font-size: 9.8px;
      color: #475569;
      line-height: 1.38;
      flex: 1;
    }
    .pdf-card-cta {
      background: #F0FDF4;
      color: #15803D;
      border: 1px solid #BBF7D0;
      border-radius: 8px;
      padding: 5px 8px;
      font-size: 9.5px;
      font-weight: 800;
      text-align: center;
    }
    .pdf-footer {
      margin-top: 18px;
      padding-top: 10px;
      border-top: 1.5px solid #E2E8F0;
      display: flex;
      justify-content: space-between;
      font-size: 10.5px;
      color: #64748B;
      font-weight: 600;
    }
  </style>
</head>
<body>
  <header class="pdf-header">
    <div class="pdf-brand">
      <img src="${escapeHtml(logoSrc)}" alt="Listo Patrón" />
      <div>
        <h1>Catálogo Oficial Listo Patrón</h1>
        <p>${filterScope === 'branding' ? 'Empaques, Bolsas, Cajas y Uniformes Personalizados para Negocios' : 'Catálogo Completo: Empaques Personalizados + Equipos Profesionales'}</p>
      </div>
    </div>
    <div class="pdf-contact">
      <div><strong>WhatsApp: +1 (809) 909-0455</strong></div>
      <div>Web: https://listopatron.com.do</div>
      <div>Actualizado: ${escapeHtml(todayStr)}</div>
    </div>
  </header>

  <div class="pdf-promo">
    <span>🔥 OFERTA LIMITADA: Hasta 30% OFF en Bolsas y Empaques Personalizados · Diseño digital gratis con tu pedido</span>
    <span>🚚 Envíos a toda RD</span>
  </div>

  <section class="pdf-grid">${cardsHtml}</section>

  <footer class="pdf-footer">
    <span>Listo Patrón — Tienda Oficial de Insumos y Empaques Personalizados</span>
    <span>Cotiza directo por WhatsApp: wa.me/18099090455</span>
  </footer>
</body>
</html>`;

    // Imprimir vía iframe oculto para evitar bloqueadores de ventanas emergentes
    const iframe = document.createElement('iframe');
    iframe.style.position = 'fixed';
    iframe.style.right = '0';
    iframe.style.bottom = '0';
    iframe.style.width = '0';
    iframe.style.height = '0';
    iframe.style.border = '0';
    document.body.appendChild(iframe);

    const frameDoc = iframe.contentWindow?.document;
    if (!frameDoc) {
      document.body.removeChild(iframe);
      return;
    }

    frameDoc.open();
    frameDoc.write(htmlDoc);
    frameDoc.close();

    const triggerPrint = () => {
      try {
        iframe.contentWindow?.focus();
        iframe.contentWindow?.print();
      } finally {
        setTimeout(() => {
          if (iframe.parentNode) iframe.parentNode.removeChild(iframe);
        }, 1200);
      }
    };

    // Esperar breve momento para cargar imágenes locales antes de abrir el diálogo PDF
    setTimeout(triggerPrint, 450);
    setNotice('📄 Abriendo vista de impresión — elige "Guardar como PDF" para descargarlo.');
    setTimeout(() => setNotice(''), 4200);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Catálogo PDF descargable y compartible de Listo Patrón"
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 999999,
        background: 'rgba(15, 23, 42, 0.78)',
        backdropFilter: 'blur(8px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
        overflowY: 'auto',
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: '#FFFFFF',
          borderRadius: '26px',
          width: '100%',
          maxWidth: '940px',
          maxHeight: '92vh',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          boxShadow: '0 28px 65px rgba(0, 0, 0, 0.45)',
          fontFamily: "'Outfit', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
        }}
      >
        {/* Cabecera del Modal */}
        <div
          style={{
            background: 'linear-gradient(135deg, #111318 0%, #1E2430 100%)',
            color: '#FFFFFF',
            padding: '18px 22px',
            borderBottom: '3px solid #F26000',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
            flexWrap: 'wrap',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <img
              src="./assets/logo_listo_patron_nuevo.png"
              alt="Listo Patrón"
              style={{ height: '36px', width: 'auto', objectFit: 'contain' }}
            />
            <div>
              <h2 style={{ margin: 0, fontSize: '18px', fontWeight: '900', color: '#FFFFFF' }}>
                Catálogo Descargable (PDF) y Enlace Directo
              </h2>
              <p style={{ margin: '2px 0 0', fontSize: '12.5px', color: '#CBD5E1', fontWeight: '600' }}>
                Compártelo con tus socios o descárgalo en PDF listo para WhatsApp — sin precios en empaques, directo a cotizar.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar catálogo"
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              border: '1px solid rgba(255,255,255,0.2)',
              background: 'rgba(255,255,255,0.1)',
              color: '#FFFFFF',
              fontSize: '16px',
              fontWeight: '900',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            ✕
          </button>
        </div>

        {/* Barra de Controles y Compartir */}
        <div
          style={{
            background: '#F8FAFC',
            borderBottom: '1px solid #E2E8F0',
            padding: '14px 20px',
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
          }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '10px' }}>
            {/* Selector de alcance */}
            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
              <button
                type="button"
                onClick={() => setFilterScope('branding')}
                style={{
                  padding: '7px 14px',
                  borderRadius: '999px',
                  fontSize: '12.5px',
                  fontWeight: '800',
                  cursor: 'pointer',
                  border: filterScope === 'branding' ? '1.5px solid #F26000' : '1px solid #CBD5E1',
                  background: filterScope === 'branding' ? '#FFF7ED' : '#FFFFFF',
                  color: filterScope === 'branding' ? '#C2410C' : '#334155',
                }}
              >
                🛍️ Empaques y Bolsas ({brandingProducts.length})
              </button>
              <button
                type="button"
                onClick={() => setFilterScope('all')}
                style={{
                  padding: '7px 14px',
                  borderRadius: '999px',
                  fontSize: '12.5px',
                  fontWeight: '800',
                  cursor: 'pointer',
                  border: filterScope === 'all' ? '1.5px solid #F26000' : '1px solid #CBD5E1',
                  background: filterScope === 'all' ? '#FFF7ED' : '#FFFFFF',
                  color: filterScope === 'all' ? '#C2410C' : '#334155',
                }}
              >
                📦 Toda la Tienda ({products.length})
              </button>
            </div>

            {/* Botón Principal PDF */}
            <button
              type="button"
              onClick={handlePrintPdf}
              style={{
                background: 'linear-gradient(135deg, #FF7A1F 0%, #F26000 100%)',
                color: '#FFFFFF',
                border: 'none',
                borderRadius: '12px',
                padding: '10px 18px',
                fontSize: '13.5px',
                fontWeight: '900',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                boxShadow: '0 6px 16px rgba(242, 96, 0, 0.35)',
              }}
            >
              <span>📥</span> Descargar / Imprimir PDF ({catalogItems.length} productos)
            </button>
          </div>

          {/* Botones de Compartir Rápido */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
            <a
              href={`https://wa.me/?text=${encodeURIComponent(shareMessage)}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('compartir_catalogo', { channel: 'whatsapp' })}
              style={{
                background: '#25D366',
                color: '#FFFFFF',
                textDecoration: 'none',
                borderRadius: '10px',
                padding: '7px 13px',
                fontSize: '12px',
                fontWeight: '800',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              <span>💬</span> WhatsApp
            </a>

            <a
              href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(catalogUrl)}&quote=${encodeURIComponent(shareMessage)}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('compartir_catalogo', { channel: 'facebook' })}
              style={{
                background: '#1877F2',
                color: '#FFFFFF',
                textDecoration: 'none',
                borderRadius: '10px',
                padding: '7px 13px',
                fontSize: '12px',
                fontWeight: '800',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              <span>f</span> Facebook
            </a>

            <button
              type="button"
              onClick={async () => {
                trackEvent('compartir_catalogo', { channel: 'hellou_app' });
                await copyText(shareMessage, '✓ Texto y enlace copiados — pégalo en Hellou App.');
                window.open(HELLOU_APP_URL, '_blank', 'noopener,noreferrer');
              }}
              style={{
                background: 'linear-gradient(135deg, #16181F 0%, #090A0E 100%)',
                color: '#FFFFFF',
                border: '1px solid rgba(255,255,255,0.18)',
                borderRadius: '10px',
                padding: '6px 13px',
                fontSize: '12px',
                fontWeight: '800',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '7px',
              }}
            >
              <img
                src="./assets/hellou_logo.png"
                alt="Hellou App"
                style={{ width: '17px', height: '17px', objectFit: 'contain' }}
              />
              <span>Hellou App</span>
            </button>

            <button
              type="button"
              onClick={() => copyText(catalogUrl, '🔗 Enlace del catálogo copiado al portapapeles.')}
              style={{
                background: '#FFFFFF',
                color: '#1E293B',
                border: '1px solid #CBD5E1',
                borderRadius: '10px',
                padding: '7px 13px',
                fontSize: '12px',
                fontWeight: '800',
                cursor: 'pointer',
              }}
            >
              🔗 Copiar enlace
            </button>

            {notice && (
              <span style={{ fontSize: '12px', fontWeight: '800', color: '#059669', marginLeft: 'auto' }}>
                {notice}
              </span>
            )}
          </div>
        </div>

        {/* Vista Previa del Catálogo */}
        <div style={{ padding: '18px 20px 22px', overflowY: 'auto', flex: 1, background: '#FFFFFF' }}>
          <div
            style={{
              background: '#FFF7ED',
              border: '1px solid #FDBA74',
              borderRadius: '14px',
              padding: '10px 14px',
              marginBottom: '16px',
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              gap: '8px',
              fontSize: '12.5px',
              fontWeight: '800',
              color: '#9A3412',
            }}
          >
            <span>🔥 30% OFF en Bolsas Personalizadas · Diseño digital incluido</span>
            <span>📲 Pedidos y Cotizaciones: +1 (809) 909-0455</span>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(210px, 1fr))',
              gap: '14px',
            }}
          >
            {catalogItems.map((item) => (
              <div
                key={item.id}
                style={{
                  border: '1px solid #E2E8F0',
                  borderRadius: '16px',
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                  background: '#FFFFFF',
                  boxShadow: '0 4px 12px rgba(15, 23, 42, 0.05)',
                }}
              >
                <div style={{ position: 'relative', height: '140px', background: '#F8FAFC' }}>
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                  <span
                    style={{
                      position: 'absolute',
                      top: '8px',
                      left: '8px',
                      background: item.quoteOnly ? '#F26000' : '#0F172A',
                      color: '#FFFFFF',
                      fontSize: '10px',
                      fontWeight: '900',
                      padding: '3px 9px',
                      borderRadius: '999px',
                    }}
                  >
                    {item.quoteOnly ? item.offerTag || 'OFERTA' : `RD$ ${Number(item.price || 0).toLocaleString()}`}
                  </span>
                </div>
                <div style={{ padding: '11px 12px', display: 'flex', flexDirection: 'column', flex: 1 }}>
                  <div style={{ fontSize: '13px', fontWeight: '900', color: '#0F172A', lineHeight: 1.25, marginBottom: '4px' }}>
                    {item.name}
                  </div>
                  <div style={{ fontSize: '11.5px', color: '#475569', lineHeight: 1.4, flex: 1, marginBottom: '8px' }}>
                    {item.description}
                  </div>
                  <div
                    style={{
                      background: '#F0FDF4',
                      color: '#15803D',
                      border: '1px solid #BBF7D0',
                      borderRadius: '8px',
                      padding: '5px 8px',
                      fontSize: '11px',
                      fontWeight: '800',
                      textAlign: 'center',
                    }}
                  >
                    {item.quoteOnly ? '💬 Cotizar por WhatsApp' : '🛒 Disponible en Tienda'}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

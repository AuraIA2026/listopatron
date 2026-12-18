import React, { useState, useRef, useEffect } from 'react';
import { trackEvent } from '../utils/analytics';
import './BagCustomizerStudio.css';

const WA_NUMBER = '18099090455';
const HELLOU_APP_URL = 'https://hellou-three.vercel.app/';

const BAG_COLORS = [
  { id: 'kraft', name: 'Kraft Natural', hex: '#C79E72', hexDark: '#A87D52', defaultInk: '#1F1610', handleHex: '#8C6239' },
  { id: 'white', name: 'Blanco Premium', hex: '#F8FAFC', hexDark: '#E2E8F0', defaultInk: '#0F172A', handleHex: '#CBD5E1' },
  { id: 'black', name: 'Negro Mate', hex: '#1B1D24', hexDark: '#0F1015', defaultInk: '#FFFFFF', handleHex: '#334155' },
  { id: 'cream', name: 'Crema Gourmet', hex: '#F3E8D2', hexDark: '#DFCFAF', defaultInk: '#3B2618', handleHex: '#B79C75' },
  { id: 'red', name: 'Rojo Marca', hex: '#C81E1E', hexDark: '#991B1B', defaultInk: '#FFFFFF', handleHex: '#7F1D1D' },
];

const INK_COLORS = [
  { id: '#1F1610', label: 'Negro' },
  { id: '#FFFFFF', label: 'Blanco' },
  { id: '#F26000', label: 'Naranja' },
  { id: '#C81E1E', label: 'Rojo' },
  { id: '#15803D', label: 'Verde' },
  { id: '#D4A017', label: 'Dorado' },
  { id: '#1D4ED8', label: 'Azul' },
];

const FONT_STYLES = [
  { id: 'modern', label: 'Moderna', family: "'Outfit', 'Segoe UI', sans-serif" },
  { id: 'bold', label: 'Impacto', family: "'Fredoka One', 'Arial Black', sans-serif" },
  { id: 'elegant', label: 'Elegante', family: "Georgia, 'Times New Roman', serif" },
];

const BAG_SIZES = ['Pequeña (Postres / Café)', 'Mediana (Restaurante / Delivery)', 'Grande (Combos / Boutique)'];
const QUANTITIES = ['100 bolsas', '250 bolsas', '500 bolsas', '1,000+ bolsas'];

export default function BagCustomizerStudio({ preset }) {
  const fileInputRef = useRef(null);

  const [productType, setProductType] = useState('bag'); // 'bag' | 'box' | 'cup'
  const [viewMode, setViewMode] = useState('all'); // 'all' | 'front' | 'side' | 'back'
  const [bagColorId, setBagColorId] = useState('kraft');
  const [bagStyle, setBagStyle] = useState('handles'); // 'handles' | 'fold'
  const [inkColor, setInkColor] = useState('#1F1610');
  const [fontStyleId, setFontStyleId] = useState('modern');

  // Logo subido por el usuario
  const [logoDataUrl, setLogoDataUrl] = useState(null);
  const [logoFileName, setLogoFileName] = useState('');
  const [logoScale, setLogoScale] = useState(64); // % del ancho de la bolsa
  const [removeWhiteBg, setRemoveWhiteBg] = useState(true);

  // Datos del negocio
  const [brandName, setBrandName] = useState('Tu Negocio RD');
  const [slogan, setSlogan] = useState('Calidad y frescura en cada entrega');
  const [businessPhone, setBusinessPhone] = useState('809-000-0000');
  const [socialHandle, setSocialHandle] = useState('@tunegociord');
  const [address, setAddress] = useState('Santo Domingo, RD');
  const [backMessage, setBackMessage] = useState('¡Gracias por preferirnos!');
  const [bagSize, setBagSize] = useState(BAG_SIZES[1]);
  const [quantity, setQuantity] = useState(QUANTITIES[1]);

  const [statusNotice, setStatusNotice] = useState('');
  const [exporting, setExporting] = useState(false);

  useEffect(() => {
    if (!preset) return;
    if (preset.bagColorId) {
      const targetColor = BAG_COLORS.find((c) => c.id === preset.bagColorId);
      if (targetColor) {
        setBagColorId(targetColor.id);
        setInkColor(targetColor.defaultInk);
      }
    }
    if (preset.bagStyle) {
      setBagStyle(preset.bagStyle);
    }
    setProductType(preset.productType || 'bag');
    setViewMode('all');
  }, [preset]);

  const activeBag = BAG_COLORS.find((c) => c.id === bagColorId) || BAG_COLORS[0];
  const activeFont = FONT_STYLES.find((f) => f.id === fontStyleId) || FONT_STYLES[0];

  const handleSelectBagColor = (colorObj) => {
    setBagColorId(colorObj.id);
    // Ajustar tinta automáticamente si choca con el fondo
    if (colorObj.id === 'black' && inkColor === '#1F1610') {
      setInkColor('#FFFFFF');
    } else if (colorObj.id === 'red' && (inkColor === '#C81E1E' || inkColor === '#1F1610')) {
      setInkColor('#FFFFFF');
    } else if ((colorObj.id === 'white' || colorObj.id === 'cream') && inkColor === '#FFFFFF') {
      setInkColor('#1F1610');
    }
  };

  const handleLogoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      setLogoDataUrl(ev.target.result);
      setLogoFileName(file.name);
      trackEvent('subir_logo_bolsa', { fileType: file.type || 'image' });
    };
    reader.readAsDataURL(file);
  };

  const buildWhatsAppMessage = () => {
    const productNameLabel =
      productType === 'box'
        ? 'Caja de Delivery / Burger Personalizada'
        : productType === 'cup'
          ? 'Vaso Personalizado con Tapa'
          : `Bolsa Personalizada (${bagStyle === 'handles' ? 'Con Asas' : 'Sin Asas / Plegada'})`;
    const facesLabel =
      productType === 'box'
        ? 'Tapa Superior y Frente'
        : productType === 'cup'
          ? 'Frente y Parte Trasera del Vaso'
          : 'Frente, Lado y Parte de Atrás';

    const lines = [
      `¡Hola Listo Patrón! 🎨 Terminé de personalizar mi *${productNameLabel}* en la herramienta de la web y quiero cotizarla:`,
      '',
      `*Producto:* ${productNameLabel}`,
      `*Color:* ${activeBag.name}`,
      `*Tamaño:* ${bagSize}`,
      `*Cantidad estimada:* ${quantity}`,
      `*Color de impresión:* ${INK_COLORS.find((i) => i.id === inkColor)?.label || inkColor}`,
      `*Logo subido:* ${logoDataUrl ? `Sí (${logoFileName || 'Logo del cliente'})` : 'Solo texto / diseño asistido'}`,
      '',
      `*Datos incluidos (${facesLabel}):*`,
      `• Marca: ${brandName || 'Sin nombre'}`,
      slogan ? `• Eslogan: ${slogan}` : null,
      businessPhone ? `• Tel/WhatsApp: ${businessPhone}` : null,
      socialHandle ? `• Redes: ${socialHandle}` : null,
      address ? `• Dirección: ${address}` : null,
      backMessage ? `• Mensaje atrás: ${backMessage}` : null,
      '',
      'Adjunto la imagen de mi diseño para cotización rápida. 🙌',
    ].filter(Boolean);
    return lines.join('\n');
  };

  // Genera una imagen PNG nítida de las 3 caras (Frente · Costado · Parte de Atrás)
  const renderThreeSidesCanvasBlob = () =>
    new Promise((resolve) => {
      const canvas = document.createElement('canvas');
      canvas.width = 1440;
      canvas.height = 700;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        resolve(null);
        return;
      }

      // Fondo limpio
      const bgGrad = ctx.createLinearGradient(0, 0, 0, 700);
      bgGrad.addColorStop(0, '#FFFFFF');
      bgGrad.addColorStop(1, '#F1F5F9');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, 1440, 700);

      // Barra superior corporativa
      ctx.fillStyle = '#111318';
      ctx.fillRect(0, 0, 1440, 82);
      ctx.fillStyle = '#F26000';
      ctx.fillRect(0, 82, 1440, 5);

      ctx.fillStyle = '#FFFFFF';
      ctx.font = '900 28px "Segoe UI", sans-serif';
      const canvasHeading =
        productType === 'box'
          ? 'Listo Patrón — Diseño de Caja Delivery Personalizada'
          : productType === 'cup'
            ? 'Listo Patrón — Diseño de Vaso Personalizado'
            : 'Listo Patrón — Diseño Personalizado de Bolsa (3 Caras)';
      ctx.fillText(canvasHeading, 38, 44);
      ctx.fillStyle = '#CBD5E1';
      ctx.font = '600 16px "Segoe UI", sans-serif';
      ctx.fillText(
        `${activeBag.name} · ${bagStyle === 'handles' ? 'Con Asas' : 'Plegada'} · ${bagSize} · ${quantity} · WhatsApp +1 (809) 909-0455`,
        38,
        69
      );

      const drawRoundedRect = (x, y, w, h, r) => {
        ctx.beginPath();
        ctx.moveTo(x + r, y);
        ctx.lineTo(x + w - r, y);
        ctx.quadraticCurveTo(x + w, y, x + w, y + r);
        ctx.lineTo(x + w, y + h - r);
        ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
        ctx.lineTo(x + r, y + h);
        ctx.quadraticCurveTo(x, y + h, x, y + h - r);
        ctx.lineTo(x, y + r);
        ctx.quadraticCurveTo(x, y, x + r, y);
        ctx.closePath();
      };

      const drawBagShell = (x, y, w, h, isSide = false) => {
        // Asas si aplica
        if (bagStyle === 'handles') {
          ctx.save();
          ctx.strokeStyle = activeBag.handleHex;
          ctx.lineWidth = isSide ? 8 : 11;
          ctx.beginPath();
          const hx = x + w / 2;
          const hr = isSide ? w * 0.22 : w * 0.23;
          ctx.arc(hx, y + 6, hr, Math.PI, 0, false);
          ctx.stroke();
          ctx.restore();
        }

        // Sombra suave
        ctx.save();
        ctx.shadowColor = 'rgba(15, 23, 42, 0.28)';
        ctx.shadowBlur = 24;
        ctx.shadowOffsetY = 14;
        const bodyGrad = ctx.createLinearGradient(x, y, x + w, y + h);
        bodyGrad.addColorStop(0, activeBag.hex);
        bodyGrad.addColorStop(1, activeBag.hexDark);
        ctx.fillStyle = bodyGrad;
        drawRoundedRect(x, y, w, h, 12);
        ctx.fill();
        ctx.restore();

        // Doblez superior si es sin asas
        if (bagStyle === 'fold') {
          ctx.fillStyle = 'rgba(0,0,0,0.12)';
          ctx.fillRect(x, y, w, 34);
          ctx.strokeStyle = 'rgba(0,0,0,0.22)';
          ctx.setLineDash([6, 5]);
          ctx.beginPath();
          ctx.moveTo(x, y + 34);
          ctx.lineTo(x + w, y + 34);
          ctx.stroke();
          ctx.setLineDash([]);
        }

        // Pliegue lateral
        if (isSide) {
          ctx.strokeStyle = 'rgba(0,0,0,0.22)';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(x + w / 2, y);
          ctx.lineTo(x + w / 2, y + h);
          ctx.stroke();
        }
      };

      const drawLabelPill = (cx, y, text, accent = false) => {
        ctx.font = '800 16px "Segoe UI", sans-serif';
        const tw = ctx.measureText(text).width + 36;
        ctx.fillStyle = accent ? '#F26000' : '#0F172A';
        drawRoundedRect(cx - tw / 2, y, tw, 32, 16);
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.textAlign = 'center';
        ctx.fillText(text, cx, y + 21);
      };

      const finishDraw = (loadedImg) => {
        // 1) FRENTE
        const fx = 110;
        const fy = 175;
        const fw = 350;
        const fh = 430;
        drawBagShell(fx, fy, fw, fh, false);
        drawLabelPill(fx + fw / 2, 626, '1 · FRENTE', false);

        // 2) COSTADO / LADO
        const sx = 615;
        const sy = 175;
        const sw = 210;
        const sh = 430;
        drawBagShell(sx, sy, sw, sh, true);
        drawLabelPill(sx + sw / 2, 626, '2 · LADO / COSTADO', true);

        // 3) PARTE DE ATRÁS
        const bx = 980;
        const by = 175;
        const bw = 350;
        const bh = 430;
        drawBagShell(bx, by, bw, bh, false);
        drawLabelPill(bx + bw / 2, 626, '3 · PARTE DE ATRÁS', false);

        // Contenido FRENTE
        ctx.textAlign = 'center';
        ctx.fillStyle = inkColor;
        let frontTextY = fy + 210;
        if (loadedImg) {
          const maxW = (fw * logoScale) / 100;
          const ratio = loadedImg.height / (loadedImg.width || 1);
          let drawW = maxW;
          let drawH = drawW * ratio;
          if (drawH > 180) {
            drawH = 180;
            drawW = drawH / (ratio || 1);
          }
          ctx.save();
          if (removeWhiteBg && bagColorId !== 'black' && bagColorId !== 'red') {
            ctx.globalCompositeOperation = 'multiply';
          }
          ctx.drawImage(loadedImg, fx + (fw - drawW) / 2, fy + 85, drawW, drawH);
          ctx.restore();
          frontTextY = fy + 95 + drawH + 34;
        }
        ctx.font = `900 30px ${activeFont.family}`;
        ctx.fillText((brandName || 'Tu Negocio').slice(0, 24), fx + fw / 2, frontTextY, fw - 36);
        if (slogan) {
          ctx.font = `600 17px ${activeFont.family}`;
          ctx.fillText(slogan.slice(0, 38), fx + fw / 2, frontTextY + 32, fw - 40);
        }

        // Contenido COSTADO / LADO
        ctx.save();
        ctx.translate(sx + sw / 2, sy + sh / 2);
        ctx.rotate(-Math.PI / 2);
        ctx.fillStyle = inkColor;
        ctx.textAlign = 'center';
        ctx.font = `900 24px ${activeFont.family}`;
        ctx.fillText((brandName || 'TU NEGOCIO').toUpperCase().slice(0, 22), 0, -6, sh - 70);
        if (socialHandle || businessPhone) {
          ctx.font = `700 15px ${activeFont.family}`;
          ctx.fillText(`${socialHandle || ''}  ${businessPhone || ''}`.trim().slice(0, 34), 0, 22, sh - 70);
        }
        ctx.restore();

        // Contenido PARTE DE ATRÁS
        ctx.textAlign = 'center';
        ctx.fillStyle = inkColor;
        let backY = by + 135;
        if (loadedImg) {
          const maxW = Math.min(130, (bw * logoScale) / 150);
          const ratio = loadedImg.height / (loadedImg.width || 1);
          const drawW = maxW;
          const drawH = Math.min(95, drawW * ratio);
          ctx.save();
          if (removeWhiteBg && bagColorId !== 'black' && bagColorId !== 'red') {
            ctx.globalCompositeOperation = 'multiply';
          }
          ctx.drawImage(loadedImg, bx + (bw - drawW) / 2, by + 65, drawW, drawH);
          ctx.restore();
          backY = by + 75 + drawH + 28;
        }
        ctx.font = `900 24px ${activeFont.family}`;
        ctx.fillText((brandName || 'Tu Negocio').slice(0, 24), bx + bw / 2, backY, bw - 36);

        const backLines = [
          backMessage ? `“${backMessage}”` : '',
          businessPhone ? `📞 ${businessPhone}` : '',
          socialHandle ? `📱 ${socialHandle}` : '',
          address ? `📍 ${address}` : '',
        ].filter(Boolean);

        ctx.font = `700 16px ${activeFont.family}`;
        backLines.forEach((line, idx) => {
          ctx.fillText(line.slice(0, 38), bx + bw / 2, backY + 38 + idx * 30, bw - 40);
        });

        canvas.toBlob((blob) => resolve(blob), 'image/png', 0.95);
      };

      if (logoDataUrl) {
        const img = new Image();
        img.onload = () => finishDraw(img);
        img.onerror = () => finishDraw(null);
        img.src = logoDataUrl;
      } else {
        finishDraw(null);
      }
    });

  const downloadDesignPng = async (silentNotice = false) => {
    setExporting(true);
    try {
      const blob = await renderThreeSidesCanvasBlob();
      if (!blob) return null;
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      const safeName = (brandName || 'mi-bolsa').toLowerCase().replace(/[^a-z0-9]+/g, '-');
      a.href = url;
      a.download = `bolsa-personalizada-${safeName}.png`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 1500);
      if (!silentNotice) {
        setStatusNotice('✓ Imagen de tu bolsa (Frente · Lado · Atrás) descargada en PNG lista para enviar.');
        setTimeout(() => setStatusNotice(''), 4500);
      }
      return blob;
    } finally {
      setExporting(false);
    }
  };

  const handleShareWhatsApp = async () => {
    trackEvent('compartir_bolsa_personalizada', {
      channel: 'whatsapp',
      bagColor: activeBag.id,
      bagStyle,
      hasLogo: Boolean(logoDataUrl),
    });

    const msg = buildWhatsAppMessage();
    const waUrl = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;

    // 1) Intentar Web Share con archivo PNG real (ideal en celulares Android/iOS)
    try {
      const blob = await renderThreeSidesCanvasBlob();
      if (blob && typeof navigator !== 'undefined' && navigator.canShare && navigator.share) {
        const file = new File([blob], 'bolsa-personalizada-listo-patron.png', { type: 'image/png' });
        if (navigator.canShare({ files: [file] })) {
          await navigator.share({
            title: `Diseño de Bolsa — ${brandName}`,
            text: msg,
            files: [file],
          });
          setStatusNotice('✓ ¡Diseño compartido! También puedes abrir directo nuestro WhatsApp si lo prefieres.');
          return;
        }
      }
      // 2) En PC / navegadores sin file-share: descargamos el PNG y abrimos WhatsApp con todo prellenado
      if (blob) {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'bolsa-personalizada-listo-patron.png';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(() => URL.revokeObjectURL(url), 1500);
      }
    } catch {
      // Si el usuario cancela Web Share, igual abrimos WhatsApp directo
    }

    window.open(waUrl, '_blank', 'noopener,noreferrer');
    setStatusNotice(
      '✓ Descargamos tu diseño PNG (3 caras) y abrimos WhatsApp con todos tus datos — solo adjunta la imagen en el chat.'
    );
  };

  const handleShareHellou = async () => {
    trackEvent('compartir_bolsa_personalizada', { channel: 'hellou_app' });
    const text = buildWhatsAppMessage();
    try {
      if (navigator.clipboard?.writeText) await navigator.clipboard.writeText(text);
    } catch {
      // ignore clipboard errors
    }
    window.open(HELLOU_APP_URL, '_blank', 'noopener,noreferrer');
    setStatusNotice('✓ Detalles de tu bolsa copiados — pégalos en Hellou App para compartir tu diseño.');
  };

  const renderHandles = (isSide = false) => {
    if (bagStyle !== 'handles') return null;
    return (
      <div className={`lp-bag-handles ${isSide ? 'side-handles' : ''}`} aria-hidden="true">
        <svg viewBox="0 0 120 55" width="100%" height="100%" preserveAspectRatio="none">
          <path
            d="M 20 55 C 20 8, 100 8, 100 55"
            fill="none"
            stroke={activeBag.handleHex}
            strokeWidth={isSide ? '10' : '8'}
            strokeLinecap="round"
          />
          <path
            d="M 24 55 C 24 14, 96 14, 96 55"
            fill="none"
            stroke="rgba(255,255,255,0.22)"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </div>
    );
  };

  const bagSurfaceStyle = {
    background: `linear-gradient(145deg, ${activeBag.hex} 0%, ${activeBag.hexDark} 100%)`,
    color: inkColor,
    fontFamily: activeFont.family,
  };

  const logoBlendStyle =
    removeWhiteBg && bagColorId !== 'black' && bagColorId !== 'red'
      ? { mixBlendMode: 'multiply' }
      : undefined;

  const showFront = viewMode === 'all' || viewMode === 'front';
  const showSide = viewMode === 'all' || viewMode === 'side';
  const showBack = viewMode === 'all' || viewMode === 'back';

  return (
    <section id="personalizar-bolsa" className="lp-bag-studio" aria-label="Personalizador de bolsas en vivo">
      {/* HEADER */}
      <div className="lp-bag-studio-header">
        <div className="lp-bag-studio-title-wrap">
          <span className="lp-bag-studio-eyebrow">🎨 Estudio de Personalización en Vivo · Bolsas · Cajas · Vasos</span>
          <h2 className="lp-bag-studio-title">Personaliza Tu Empaque Antes de Pedirlo</h2>
          <p className="lp-bag-studio-sub">
            Sube tu logo una sola vez y míralo al instante en <strong>Bolsa (3 Caras)</strong>, <strong>Caja de Delivery</strong> o <strong>Vaso Personalizado</strong>. Al terminar, compártelo directo por WhatsApp.
          </p>
        </div>
        <div
          style={{
            background: 'linear-gradient(135deg, #FF7A1F 0%, #F26000 100%)',
            color: '#FFFFFF',
            padding: '10px 16px',
            borderRadius: '14px',
            fontSize: '12.5px',
            fontWeight: '900',
            textAlign: 'center',
            boxShadow: '0 8px 20px rgba(242, 96, 0, 0.35)',
          }}
        >
          🔥 30% OFF EN BOLSAS
          <div style={{ fontSize: '11px', fontWeight: '700', opacity: 0.92 }}>Diseño gratis con tu pedido</div>
        </div>
      </div>

      {/* BODY: PREVIEW + CONTROLES */}
      <div className="lp-bag-studio-body">
        {/* IZQUIERDA: SELECTOR DE EMPAQUE + VISTAS EN VIVO */}
        <div className="lp-bag-stage-col">
          {/* SELECTOR DE PRODUCTO: BOLSA / CAJA / VASO */}
          <div className="lp-customizer-product-switcher" role="tablist" aria-label="Tipo de empaque a personalizar">
            {[
              { id: 'bag', icon: '🛍️', label: 'Bolsa (3 Caras)' },
              { id: 'box', icon: '📦', label: 'Caja Delivery' },
              { id: 'cup', icon: '🥤', label: 'Vaso Personalizado' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={productType === item.id}
                onClick={() => {
                  setProductType(item.id);
                  setViewMode('all');
                  trackEvent('cambiar_tipo_personalizador', { productType: item.id });
                }}
                className={`lp-customizer-prod-btn ${productType === item.id ? 'active' : ''}`}
              >
                <span>{item.icon}</span>
                <span>{item.label}</span>
              </button>
            ))}
          </div>

          {productType === 'bag' && (
            <div className="lp-bag-view-tabs">
              <div className="lp-bag-view-pills">
                {[
                  { id: 'all', label: '👁️ Las 3 Caras' },
                  { id: 'front', label: '1. Frente' },
                  { id: 'side', label: '2. Lado' },
                  { id: 'back', label: '3. Parte de Atrás' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setViewMode(tab.id)}
                    className={`lp-bag-view-pill ${viewMode === tab.id ? 'active' : ''}`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
              <span style={{ fontSize: '11.5px', fontWeight: '700', color: '#64748B' }}>
                Haz clic en cualquier bolsa para acercarla
              </span>
            </div>
          )}

          {productType === 'bag' && (
            <div className={`lp-bag-stage-canvas ${viewMode === 'all' ? 'mode-all' : 'mode-single'}`}>
            {/* 1. CARA FRONTAL */}
            {showFront && (
              <div
                className="lp-bag-mockup-slot"
                onClick={() => setViewMode(viewMode === 'front' ? 'all' : 'front')}
                title="Clic para ampliar o ver todas las caras"
              >
                <div className="lp-bag-visual" style={{ width: '100%' }}>
                  {renderHandles(false)}
                  <div className="lp-bag-body front-body" style={bagSurfaceStyle}>
                    <div className="lp-bag-paper-texture" />
                    {bagStyle === 'fold' ? <div className="lp-bag-top-fold" /> : <div className="lp-bag-top-rim" />}

                    <div className="lp-bag-print-zone">
                      {logoDataUrl ? (
                        <img
                          src={logoDataUrl}
                          alt="Logo frente"
                          className="lp-bag-logo-img"
                          style={{ width: `${logoScale}%`, maxHeight: '118px', ...logoBlendStyle }}
                        />
                      ) : (
                        <div className="lp-bag-logo-placeholder">
                          ⬆️ TU LOGO AQUÍ
                          <div style={{ fontSize: '9.5px', fontWeight: '700', marginTop: '2px' }}>Sube tu imagen</div>
                        </div>
                      )}

                      {brandName && (
                        <div className="lp-bag-brand-text" style={{ fontSize: viewMode === 'front' ? '22px' : '16px' }}>
                          {brandName}
                        </div>
                      )}
                      {slogan && <div className="lp-bag-slogan-text">{slogan}</div>}
                    </div>
                  </div>
                  <div className="lp-bag-shadow-floor" />
                </div>
                <span className="lp-bag-slot-label">1 · Frente</span>
              </div>
            )}

            {/* 2. CARA LATERAL / COSTADO */}
            {showSide && (
              <div
                className="lp-bag-mockup-slot"
                onClick={() => setViewMode(viewMode === 'side' ? 'all' : 'side')}
                title="Clic para ampliar el costado"
              >
                <div className="lp-bag-visual" style={{ width: '100%' }}>
                  {renderHandles(true)}
                  <div className="lp-bag-body side-body" style={bagSurfaceStyle}>
                    <div className="lp-bag-paper-texture" />
                    {bagStyle === 'fold' ? <div className="lp-bag-top-fold" /> : <div className="lp-bag-top-rim" />}
                    <div className="lp-bag-gusset-crease" />

                    <div className="lp-bag-print-zone">
                      {logoDataUrl && (
                        <img
                          src={logoDataUrl}
                          alt="Logo costado"
                          className="lp-bag-logo-img"
                          style={{ width: '58%', maxHeight: '42px', marginBottom: '4px', ...logoBlendStyle }}
                        />
                      )}
                      <div className="lp-bag-side-vertical">{brandName || 'TU MARCA'}</div>
                      {(socialHandle || businessPhone) && (
                        <div className="lp-bag-side-handle-note">{socialHandle || businessPhone}</div>
                      )}
                    </div>
                  </div>
                  <div className="lp-bag-shadow-floor" />
                </div>
                <span className="lp-bag-slot-label side-tag">2 · Lado</span>
              </div>
            )}

            {/* 3. PARTE DE ATRÁS (FRENTE USADO COMO REVERSO CON DATOS) */}
            {showBack && (
              <div
                className="lp-bag-mockup-slot"
                onClick={() => setViewMode(viewMode === 'back' ? 'all' : 'back')}
                title="Clic para ampliar la parte de atrás"
              >
                <div className="lp-bag-visual" style={{ width: '100%' }}>
                  {renderHandles(false)}
                  <div className="lp-bag-body front-body" style={bagSurfaceStyle}>
                    <div className="lp-bag-paper-texture" />
                    {bagStyle === 'fold' ? <div className="lp-bag-top-fold" /> : <div className="lp-bag-top-rim" />}

                    <div className="lp-bag-print-zone">
                      {logoDataUrl ? (
                        <img
                          src={logoDataUrl}
                          alt="Logo atrás"
                          className="lp-bag-logo-img"
                          style={{ width: `${Math.max(34, Math.round(logoScale * 0.62))}%`, maxHeight: '64px', ...logoBlendStyle }}
                        />
                      ) : (
                        <div style={{ fontSize: '18px', opacity: 0.8 }}>🛍️</div>
                      )}

                      {brandName && (
                        <div className="lp-bag-brand-text" style={{ fontSize: viewMode === 'back' ? '18px' : '13.5px' }}>
                          {brandName}
                        </div>
                      )}

                      {backMessage && (
                        <div className="lp-bag-slogan-text" style={{ fontStyle: 'italic' }}>
                          “{backMessage}”
                        </div>
                      )}

                      <div className="lp-bag-back-details">
                        {businessPhone && <div>📞 {businessPhone}</div>}
                        {socialHandle && <div>📱 {socialHandle}</div>}
                        {address && <div>📍 {address}</div>}
                      </div>
                    </div>
                  </div>
                  <div className="lp-bag-shadow-floor" />
                </div>
                <span className="lp-bag-slot-label">3 · Parte de Atrás</span>
              </div>
            )}
            </div>
          )}

          {/* MODO 2: CAJA DE DELIVERY / BURGER (TAPA + FRENTE) */}
          {productType === 'box' && (
            <div className="lp-bag-stage-canvas mode-duo">
              <div className="lp-bag-mockup-slot" style={{ cursor: 'default' }}>
                <div className="lp-box-lid" style={bagSurfaceStyle}>
                  <div className="lp-bag-paper-texture" />
                  <div className="lp-box-lid-crease" />
                  <div className="lp-bag-print-zone">
                    {logoDataUrl ? (
                      <img
                        src={logoDataUrl}
                        alt="Logo tapa caja"
                        className="lp-bag-logo-img"
                        style={{ width: `${Math.min(72, logoScale)}%`, maxHeight: '100px', ...logoBlendStyle }}
                      />
                    ) : (
                      <div className="lp-bag-logo-placeholder">⬆️ TU LOGO EN LA TAPA</div>
                    )}
                    {brandName && <div className="lp-bag-brand-text" style={{ fontSize: '17px' }}>{brandName}</div>}
                    {slogan && <div className="lp-bag-slogan-text">{slogan}</div>}
                  </div>
                </div>
                <div className="lp-bag-shadow-floor" />
                <span className="lp-bag-slot-label">1 · Tapa Superior</span>
              </div>

              <div className="lp-bag-mockup-slot" style={{ cursor: 'default' }}>
                <div className="lp-box-front" style={bagSurfaceStyle}>
                  <div className="lp-bag-paper-texture" />
                  <div className="lp-box-tab-notch" />
                  <div className="lp-bag-print-zone" style={{ marginTop: '10px' }}>
                    {brandName && <div className="lp-bag-brand-text" style={{ fontSize: '15px' }}>{brandName}</div>}
                    {backMessage && <div className="lp-bag-slogan-text" style={{ fontStyle: 'italic' }}>“{backMessage}”</div>}
                    <div className="lp-bag-back-details">
                      {businessPhone && <div>📞 {businessPhone}</div>}
                      {socialHandle && <div>📱 {socialHandle}</div>}
                      {address && <div>📍 {address}</div>}
                    </div>
                  </div>
                </div>
                <div className="lp-bag-shadow-floor" />
                <span className="lp-bag-slot-label side-tag">2 · Frente y Datos</span>
              </div>
            </div>
          )}

          {/* MODO 3: VASO PERSONALIZADO (FRENTE + ATRÁS) */}
          {productType === 'cup' && (
            <div className="lp-bag-stage-canvas mode-duo">
              <div className="lp-bag-mockup-slot" style={{ cursor: 'default' }}>
                <div className="lp-cup-wrap">
                  <div className="lp-cup-lid" />
                  <div className="lp-cup-body" style={bagSurfaceStyle}>
                    <div className="lp-bag-paper-texture" />
                    <div className="lp-cup-sleeve" />
                    <div className="lp-bag-print-zone">
                      {logoDataUrl ? (
                        <img
                          src={logoDataUrl}
                          alt="Logo vaso frente"
                          className="lp-bag-logo-img"
                          style={{ width: `${Math.min(72, logoScale)}%`, maxHeight: '86px', ...logoBlendStyle }}
                        />
                      ) : (
                        <div className="lp-bag-logo-placeholder">⬆️ TU LOGO</div>
                      )}
                      {brandName && <div className="lp-bag-brand-text" style={{ fontSize: '14.5px' }}>{brandName}</div>}
                      {slogan && <div className="lp-bag-slogan-text" style={{ fontSize: '9.5px' }}>{slogan}</div>}
                    </div>
                  </div>
                  <div className="lp-bag-shadow-floor" style={{ width: '60%' }} />
                </div>
                <span className="lp-bag-slot-label">1 · Frente del Vaso</span>
              </div>

              <div className="lp-bag-mockup-slot" style={{ cursor: 'default' }}>
                <div className="lp-cup-wrap">
                  <div className="lp-cup-lid" />
                  <div className="lp-cup-body" style={bagSurfaceStyle}>
                    <div className="lp-bag-paper-texture" />
                    <div className="lp-cup-sleeve" />
                    <div className="lp-bag-print-zone">
                      {backMessage && <div className="lp-bag-slogan-text" style={{ fontStyle: 'italic' }}>“{backMessage}”</div>}
                      <div className="lp-bag-back-details">
                        {businessPhone && <div>📞 {businessPhone}</div>}
                        {socialHandle && <div>📱 {socialHandle}</div>}
                        {address && <div>📍 {address}</div>}
                      </div>
                    </div>
                  </div>
                  <div className="lp-bag-shadow-floor" style={{ width: '60%' }} />
                </div>
                <span className="lp-bag-slot-label side-tag">2 · Parte Trasera</span>
              </div>
            </div>
          )}

          {/* Resumen rápido debajo de las 3 bolsas */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              gap: '8px',
              background: '#FFFFFF',
              border: '1px solid #E2E8F0',
              borderRadius: '14px',
              padding: '10px 14px',
              fontSize: '12px',
              fontWeight: '700',
              color: '#334155',
            }}
          >
            <span>🛍️ {activeBag.name} ({bagStyle === 'handles' ? 'Con Asas' : 'Plegada'})</span>
            <span>📐 {bagSize}</span>
            <span>📦 {quantity}</span>
          </div>
        </div>

        {/* DERECHA: HERRAMIENTA COMPLETA DE PERSONALIZACIÓN */}
        <div className="lp-bag-controls-col">
          {/* 1. SUBIR LOGO */}
          <div className="lp-bag-upload-box">
            <div className="lp-bag-upload-row">
              <div>
                <div style={{ fontSize: '12.5px', fontWeight: '900', color: '#9A3412' }}>
                  1. Sube el Logo de tu Negocio
                </div>
                <div style={{ fontSize: '11px', color: '#7C2D12', fontWeight: '600' }}>
                  {logoFileName ? `✓ Cargado: ${logoFileName}` : 'PNG, JPG o SVG (se aplica en las 3 caras)'}
                </div>
              </div>
              <div style={{ display: 'flex', gap: '6px' }}>
                <button
                  type="button"
                  className="lp-bag-upload-btn"
                  onClick={() => fileInputRef.current?.click()}
                >
                  📤 {logoDataUrl ? 'Cambiar Logo' : 'Subir Logo'}
                </button>
                {logoDataUrl && (
                  <button
                    type="button"
                    onClick={() => {
                      setLogoDataUrl(null);
                      setLogoFileName('');
                    }}
                    style={{
                      background: '#FFFFFF',
                      border: '1px solid #FCA5A5',
                      color: '#DC2626',
                      borderRadius: '10px',
                      padding: '8px 10px',
                      fontSize: '12px',
                      fontWeight: '800',
                      cursor: 'pointer',
                    }}
                  >
                    ✕
                  </button>
                )}
              </div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleLogoUpload}
                style={{ display: 'none' }}
              />
            </div>

            {logoDataUrl && (
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '12px', paddingTop: '4px' }}>
                <label style={{ flex: '1 1 140px', fontSize: '11.5px', fontWeight: '800', color: '#7C2D12' }}>
                  Tamaño del logo ({logoScale}%)
                  <input
                    type="range"
                    min="32"
                    max="92"
                    value={logoScale}
                    onChange={(e) => setLogoScale(Number(e.target.value))}
                    style={{ width: '100%', accentColor: '#F26000' }}
                  />
                </label>
                <label style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '11.5px', fontWeight: '800', color: '#7C2D12', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={removeWhiteBg}
                    onChange={(e) => setRemoveWhiteBg(e.target.checked)}
                    style={{ accentColor: '#F26000' }}
                  />
                  Quitar fondo blanco
                </label>
              </div>
            )}
          </div>

          {/* 2. COLOR Y TIPO DE BOLSA */}
          <div className="lp-bag-ctrl-group">
            <div className="lp-bag-ctrl-label">
              <span>2. Color y Estilo de la Bolsa</span>
            </div>
            <div className="lp-bag-swatch-row">
              {BAG_COLORS.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => handleSelectBagColor(c)}
                  className={`lp-bag-swatch-btn ${bagColorId === c.id ? 'active' : ''}`}
                >
                  <span className="lp-bag-swatch-dot" style={{ background: c.hex }} />
                  <span>{c.name}</span>
                </button>
              ))}
            </div>
            <div className="lp-bag-swatch-row" style={{ marginTop: '2px' }}>
              <button
                type="button"
                onClick={() => setBagStyle('handles')}
                className={`lp-bag-swatch-btn ${bagStyle === 'handles' ? 'active' : ''}`}
              >
                🛍️ Con Asas
              </button>
              <button
                type="button"
                onClick={() => setBagStyle('fold')}
                className={`lp-bag-swatch-btn ${bagStyle === 'fold' ? 'active' : ''}`}
              >
                🥡 Sin Asas (Plegada)
              </button>
            </div>
          </div>

          {/* 3. COLOR DE TINTA Y LETRA */}
          <div className="lp-bag-ctrl-group">
            <div className="lp-bag-ctrl-label">
              <span>3. Color de Impresión y Tipografía</span>
            </div>
            <div className="lp-bag-swatch-row">
              {INK_COLORS.map((ink) => (
                <button
                  key={ink.id}
                  type="button"
                  onClick={() => setInkColor(ink.id)}
                  className={`lp-bag-swatch-btn ${inkColor === ink.id ? 'active' : ''}`}
                  style={{ padding: '5px 9px' }}
                >
                  <span className="lp-bag-swatch-dot" style={{ background: ink.id }} />
                  <span>{ink.label}</span>
                </button>
              ))}
            </div>
            <div className="lp-bag-swatch-row">
              {FONT_STYLES.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFontStyleId(f.id)}
                  className={`lp-bag-swatch-btn ${fontStyleId === f.id ? 'active' : ''}`}
                  style={{ fontFamily: f.family }}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {/* 4. DATOS DEL NEGOCIO */}
          <div className="lp-bag-ctrl-group">
            <div className="lp-bag-ctrl-label">
              <span>4. Datos de tu Negocio (Frente · Lado · Atrás)</span>
            </div>
            <div className="lp-bag-input-grid">
              <input
                type="text"
                className="lp-bag-input"
                value={brandName}
                onChange={(e) => setBrandName(e.target.value)}
                placeholder="Nombre de tu negocio"
                aria-label="Nombre de tu negocio"
              />
              <input
                type="text"
                className="lp-bag-input"
                value={slogan}
                onChange={(e) => setSlogan(e.target.value)}
                placeholder="Eslogan (Frente)"
                aria-label="Eslogan"
              />
              <input
                type="text"
                className="lp-bag-input"
                value={businessPhone}
                onChange={(e) => setBusinessPhone(e.target.value)}
                placeholder="WhatsApp / Teléfono"
                aria-label="WhatsApp o teléfono del negocio"
              />
              <input
                type="text"
                className="lp-bag-input"
                value={socialHandle}
                onChange={(e) => setSocialHandle(e.target.value)}
                placeholder="Instagram / TikTok (@...)"
                aria-label="Instagram o red social"
              />
              <input
                type="text"
                className="lp-bag-input"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Dirección o sector (Atrás)"
                aria-label="Dirección del negocio"
              />
              <input
                type="text"
                className="lp-bag-input"
                value={backMessage}
                onChange={(e) => setBackMessage(e.target.value)}
                placeholder="Mensaje atrás (ej. ¡Gracias!)"
                aria-label="Mensaje en la parte de atrás"
              />
            </div>

            <div className="lp-bag-input-grid" style={{ marginTop: '2px' }}>
              <select
                className="lp-bag-input"
                value={bagSize}
                onChange={(e) => setBagSize(e.target.value)}
                aria-label="Tamaño de bolsa"
              >
                {BAG_SIZES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
              <select
                className="lp-bag-input"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                aria-label="Cantidad estimada"
              >
                {QUANTITIES.map((q) => (
                  <option key={q} value={q}>{q}</option>
                ))}
              </select>
            </div>
          </div>

          {/* 5. TERMINAR Y COMPARTIR POR WHATSAPP */}
          <div className="lp-bag-actions-box">
            <button
              type="button"
              className="lp-bag-wa-btn"
              onClick={handleShareWhatsApp}
              disabled={exporting}
            >
              <span>💬</span>
              <span>{exporting ? 'Preparando tu diseño...' : 'Terminar y Compartir por WhatsApp →'}</span>
            </button>

            <div className="lp-bag-secondary-actions">
              <button
                type="button"
                className="lp-bag-sec-btn"
                onClick={() => downloadDesignPng(false)}
                disabled={exporting}
              >
                <span>📸</span> Descargar Diseño (PNG)
              </button>

              <button
                type="button"
                className="lp-bag-sec-btn hellou"
                onClick={handleShareHellou}
              >
                <img
                  src="./assets/hellou_logo.png"
                  alt="Hellou App"
                  style={{ width: '17px', height: '17px', objectFit: 'contain' }}
                />
                <span>Compartir en Hellou App</span>
              </button>
            </div>

            {statusNotice && <div className="lp-bag-notice">{statusNotice}</div>}
          </div>
        </div>
      </div>
    </section>
  );
}

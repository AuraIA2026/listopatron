import React, { useState, useEffect } from 'react';
import { db } from '../firebase';
import { collection, addDoc, serverTimestamp, doc, getDoc } from 'firebase/firestore';

// Comprime imagen a base64 (o lee directamente si es PDF)
const compressImage = (file) => new Promise((resolve, reject) => {
  const reader = new FileReader();
  if (file.type === 'application/pdf' || (file.name && file.name.toLowerCase().endsWith('.pdf'))) {
    reader.onload = (e) => resolve(e.target.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
    return;
  }
  reader.onload = (e) => {
    const img = new Image();
    img.onload = () => {
      const MAX = 900;
      let { width, height } = img;
      if (width > height) { if (width > MAX) { height = Math.round(height * MAX / width); width = MAX; } }
      else { if (height > MAX) { width = Math.round(width * MAX / height); height = MAX; } }
      const canvas = document.createElement("canvas");
      canvas.width = width; canvas.height = height;
      canvas.getContext("2d").drawImage(img, 0, 0, width, height);
      resolve(canvas.toDataURL("image/jpeg", 0.8));
    };
    img.onerror = reject;
    img.src = e.target.result;
  };
  reader.onerror = reject;
  reader.readAsDataURL(file);
});

// Catálogo compartido de planes profesionales de Listo Patrón
export const PLANS_CATALOG = [
  {
    num: 1,
    id: 'standard',
    azulLink: 'https://pagos.azul.com.do/19b49e0e',
    badge: 'BÁSICO',
    name: 'Plan Estándar',
    stars: '⭐ 0-3.9',
    contracts: '3 contratos',
    numContracts: 3,
    price: 'RD$500',
    priceNum: 500,
    emoji: '🔹',
    class3d: 'plan-3d-standard',
    color: '#16a34a',
    lightBg: '#F0FDF4',
    borderColor: '#86EFAC',
    bg: 'linear-gradient(135deg, #2E7D32 0%, #1B5E20 100%)',
    cardGradient: 'linear-gradient(135deg, #15803D 0%, #166534 100%)',
    benefits: [
      '3 contratos al mes incluidos en la aplicación.',
      'Ideal para profesionales que realizan servicios ocasionales.',
      'Visibilidad básica en los listados de búsqueda.',
      'Calificaciones y comentarios de clientes habilitados.',
      'Soporte técnico estándar a través de la aplicación.'
    ]
  },
  {
    num: 2,
    id: 'gold',
    azulLink: 'https://pagos.azul.com.do/c3c95573',
    badge: 'POPULAR',
    name: 'Plan Gold',
    stars: '⭐ 4.0-4.7',
    contracts: '8 contratos',
    numContracts: 8,
    price: 'RD$1,000',
    priceNum: 1000,
    emoji: '🥇',
    class3d: 'plan-3d-gold',
    color: '#B8860B',
    lightBg: '#FFFBEB',
    borderColor: '#FCD34D',
    bg: 'linear-gradient(135deg, #D4A017 0%, #B8780A 100%)',
    cardGradient: 'linear-gradient(135deg, #B45309 0%, #92400E 100%)',
    benefits: [
      '8 contratos al mes incluidos (¡Más del doble que el plan estándar!).',
      'Destacado popular en los listados de búsqueda.',
      'Posicionamiento mejorado en los resultados de búsqueda.',
      'Acceso prioritario a nuevas solicitudes en tu área de cobertura.',
      'Soporte directo y personalizado a través de WhatsApp.'
    ]
  },
  {
    num: 3,
    id: 'platinum',
    azulLink: 'https://pagos.azul.com.do/58c2d25f',
    badge: 'ACTIVO',
    name: 'Plan Platinum',
    stars: '⭐ 4.5-4.7',
    contracts: '12 contratos',
    numContracts: 12,
    price: 'RD$1,500',
    priceNum: 1500,
    emoji: '🥈',
    class3d: 'plan-3d-platinum',
    color: '#475569',
    lightBg: '#F8FAFC',
    borderColor: '#CBD5E1',
    bg: 'linear-gradient(135deg, #64748B 0%, #475569 100%)',
    cardGradient: 'linear-gradient(135deg, #334155 0%, #1E293B 100%)',
    benefits: [
      '12 contratos al mes incluidos (¡Ideal para profesionales muy activos!).',
      'Insignia de "Profesional Recomendado" visible en tu perfil.',
      'Posicionamiento de búsqueda prioritario sobre Estándar y Gold.',
      'Notificaciones de solicitudes en tiempo real con 5 segundos de ventaja.',
      'Soporte VIP y asesoría personalizada de Listo Patrón.'
    ]
  },
  {
    num: 4,
    id: 'vip',
    azulLink: 'https://pagos.azul.com.do/9e926de9',
    badge: 'ÉLITE',
    name: 'Plan VIP',
    stars: '⭐ 4.8-5.0',
    contracts: '∞ contratos',
    numContracts: 999,
    price: 'RD$2,500',
    priceNum: 2500,
    emoji: '💎',
    class3d: 'plan-3d-vip',
    color: '#F26000',
    lightBg: '#FFF7ED',
    borderColor: '#FDBA74',
    isVip: true,
    bg: 'linear-gradient(135deg, #F26000 0%, #EA580C 100%)',
    cardGradient: 'linear-gradient(135deg, #C2410C 0%, #9A3412 100%)',
    benefits: [
      'Contratos ILIMITADOS (Aplica a todos los trabajos que quieras sin restricciones).',
      'Insignia de "Élite VIP" en tu perfil y máxima exposición en la app.',
      'Primeros resultados de búsqueda garantizados siempre.',
      'Alertas instantáneas y prioritarias de todas las solicitudes publicadas.',
      'Soporte telefónico dedicado 24/7 y asistencia de cuenta premium.'
    ]
  }
];

export function PlanHoverPreviewPanel({ plan, onSelect }) {
  return (
    <div style={{ marginTop: '20px' }}>
      <style>{`
        @keyframes lpPlanHoverReveal {
          from { opacity: 0; transform: translateY(6px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .lp-plan-hover-benefits {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 10px 18px;
        }
        .lp-plan-hover-header {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
        }
        .lp-plans-modal-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 14px;
          justify-items: center;
        }
        @media (max-width: 840px) {
          .lp-plans-modal-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
          .lp-plan-hover-benefits {
            grid-template-columns: 1fr;
          }
        }
        @media (max-width: 480px) {
          .lp-plans-modal-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      {!plan ? (
        <div
          style={{
            background: '#F8FAFC',
            border: '1.5px dashed #CBD5E1',
            borderRadius: '18px',
            padding: '14px 18px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '10px',
            textAlign: 'center',
            color: '#475569',
            fontSize: '13.5px',
            fontWeight: '700'
          }}
        >
          <span style={{ fontSize: '18px' }}>👆</span>
          <span>
            Pasa el cursor sobre cualquiera de los planes para ver toda su información y beneficios antes de elegir.
          </span>
        </div>
      ) : (
        <div
          key={plan.id}
          role="region"
          aria-live="polite"
          aria-label={`Detalles del ${plan.name}`}
          style={{
            background: plan.lightBg || '#F8FAFC',
            border: `2px solid ${plan.borderColor || plan.color}`,
            borderRadius: '22px',
            padding: '18px 20px',
            boxShadow: `0 12px 28px -10px ${plan.color}38`,
            animation: 'lpPlanHoverReveal 0.22s ease-out both',
            textAlign: 'left'
          }}
        >
          {/* Encabezado con nombre, insignia, datos clave y botón rápido */}
          <div
            className="lp-plan-hover-header"
            style={{
              paddingBottom: '14px',
              marginBottom: '14px',
              borderBottom: `1px solid ${plan.borderColor || '#E2E8F0'}`
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
              <div
                style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '14px',
                  background: plan.bg,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '22px',
                  boxShadow: `0 6px 14px ${plan.color}40`,
                  flexShrink: 0
                }}
              >
                {plan.emoji}
              </div>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                  <h3 style={{ margin: 0, fontSize: '18px', fontWeight: '900', color: '#0F172A', lineHeight: 1.2 }}>
                    {plan.name}
                  </h3>
                  <span
                    style={{
                      background: plan.color,
                      color: '#FFFFFF',
                      fontSize: '10px',
                      fontWeight: '900',
                      letterSpacing: '0.6px',
                      padding: '3px 9px',
                      borderRadius: '999px'
                    }}
                  >
                    {plan.badge}
                  </span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginTop: '5px' }}>
                  <span
                    style={{
                      background: '#FFFFFF',
                      border: `1px solid ${plan.borderColor || '#E2E8F0'}`,
                      borderRadius: '999px',
                      padding: '2px 10px',
                      fontSize: '12px',
                      fontWeight: '800',
                      color: '#334155'
                    }}
                  >
                    {plan.stars}
                  </span>
                  <span
                    style={{
                      background: '#FFFFFF',
                      border: `1px solid ${plan.borderColor || '#E2E8F0'}`,
                      borderRadius: '999px',
                      padding: '2px 10px',
                      fontSize: '12px',
                      fontWeight: '800',
                      color: '#334155'
                    }}
                  >
                    📋 {plan.contracts} / mes
                  </span>
                  <span
                    style={{
                      background: plan.color,
                      color: '#FFFFFF',
                      borderRadius: '999px',
                      padding: '2px 11px',
                      fontSize: '12px',
                      fontWeight: '900'
                    }}
                  >
                    {plan.price} / mes
                  </span>
                </div>
              </div>
            </div>

            {onSelect && (
              <button
                type="button"
                onClick={() => onSelect(plan)}
                style={{
                  background: plan.bg,
                  color: '#FFFFFF',
                  border: 'none',
                  borderRadius: '14px',
                  padding: '10px 18px',
                  fontSize: '13px',
                  fontWeight: '900',
                  cursor: 'pointer',
                  boxShadow: `0 6px 16px ${plan.color}40`,
                  whiteSpace: 'nowrap'
                }}
              >
                Elegir {plan.name} →
              </button>
            )}
          </div>

          {/* Lista completa de beneficios */}
          <div style={{ fontSize: '11.5px', fontWeight: '900', color: plan.color, textTransform: 'uppercase', letterSpacing: '0.7px', marginBottom: '10px' }}>
            ✓ Todo lo que incluye este plan:
          </div>
          <div className="lp-plan-hover-benefits">
            {plan.benefits.map((b, idx) => (
              <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '9px' }}>
                <span
                  style={{
                    width: '20px',
                    height: '20px',
                    borderRadius: '50%',
                    background: plan.color,
                    color: '#FFFFFF',
                    fontSize: '11px',
                    fontWeight: '900',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    marginTop: '1px'
                  }}
                >
                  ✓
                </span>
                <span style={{ fontSize: '13px', color: '#1E293B', fontWeight: '600', lineHeight: '1.42' }}>
                  {b}
                </span>
              </div>
            ))}
          </div>

          {/* Pie de confianza */}
          <div
            style={{
              marginTop: '14px',
              paddingTop: '10px',
              borderTop: `1px dashed ${plan.borderColor || '#CBD5E1'}`,
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '8px',
              fontSize: '12px',
              color: '#475569',
              fontWeight: '700'
            }}
          >
            <span>🔒 Acepta Pasarela AZUL (Visa / MasterCard) y Transferencia Bancaria</span>
            <span style={{ color: plan.color, fontWeight: '900' }}>
              Haz clic en el cuadro para continuar →
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

export default function PlanSelectionModal({ 
  isOpen, 
  onClose, 
  onSelectPlan, 
  proInfo: propProInfo,
  initialPlanId 
}) {
  // Extraer parámetros dinámicos de URL, propProInfo o localStorage
  const parseUserData = () => {
    let urlParams = {};
    if (typeof window !== 'undefined') {
      try {
        const search = window.location.search || '';
        const params = new URLSearchParams(search);

        let hashParams = new URLSearchParams('');
        if (window.location.hash && window.location.hash.includes('?')) {
          hashParams = new URLSearchParams(window.location.hash.split('?')[1]);
        }

        const getParam = (k) => params.get(k) || hashParams.get(k) || '';

        urlParams = {
          uid: getParam('uid'),
          name: getParam('name') || getParam('nombre'),
          email: getParam('email') || getParam('correo'),
          phone: getParam('phone') || getParam('telefono') || getParam('tel'),
          category: getParam('category') || getParam('categoria') || getParam('especialidad') || getParam('job') || getParam('oficio'),
          cedula: getParam('cedula'),
          plan: getParam('plan') || getParam('planId'),
          step: getParam('step')
        };
      } catch (err) {
        console.warn('Error leyendo URL params:', err);
      }
    }

    let localUser = {};
    if (typeof window !== 'undefined') {
      try {
        localUser = JSON.parse(localStorage.getItem('listo_user') || '{}');
      } catch (err) {}
    }

    return {
      uid: propProInfo?.uid || urlParams.uid || localUser.uid || '',
      name: propProInfo?.name || propProInfo?.displayName || urlParams.name || localUser.name || localUser.displayName || '',
      email: propProInfo?.email || urlParams.email || localUser.email || '',
      phone: propProInfo?.phone || urlParams.phone || localUser.phone || '',
      category: propProInfo?.category || propProInfo?.job || propProInfo?.especialidad || urlParams.category || localUser.category || localUser.job || '',
      cedula: propProInfo?.cedula || urlParams.cedula || localUser.cedula || '',
      plan: urlParams.plan || initialPlanId || '',
      step: urlParams.step || ''
    };
  };

  const parsed = parseUserData();

  const [step, setStep] = useState(parsed.plan ? (parsed.step === 'checkout' ? 'checkout' : 'benefits') : 'list');
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [hoveredPlan, setHoveredPlan] = useState(null);
  const [showRecommender, setShowRecommender] = useState(false);
  const [recJobs, setRecJobs] = useState('mid');
  const [recRating, setRecRating] = useState('r40');
  const [activeTab, setActiveTab] = useState('card'); // 'card' | 'transfer'
  const [submitting, setSubmitting] = useState(false);

  // Datos del Profesional pre-llenados automáticamente
  const [proUid, setProUid] = useState(parsed.uid);
  const [proCedula, setProCedula] = useState(parsed.cedula);
  const [proName, setProName] = useState(parsed.name);
  const [proEmail, setProEmail] = useState(parsed.email);
  const [proPhone, setProPhone] = useState(parsed.phone);
  const [proCategory, setProCategory] = useState(parsed.category);

  // Datos Tarjeta
  const [cardHolder, setCardHolder] = useState((parsed.name || '').toUpperCase());
  const [cardNumber, setCardNumber] = useState('');
  const [cardExp, setCardExp] = useState('');
  const [cardCvv, setCardCvv] = useState('');

  // Datos Transferencia
  const [originBank, setOriginBank] = useState('');
  const [depositorName, setDepositorName] = useState(parsed.name);
  const [voucherFile, setVoucherFile] = useState(null);
  const [voucherPreview, setVoucherPreview] = useState(null);
  const [copiedIdx, setCopiedIdx] = useState(null);

  // Links oficiales de pago AZUL (Comercio: Listo Patron - 39666400001)
  const AZUL_PLAN_LINKS = {
    standard: 'https://pagos.azul.com.do/19b49e0e',
    basico: 'https://pagos.azul.com.do/19b49e0e',
    gold: 'https://pagos.azul.com.do/c3c95573',
    platinum: 'https://pagos.azul.com.do/58c2d25f',
    vip: 'https://pagos.azul.com.do/9e926de9'
  };

  const plans = PLANS_CATALOG;

  // Al abrir o cambiar initialPlanId o parámetros de URL
  useEffect(() => {
    if (!isOpen) return;

    const data = parseUserData();
    if (data.name) {
      setProName(data.name);
      setDepositorName(data.name);
      setCardHolder(data.name.toUpperCase());
    }
    if (data.email) setProEmail(data.email);
    if (data.phone) setProPhone(data.phone);
    if (data.category) setProCategory(data.category);
    if (data.uid) setProUid(data.uid);
    if (data.cedula) setProCedula(data.cedula);

    // Si viene UID, consultar Firestore para obtener los datos más recientes en caso de que falte algo
    if (data.uid) {
      getDoc(doc(db, 'users', data.uid)).then(docSnap => {
        if (docSnap.exists()) {
          const u = docSnap.data();
          const vf = u.verificacion || {};
          const fullN = u.name || vf.nombre || data.name;
          const fullCat = u.category || vf.especialidad || u.especialidad || data.category;
          const fullMail = u.email || vf.correo || data.email;
          const fullPh = u.phone || vf.telefono || data.phone;
          const fullCed = u.cedula || vf.cedula || data.cedula;

          if (fullN) {
            setProName(fullN);
            setDepositorName(fullN);
            setCardHolder(fullN.toUpperCase());
          }
          if (fullCat) setProCategory(fullCat);
          if (fullMail) setProEmail(fullMail);
          if (fullPh) setProPhone(fullPh);
          if (fullCed) setProCedula(fullCed);
        }
      }).catch(err => console.log('Firestore fetch error in modal:', err));
    }

    const targetPlanId = initialPlanId || data.plan;
    if (targetPlanId) {
      const match = plans.find(p => p.id === targetPlanId || p.num.toString() === targetPlanId.toString() || p.name.toLowerCase().includes(targetPlanId.toLowerCase()));
      if (match) {
        setSelectedPlan(match);
        if (data.step === 'checkout') {
          setStep('checkout');
        } else {
          setStep('benefits');
        }
        return;
      }
    }

    setSelectedPlan(null);
    setHoveredPlan(null);
    setShowRecommender(false);
    setStep('list');
  }, [isOpen, initialPlanId, propProInfo]);

  const copyCuenta = (num, idx) => {
    navigator.clipboard.writeText(num);
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 1800);
  };

  const getRecommendedPlanInfo = () => {
    const ratingRank = { r0: 0, r40: 1, r45: 2, r48: 3 }[recRating] ?? 0;
    const volumeRank = { low: 0, mid: 1, high: 2, unlimited: 3 }[recJobs] ?? 1;
    const effectiveIdx = Math.min(volumeRank, ratingRank);
    const plan = plans[effectiveIdx] || plans[0];
    const incomePotentialByPlan = {
      standard: 'más de RD$25,000 al mes',
      gold: 'más de RD$100,000 al mes',
      platinum: 'más de RD$190,000 al mes',
      vip: 'ingresos ilimitados al mes (sin límite)'
    };
    const incomeLabel = incomePotentialByPlan[plan.id] || 'más de RD$25,000 al mes';
    const cappedByRating = volumeRank > ratingRank;
    return { plan, incomeLabel, cappedByRating };
  };

  const handleSelectPlanCard = (p) => {
    setHoveredPlan(null);
    setSelectedPlan(p);
    setStep('benefits');
  };

  const handleGoToAzul = () => {
    setActiveTab('card');
    setStep('checkout');
  };

  const handleOpenAzulLink = (planObj = selectedPlan) => {
    if (!planObj) return;
    const url = planObj.azulLink || AZUL_PLAN_LINKS[planObj.id] || AZUL_PLAN_LINKS.standard;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleGoToTransfer = () => {
    setActiveTab('transfer');
    setStep('checkout');
  };

  const handleConfirmAzulPayment = async () => {
    if (!proName.trim()) {
      alert('⚠️ Por favor ingresa tu nombre en Listo Patrón.');
      return;
    }
    setSubmitting(true);
    try {
      let receiptBase64 = null;
      if (voucherFile) {
        try {
          receiptBase64 = await compressImage(voucherFile);
        } catch (errImg) {
          console.warn('Error comprimiendo comprobante AZUL:', errImg);
        }
      }

      const azulUrl = selectedPlan.azulLink || AZUL_PLAN_LINKS[selectedPlan.id] || '';

      await addDoc(collection(db, 'payments'), {
        proId: proUid || '',
        cedula: proCedula || '',
        proName: proName.trim(),
        email: proEmail.trim(),
        phone: proPhone.trim(),
        proCategory: proCategory.trim(),
        planId: selectedPlan.id,
        planName: selectedPlan.name,
        planPriceVal: selectedPlan.priceNum,
        planContracts: selectedPlan.numContracts,
        paymentMethod: 'azul_card',
        azulPaymentLink: azulUrl,
        receiptUrl: receiptBase64 || null,
        cardHolder: cardHolder.trim() || proName.trim(),
        status: 'approved',
        gateway: 'AZUL Banco Popular',
        createdAt: serverTimestamp()
      });

      await addDoc(collection(db, 'notificaciones'), {
        userId: proUid || 'admin',
        type: 'plan_activated',
        title: '🎉 ¡PLAN ACTIVADO CON ÉXITO!',
        text: `Se ha procesado tu pago de ${selectedPlan.price} con pasarela AZUL. Tu ${selectedPlan.name} está activo.`,
        read: false,
        date: new Date().toISOString(),
        createdAt: serverTimestamp()
      });

      onSelectPlan?.(selectedPlan);
      setStep('success');
    } catch (e) {
      console.error(e);
      alert('Ocurrió un error al registrar el pago con AZUL.');
    }
    setSubmitting(false);
  };

  const handleConfirmTransfer = async () => {
    if (!proName.trim()) {
      alert('⚠️ Por favor ingresa el nombre de tu cuenta.');
      return;
    }
    setSubmitting(true);
    try {
      let receiptBase64 = null;
      if (voucherFile) {
        try {
          receiptBase64 = await compressImage(voucherFile);
        } catch (errImg) {
          console.warn('Error comprimiendo comprobante:', errImg);
        }
      }

      await addDoc(collection(db, 'payments'), {
        proId: proUid || '',
        cedula: proCedula || '',
        proName: proName.trim(),
        email: proEmail.trim(),
        phone: proPhone.trim(),
        proCategory: proCategory.trim(),
        planId: selectedPlan.id,
        planName: selectedPlan.name,
        planPriceVal: selectedPlan.priceNum,
        transferAmount: selectedPlan.priceNum,
        planContracts: selectedPlan.numContracts,
        paymentMethod: 'bank_transfer',
        bank: originBank || 'Banreservas',
        depositorName: depositorName || proName,
        receiptUrl: receiptBase64 || null,
        status: 'pending',
        createdAt: serverTimestamp()
      });

      await addDoc(collection(db, 'notificaciones'), {
        userId: 'admin',
        type: 'system',
        title: '🏦 NUEVA TRANSFERENCIA NOTIFICADA',
        text: `El profesional ${proName} (${proCategory}) notificó transferencia para ${selectedPlan.name} (${selectedPlan.price}).`,
        read: false,
        date: new Date().toISOString(),
        createdAt: serverTimestamp()
      });

      onSelectPlan?.(selectedPlan);
      setStep('success');
    } catch (e) {
      console.error(e);
      alert('Ocurrió un error al notificar la transferencia.');
    }
    setSubmitting(false);
  };

  const getWhatsAppReceiptLink = () => {
    const text = `¡Hola Listo Patrón! He realizado una transferencia para activar mi plan:%0A%0A*Plan:* ${selectedPlan.name} (${selectedPlan.price})%0A*Profesional:* ${proName}%0A*Oficio:* ${proCategory}%0A*Teléfono:* ${proPhone}%0A*Banco de Origen:* ${originBank || 'Banreservas'}%0A*Depositante:* ${depositorName || proName}%0A%0AAdjunto mi comprobante para activación rápida.`;
    return `https://wa.me/18099090455?text=${text}`;
  };

  // Renderizar la tarjeta 3D exacta que coincide con las capturas
  const render3DCard = (p, isButton = true) => {
    const isHovered = isButton && hoveredPlan?.id === p.id;
    return (
      <div
        key={p.num}
        role={isButton ? 'button' : undefined}
        tabIndex={isButton ? 0 : undefined}
        aria-expanded={isButton ? isHovered : undefined}
        onClick={isButton ? () => handleSelectPlanCard(p) : undefined}
        onMouseEnter={isButton ? () => setHoveredPlan(p) : undefined}
        onFocus={isButton ? () => setHoveredPlan(p) : undefined}
        onKeyDown={isButton ? (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleSelectPlanCard(p);
          }
        } : undefined}
        className={`plan-3d-wrap ${p.class3d}`}
        style={{
          cursor: isButton ? 'pointer' : 'default',
          width: '100%',
          maxWidth: isButton ? '240px' : '250px',
          margin: isButton ? '0' : '0 auto',
          boxShadow: isHovered
            ? `0 0 0 3px ${p.color}, 0 14px 30px ${p.color}55`
            : p.isVip
              ? '0 0 0 2px #F26000, 0 10px 25px rgba(242,96,0,0.45)'
              : undefined,
          borderRadius: '20px',
          outline: 'none'
        }}
      >
        <div className="plan-3d-blur" style={{
          position: "absolute", bottom: "-7px", left: "7px", right: "-2px", height: "100%",
          borderRadius: "18px", opacity: "0.28", filter: "blur(5px)", zIndex: "0"
        }}></div>
        <div className="plan-3d-inner" style={{ padding: '20px 12px 16px', minHeight: '172px' }}>
          <div className="plan-3d-shine-top"></div>
          <div className="plan-3d-badge">{p.badge}</div>
          <div className="plan-3d-num">{p.num}</div>
          
          <div style={{ marginTop: "12px", position: "relative" }}>
            <span className="plan-3d-emoji">{p.emoji}</span>
            {p.isVip && (
              <>
                <span style={{ position: "absolute", top: "-8px", right: "-13px", fontSize: "13px", animation: "twinkle 0.8s ease-in-out infinite alternate" }}>✨</span>
                <span style={{ position: "absolute", bottom: "-5px", left: "-11px", fontSize: "11px", animation: "twinkle 1.2s ease-in-out infinite alternate" }}>⭐</span>
              </>
            )}
          </div>

          <p style={{
            fontSize: "14px", fontWeight: "900", color: "white", margin: "7px 0 0",
            textShadow: "0 1px 4px rgba(0,0,0,0.4)", textAlign: "center", lineHeight: "1.2",
            fontFamily: "'Outfit', 'Fredoka One', sans-serif, system-ui"
          }}>
            {p.name}
          </p>

          <p style={{ fontSize: "10.5px", color: "rgba(255,255,255,0.88)", margin: "2px 0 0", fontWeight: "700" }}>
            {p.stars} | {p.contracts}
          </p>

          <div className="plan-3d-price-box" style={{ margin: '8px 0 0', padding: '4px 12px' }}>
            <p style={{ fontSize: "14px", fontWeight: "900", color: "white", margin: "0", textShadow: "0 1px 4px rgba(0,0,0,0.5)" }}>
              {p.price}
            </p>
          </div>

          {isButton && (
            <p style={{
              fontSize: "9px",
              color: isHovered ? "#FFFFFF" : "rgba(255,255,255,0.85)",
              margin: "7px 0 0",
              fontWeight: "900",
              letterSpacing: "0.5px"
            }}>
              {isHovered ? 'VIENDO INFO ↓ · ELEGIR →' : 'ELEGIR PLAN →'}
            </p>
          )}
        </div>
      </div>
    );
  };

  if (!isOpen) return null;

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 999999,
      background: 'rgba(0, 0, 0, 0.78)', backdropFilter: 'blur(8px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px',
      overflowY: 'auto'
    }} onClick={onClose}>
      
      <div style={{
        background: '#FFFFFF', borderRadius: '32px',
        maxWidth: step === 'list' ? '980px' : '490px',
        width: '100%',
        padding: step === 'list' ? '32px 28px' : '26px 22px',
        position: 'relative',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.4)',
        maxHeight: '94vh', overflowY: 'auto',
        border: '1px solid rgba(0,0,0,0.08)',
        fontFamily: "'Outfit', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
      }} onClick={e => e.stopPropagation()}>

        {/* Botón Cerrar */}
        <button onClick={onClose} style={{
          position: 'absolute', top: '16px', right: '16px',
          background: '#F1F5F9', border: 'none', borderRadius: '50%',
          width: '36px', height: '36px', fontSize: '16px', fontWeight: 'bold',
          color: '#64748B', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
          zIndex: 10, transition: 'background 0.2s'
        }}>
          ✕
        </button>

        {/* ============================================================== */}
        {/* PASO 1: SELECCIÓN DE PLAN (4 BOTONES 3D HORIZONTALES)          */}
        {/* ============================================================== */}
        {step === 'list' && (
          <div>
            <div style={{ textAlign: 'center', marginBottom: '22px' }}>
              <h2 style={{ fontSize: '26px', fontWeight: '900', color: '#1E293B', margin: '0 0 6px', letterSpacing: '-0.3px' }}>
                Adquirir Plan Profesional
              </h2>
              <p style={{ fontSize: '14px', color: '#64748B', margin: 0, fontWeight: '500' }}>
                Pasa el cursor sobre un plan para ver todos sus beneficios y haz clic para elegirlo.
              </p>
            </div>

            <div onMouseLeave={() => setHoveredPlan(null)}>
              <div className="lp-plans-modal-grid">
                {plans.map(p => render3DCard(p, true))}
              </div>

              <PlanHoverPreviewPanel
                plan={hoveredPlan}
                onSelect={(p) => handleSelectPlanCard(p)}
              />
            </div>

            {/* RECOMENDADOR INTERACTIVO: ¿CUÁL PLAN ME CONVIENE? */}
            <div style={{ marginTop: '14px' }}>
              {!showRecommender ? (
                <div style={{ textAlign: 'center' }}>
                  <button
                    type="button"
                    onClick={() => setShowRecommender(true)}
                    style={{
                      background: 'linear-gradient(135deg, #FFF7ED 0%, #FFEDD5 100%)',
                      color: '#C2410C',
                      border: '1.5px solid #FDBA74',
                      borderRadius: '999px',
                      padding: '9px 18px',
                      fontSize: '13px',
                      fontWeight: '800',
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '8px',
                      boxShadow: '0 4px 12px rgba(242, 96, 0, 0.12)',
                      transition: 'transform 0.15s ease'
                    }}
                  >
                    <span>🎯</span>
                    <span>¿No sabes cuál plan elegir? Calcúlalo en 2 clics →</span>
                  </button>
                </div>
              ) : (() => {
                const rec = getRecommendedPlanInfo();
                const jobOptions = [
                  { id: 'low', label: '1 – 3 trabajos' },
                  { id: 'mid', label: '4 – 8 trabajos' },
                  { id: 'high', label: '9 – 12 trabajos' },
                  { id: 'unlimited', label: '12+ (Sin límite)' }
                ];
                const ratingOptions = [
                  { id: 'r0', label: 'Nuevo / 0 - 3.9 ⭐' },
                  { id: 'r40', label: '4.0 - 4.4 ⭐' },
                  { id: 'r45', label: '4.5 - 4.7 ⭐' },
                  { id: 'r48', label: '4.8 - 5.0 ⭐' }
                ];
                return (
                  <div
                    style={{
                      background: '#F8FAFC',
                      border: '1.5px solid #E2E8F0',
                      borderRadius: '20px',
                      padding: '16px 18px',
                      animation: 'lpPlanHoverReveal 0.22s ease-out both'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px', gap: '8px', flexWrap: 'wrap' }}>
                      <div style={{ fontSize: '14px', fontWeight: '900', color: '#0F172A', display: 'flex', alignItems: 'center', gap: '7px' }}>
                        <span>🎯</span>
                        <span>Asistente: ¿Cuál plan me conviene?</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setShowRecommender(false)}
                        style={{
                          background: 'transparent',
                          border: 'none',
                          color: '#64748B',
                          fontSize: '12px',
                          fontWeight: '800',
                          cursor: 'pointer'
                        }}
                      >
                        Ocultar ✕
                      </button>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '12px', marginBottom: '14px' }}>
                      <div>
                        <div style={{ fontSize: '11.5px', fontWeight: '800', color: '#475569', marginBottom: '6px' }}>
                          1. ¿Cuántos trabajos buscas al mes?
                        </div>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                          {jobOptions.map((opt) => (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() => setRecJobs(opt.id)}
                              style={{
                                padding: '6px 11px',
                                borderRadius: '999px',
                                fontSize: '12px',
                                fontWeight: '800',
                                cursor: 'pointer',
                                border: recJobs === opt.id ? '1.5px solid #F26000' : '1px solid #CBD5E1',
                                background: recJobs === opt.id ? '#FFF7ED' : '#FFFFFF',
                                color: recJobs === opt.id ? '#C2410C' : '#334155'
                              }}
                            >
                              {opt.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <div style={{ fontSize: '11.5px', fontWeight: '800', color: '#475569', marginBottom: '6px' }}>
                          2. ¿Cuál es tu calificación actual?
                        </div>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                          {ratingOptions.map((opt) => (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() => setRecRating(opt.id)}
                              style={{
                                padding: '6px 11px',
                                borderRadius: '999px',
                                fontSize: '12px',
                                fontWeight: '800',
                                cursor: 'pointer',
                                border: recRating === opt.id ? '1.5px solid #F26000' : '1px solid #CBD5E1',
                                background: recRating === opt.id ? '#FFF7ED' : '#FFFFFF',
                                color: recRating === opt.id ? '#C2410C' : '#334155'
                              }}
                            >
                              {opt.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div
                      style={{
                        background: rec.plan.lightBg,
                        border: `1.5px solid ${rec.plan.borderColor}`,
                        borderRadius: '16px',
                        padding: '12px 16px',
                        display: 'flex',
                        flexWrap: 'wrap',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '12px'
                      }}
                    >
                      <div style={{ flex: '1 1 280px' }}>
                        <div style={{ fontSize: '12px', fontWeight: '900', color: rec.plan.color, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                          ✨ Tu plan ideal hoy: {rec.plan.emoji} {rec.plan.name} ({rec.plan.price}/mes)
                        </div>
                        <div style={{ fontSize: '12.5px', color: '#1E293B', fontWeight: '600', marginTop: '3px', lineHeight: 1.4 }}>
                          {rec.plan.id === 'vip' ? (
                            <>
                              Con contratos ilimitados puedes generar <strong>{rec.incomeLabel}</strong> — con <strong>1 solo trabajo</strong> cubres tu plan completo.
                            </>
                          ) : (
                            <>
                              Con {rec.plan.contracts} puedes generar <strong>{rec.incomeLabel}</strong> — con <strong>1 solo trabajo</strong> cubres tu plan completo.
                            </>
                          )}
                          {rec.cappedByRating && (
                            <span style={{ display: 'block', color: '#64748B', fontSize: '11.5px', marginTop: '2px' }}>
                              💡 Al subir tu calificación con buenas reseñas, desbloqueas automáticamente los niveles superiores.
                            </span>
                          )}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleSelectPlanCard(rec.plan)}
                        style={{
                          background: rec.plan.bg,
                          color: '#FFFFFF',
                          border: 'none',
                          borderRadius: '12px',
                          padding: '10px 16px',
                          fontSize: '13px',
                          fontWeight: '900',
                          cursor: 'pointer',
                          whiteSpace: 'nowrap',
                          boxShadow: `0 6px 14px ${rec.plan.color}40`
                        }}
                      >
                        Elegir {rec.plan.name} →
                      </button>
                    </div>
                  </div>
                );
              })()}
            </div>
          </div>
        )}

        {/* ============================================================== */}
        {/* PASO 2: BENEFICIOS INCLUIDOS DEL PLAN SELECCIONADO            */}
        {/* ============================================================== */}
        {step === 'benefits' && selectedPlan && (
          <div style={{ paddingBottom: '6px' }}>
            {/* Tarjeta Visual 3D del Plan Seleccionado en el Encabezado */}
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '12px' }}>
              {render3DCard(selectedPlan, false)}
            </div>

            <div style={{ textAlign: 'center', marginBottom: '10px' }}>
              <h3 style={{ fontSize: '20px', fontWeight: '900', color: '#0F172A', margin: '0' }}>
                Beneficios Incluidos
              </h3>
            </div>

            {/* Contenedor de Beneficios con Checkmarks */}
            <div style={{
              background: '#F8FAFC',
              border: '1.5px solid #E2E8F0',
              borderRadius: '18px',
              padding: '14px 16px',
              marginBottom: '14px'
            }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {selectedPlan.benefits.map((b, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                    <span style={{ color: '#059669', fontSize: '17px', fontWeight: '900', lineHeight: '1.2' }}>✓</span>
                    <span style={{ fontSize: '13px', color: '#334155', fontWeight: '600', lineHeight: '1.45' }}>{b}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Botones de Acción */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <button onClick={handleGoToAzul} style={{
                width: '100%', background: '#059669', color: '#FFFFFF', border: 'none',
                borderRadius: '16px', padding: '14px', fontSize: '15px', fontWeight: '900',
                cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                boxShadow: '0 4px 14px rgba(5, 150, 105, 0.35)', transition: 'transform 0.15s'
              }}>
                <span>💳</span> Adquirir con Pasarela AZUL
              </button>

              <button onClick={handleGoToTransfer} style={{
                width: '100%', background: '#F26000', color: '#FFFFFF', border: 'none',
                borderRadius: '16px', padding: '14px', fontSize: '15px', fontWeight: '900',
                cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                boxShadow: '0 4px 14px rgba(242, 96, 0, 0.35)', transition: 'transform 0.15s'
              }}>
                <span>🏦</span> Pagos por Transferencia
              </button>
            </div>

            {/* Enlace para volver a la lista de 4 planes */}
            <div style={{ textAlign: 'center', marginTop: '16px' }}>
              <button onClick={() => setStep('list')} style={{
                background: 'transparent', border: 'none', color: '#64748B',
                fontSize: '13px', fontWeight: '700', cursor: 'pointer', textDecoration: 'none',
                display: 'inline-flex', alignItems: 'center', gap: '4px'
              }}>
                <span>👀</span> Mirar otras opciones
              </button>
            </div>
          </div>
        )}

        {/* ============================================================== */}
        {/* PASO 3: CHECKOUT (TARJETA AZUL / TRANSFERENCIA)                 */}
        {/* ============================================================== */}
        {step === 'checkout' && selectedPlan && (
          <div>
            {/* Header del Checkout */}
            <div style={{ textAlign: 'center', marginBottom: '18px' }}>
              <div style={{
                width: '46px', height: '46px', borderRadius: '50%', background: '#F26000',
                margin: '0 auto 8px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: '0 4px 12px rgba(242,96,0,0.3)'
              }}>
                <span style={{ color: '#FFFFFF', fontWeight: '900', fontStyle: 'italic', fontSize: '14px' }}>Listo</span>
              </div>
              <h2 style={{ fontSize: '20px', fontWeight: '900', color: '#1E293B', margin: '0 0 2px' }}>
                Pagar {selectedPlan.name}
              </h2>
              <p style={{ fontSize: '14px', color: '#F26000', fontWeight: '800', margin: 0 }}>
                {selectedPlan.price} / mes
              </p>
            </div>

            {/* Pestañas de Pago */}
            <div style={{
              display: 'flex', borderBottom: '2px solid #E2E8F0', marginBottom: '18px'
            }}>
              <button onClick={() => setActiveTab('card')} style={{
                flex: 1, padding: '10px 6px', background: 'transparent', border: 'none',
                borderBottom: activeTab === 'card' ? '3px solid #F26000' : '3px solid transparent',
                color: activeTab === 'card' ? '#F26000' : '#64748B', fontWeight: '800',
                fontSize: '13px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px'
              }}>
                <span>💳</span> Tarjeta de Crédito
              </button>

              <button onClick={() => setActiveTab('transfer')} style={{
                flex: 1, padding: '10px 6px', background: 'transparent', border: 'none',
                borderBottom: activeTab === 'transfer' ? '3px solid #F26000' : '3px solid transparent',
                color: activeTab === 'transfer' ? '#F26000' : '#64748B', fontWeight: '800',
                fontSize: '13px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px'
              }}>
                <span>🏦</span> Transferencia Bancaria
              </button>
            </div>

            {/* Formulario Profesional (2x2 Grid) */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '14px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '11px', fontWeight: '800', color: '#475569', marginBottom: '4px' }}>
                  Nombre en Listo
                </label>
                <input
                  type="text"
                  value={proName}
                  onChange={e => setProName(e.target.value)}
                  placeholder="Tu nombre"
                  style={{ width: '100%', padding: '9px 12px', borderRadius: '12px', border: '1.5px solid #CBD5E1', fontSize: '13px' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '11px', fontWeight: '800', color: '#475569', marginBottom: '4px' }}>
                  Profesión / Oficio
                </label>
                <input
                  type="text"
                  value={proCategory}
                  onChange={e => setProCategory(e.target.value)}
                  placeholder="Ej: Tapicero, Plomero..."
                  style={{ width: '100%', padding: '9px 12px', borderRadius: '12px', border: '1.5px solid #CBD5E1', fontSize: '13px' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '11px', fontWeight: '800', color: '#475569', marginBottom: '4px' }}>
                  Correo de tu Cuenta
                </label>
                <input
                  type="email"
                  value={proEmail}
                  onChange={e => setProEmail(e.target.value)}
                  placeholder="correo@ejemplo.com"
                  style={{ width: '100%', padding: '9px 12px', borderRadius: '12px', border: '1.5px solid #CBD5E1', fontSize: '13px' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '11px', fontWeight: '800', color: '#475569', marginBottom: '4px' }}>
                  Teléfono / WhatsApp
                </label>
                <input
                  type="tel"
                  value={proPhone}
                  onChange={e => setProPhone(e.target.value)}
                  placeholder="809-000-0000"
                  style={{ width: '100%', padding: '9px 12px', borderRadius: '12px', border: '1.5px solid #CBD5E1', fontSize: '13px' }}
                />
              </div>
            </div>

            {/* TAB: TARJETA DE CRÉDITO (PASARELA AZUL) */}
            {activeTab === 'card' && (
              <div>
                {/* TARJETA OFICIAL PASARELA AZUL */}
                <div style={{
                  background: selectedPlan.cardGradient,
                  borderRadius: '20px', padding: '18px 20px', color: '#FFFFFF',
                  boxShadow: '0 12px 25px rgba(0,0,0,0.25)', position: 'relative',
                  marginBottom: '14px', overflow: 'hidden'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
                    <div style={{
                      background: 'rgba(255,255,255,0.18)', padding: '5px 12px', borderRadius: '999px',
                      fontSize: '11px', fontWeight: '900', letterSpacing: '0.5px'
                    }}>
                      🔒 PASARELA OFICIAL AZUL
                    </div>
                    <div style={{ fontWeight: '900', fontStyle: 'italic', fontSize: '18px', letterSpacing: '-0.5px' }}>
                      Listo Patrón
                    </div>
                  </div>

                  <div style={{ marginBottom: '12px' }}>
                    <div style={{ fontSize: '11px', opacity: 0.85, fontWeight: '700' }}>
                      Comercio Afiliado: LISTO PATRON (39666400001)
                    </div>
                    <div style={{ fontSize: '20px', fontWeight: '900', marginTop: '2px' }}>
                      {selectedPlan.name} — {selectedPlan.price}.00
                    </div>
                  </div>

                  <div style={{
                    background: 'rgba(0,0,0,0.22)', borderRadius: '12px', padding: '8px 12px',
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '12px'
                  }}>
                    <span style={{ fontFamily: 'monospace', fontWeight: '700', opacity: 0.95 }}>
                      {selectedPlan.azulLink || AZUL_PLAN_LINKS[selectedPlan.id]}
                    </span>
                    <span style={{ fontWeight: '800', fontSize: '11px', color: '#A7F3D0' }}>
                      SSL 256-Bit
                    </span>
                  </div>
                </div>

                {/* PASO 1: Botón para abrir el Link Oficial de Pago AZUL */}
                <button
                  type="button"
                  onClick={() => handleOpenAzulLink(selectedPlan)}
                  style={{
                    width: '100%', background: 'linear-gradient(135deg, #0052D4 0%, #4364F7 50%, #6FB1FC 100%)',
                    color: '#FFFFFF', border: 'none', borderRadius: '16px', padding: '15px 16px',
                    fontSize: '15px', fontWeight: '900', cursor: 'pointer',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                    boxShadow: '0 6px 18px rgba(0, 82, 212, 0.35)', marginBottom: '14px'
                  }}
                >
                  <span>💳</span> Pagar {selectedPlan.price} en Pasarela Oficial AZUL ↗
                </button>

                {/* Subir comprobante de AZUL (Opcional) */}
                <div style={{
                  border: voucherPreview ? '2px solid #10B981' : '2px dashed #CBD5E1',
                  borderRadius: '16px', padding: '12px',
                  textAlign: 'center', marginBottom: '12px',
                  background: voucherPreview ? '#F0FDF4' : '#F8FAFC',
                  transition: 'all 0.2s'
                }}>
                  {voucherPreview && voucherPreview !== 'pdf' ? (
                    <div style={{ marginBottom: '6px' }}>
                      <img
                        src={voucherPreview}
                        alt="Comprobante AZUL"
                        style={{ maxHeight: '120px', maxWidth: '100%', borderRadius: '10px', border: '1px solid #86EFAC', objectFit: 'contain' }}
                      />
                      <div style={{ fontSize: '11px', color: '#15803D', fontWeight: '800', marginTop: '4px' }}>
                        ✓ Comprobante AZUL cargado ({voucherFile?.name})
                      </div>
                    </div>
                  ) : voucherPreview === 'pdf' ? (
                    <div style={{ marginBottom: '6px', color: '#2563EB', fontWeight: '800', fontSize: '12px' }}>
                      📑 Archivo PDF cargado ({voucherFile?.name})
                    </div>
                  ) : (
                    <>
                      <div style={{ fontSize: '20px', marginBottom: '2px' }}>📎</div>
                      <div style={{ fontSize: '11.5px', fontWeight: '700', color: '#475569' }}>
                        (Opcional) Sube captura de tu comprobante de pago AZUL
                      </div>
                    </>
                  )}
                  <input
                    type="file"
                    accept="image/*,.pdf"
                    onChange={e => {
                      const f = e.target.files[0];
                      if (f) {
                        setVoucherFile(f);
                        if (f.type.startsWith('image/')) {
                          const reader = new FileReader();
                          reader.onload = ev => setVoucherPreview(ev.target.result);
                          reader.readAsDataURL(f);
                        } else {
                          setVoucherPreview('pdf');
                        }
                      }
                    }}
                    style={{ marginTop: '6px', fontSize: '11px' }}
                  />
                </div>

                {/* PASO 2: Confirmar pago y activar plan */}
                <button
                  onClick={handleConfirmAzulPayment}
                  disabled={submitting}
                  style={{
                    width: '100%', background: '#059669', color: '#FFFFFF', border: 'none',
                    borderRadius: '16px', padding: '14px', fontSize: '14.5px', fontWeight: '900',
                    cursor: submitting ? 'wait' : 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                    boxShadow: '0 4px 14px rgba(5, 150, 105, 0.35)'
                  }}
                >
                  {submitting ? 'Procesando pago con AZUL...' : '✓ Ya realicé el pago en AZUL — Activar Plan'}
                </button>

                <div style={{ textAlign: 'center', marginTop: '10px', fontSize: '11px', color: '#64748B' }}>
                  🔒 Pago 100% Seguro cifrado SSL 256-Bit · Pasarela Oficial AZUL (Visa y MasterCard)
                </div>
              </div>
            )}

            {/* TAB: TRANSFERENCIA BANCARIA */}
            {activeTab === 'transfer' && (
              <div>
                <div style={{ marginBottom: '12px' }}>
                  <label style={{ display: 'block', fontSize: '11px', fontWeight: '800', color: '#475569', marginBottom: '4px' }}>
                    Banco de Origen
                  </label>
                  <select
                    value={originBank}
                    onChange={e => setOriginBank(e.target.value)}
                    style={{ width: '100%', padding: '9px 12px', borderRadius: '12px', border: '1.5px solid #CBD5E1', fontSize: '13px', background: '#FFFFFF' }}
                  >
                    <option value="">Selecciona tu banco...</option>
                    <option value="Banco Popular">Banco Popular Dominicano</option>
                    <option value="Banreservas">Banreservas</option>
                    <option value="BHD">Banco BHD</option>
                    <option value="Scotiabank">Scotiabank</option>
                    <option value="Asociacion Popular">Asociación Popular (APAP)</option>
                    <option value="Otro">Otro Banco / Cooperativa</option>
                  </select>
                </div>

                {/* Caja de Cuentas Oficiales */}
                <div style={{
                  background: '#FFF7ED', border: '1.5px solid #FED7AA', borderRadius: '18px',
                  padding: '14px 16px', marginBottom: '14px'
                }}>
                  <div style={{ fontSize: '12px', fontWeight: '900', color: '#C2410C', marginBottom: '8px' }}>
                    Cuentas de Listo Patrón:
                  </div>

                  {/* Banco Popular */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px', fontSize: '12px' }}>
                    <div>
                      <strong style={{ color: '#047857' }}>Banco Popular:</strong> Ahorros 746424456 (Julio de Jesús)
                    </div>
                    <button onClick={() => copyCuenta('746424456', 1)} style={{
                      background: copiedIdx === 1 ? '#10B981' : '#F1F5F9',
                      color: copiedIdx === 1 ? '#FFF' : '#334155',
                      border: '1px solid #CBD5E1', borderRadius: '8px', padding: '3px 8px',
                      fontSize: '11px', fontWeight: '800', cursor: 'pointer'
                    }}>
                      {copiedIdx === 1 ? '✓ Copiado' : 'Copiar'}
                    </button>
                  </div>

                  {/* Banreservas */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '12px' }}>
                    <div>
                      <strong style={{ color: '#1E3A8A' }}>Banreservas:</strong> Ahorros 960728472 (Julio de Jesús)
                    </div>
                    <button onClick={() => copyCuenta('960728472', 2)} style={{
                      background: copiedIdx === 2 ? '#10B981' : '#F1F5F9',
                      color: copiedIdx === 2 ? '#FFF' : '#334155',
                      border: '1px solid #CBD5E1', borderRadius: '8px', padding: '3px 8px',
                      fontSize: '11px', fontWeight: '800', cursor: 'pointer'
                    }}>
                      {copiedIdx === 2 ? '✓ Copiado' : 'Copiar'}
                    </button>
                  </div>
                </div>

                <div style={{ marginBottom: '12px' }}>
                  <label style={{ display: 'block', fontSize: '11px', fontWeight: '800', color: '#475569', marginBottom: '4px' }}>
                    Nombre del Depositante
                  </label>
                  <input
                    type="text"
                    value={depositorName}
                    onChange={e => setDepositorName(e.target.value)}
                    placeholder="Nombre completo de quien transfirió"
                    style={{ width: '100%', padding: '9px 12px', borderRadius: '12px', border: '1.5px solid #CBD5E1', fontSize: '13px' }}
                  />
                </div>

                {/* Subir comprobante y WhatsApp */}
                <div style={{
                  border: voucherPreview ? '2px solid #10B981' : '2px dashed #CBD5E1',
                  borderRadius: '16px', padding: '14px',
                  textAlign: 'center', marginBottom: '14px',
                  background: voucherPreview ? '#F0FDF4' : '#F8FAFC',
                  transition: 'all 0.2s'
                }}>
                  {voucherPreview && voucherPreview !== 'pdf' ? (
                    <div style={{ marginBottom: '8px' }}>
                      <img 
                        src={voucherPreview} 
                        alt="Comprobante" 
                        style={{ maxHeight: '140px', maxWidth: '100%', borderRadius: '10px', border: '1px solid #86EFAC', objectFit: 'contain' }} 
                      />
                      <div style={{ fontSize: '11px', color: '#15803D', fontWeight: '800', marginTop: '4px' }}>
                        ✓ Foto de comprobante lista ({voucherFile?.name})
                      </div>
                    </div>
                  ) : voucherPreview === 'pdf' ? (
                    <div style={{ marginBottom: '8px', color: '#2563EB', fontWeight: '800', fontSize: '12px' }}>
                      📑 Archivo PDF cargado ({voucherFile?.name})
                    </div>
                  ) : (
                    <>
                      <div style={{ fontSize: '24px', marginBottom: '4px' }}>📎</div>
                      <div style={{ fontSize: '12px', fontWeight: '700', color: '#475569' }}>
                        Arrastra tu comprobante o haz clic para subir
                      </div>
                    </>
                  )}
                  <input
                    type="file"
                    accept="image/*,.pdf"
                    onChange={e => {
                      const f = e.target.files[0];
                      if (f) {
                        setVoucherFile(f);
                        if (f.type.startsWith('image/')) {
                          const reader = new FileReader();
                          reader.onload = ev => setVoucherPreview(ev.target.result);
                          reader.readAsDataURL(f);
                        } else {
                          setVoucherPreview('pdf');
                        }
                      }
                    }}
                    style={{ marginTop: '6px', fontSize: '11px' }}
                  />
                </div>

                {/* Botón WhatsApp directo */}
                <a
                  href={getWhatsAppReceiptLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                    width: '100%', background: '#25D366', color: '#FFFFFF', padding: '12px',
                    borderRadius: '14px', fontWeight: '900', fontSize: '13.5px', textDecoration: 'none',
                    marginBottom: '10px', boxShadow: '0 4px 12px rgba(37, 211, 102, 0.3)'
                  }}
                >
                  <span>💬</span> Enviar Comprobante por WhatsApp
                </a>

                {/* Botón Notificar Transferencia */}
                <button
                  onClick={handleConfirmTransfer}
                  disabled={submitting}
                  style={{
                    width: '100%', background: '#F26000', color: '#FFFFFF', border: 'none',
                    borderRadius: '16px', padding: '14px', fontSize: '15px', fontWeight: '900',
                    cursor: submitting ? 'wait' : 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                    boxShadow: '0 4px 14px rgba(242, 96, 0, 0.35)'
                  }}
                >
                  {submitting ? 'Notificando transferencia...' : '✓ Notificar Transferencia'}
                </button>
              </div>
            )}

            {/* Enlace para volver a beneficios */}
            <div style={{ textAlign: 'center', marginTop: '16px' }}>
              <button onClick={() => setStep('benefits')} style={{
                background: 'transparent', border: 'none', color: '#64748B',
                fontSize: '13px', fontWeight: '700', cursor: 'pointer', textDecoration: 'none'
              }}>
                ← Volver a beneficios del plan
              </button>
            </div>
          </div>
        )}

        {/* ============================================================== */}
        {/* PASO 4: ÉXITO                                                 */}
        {/* ============================================================== */}
        {step === 'success' && selectedPlan && (
          <div style={{ textAlign: 'center', padding: '20px 10px' }}>
            <div style={{
              width: '64px', height: '64px', borderRadius: '50%', background: '#10B981',
              color: '#FFFFFF', fontSize: '32px', display: 'flex', alignItems: 'center',
              justifyContent: 'center', margin: '0 auto 16px', boxShadow: '0 10px 25px rgba(16,185,129,0.4)'
            }}>
              ✓
            </div>
            <h2 style={{ fontSize: '24px', fontWeight: '900', color: '#1E293B', margin: '0 0 8px' }}>
              ¡Solicitud Procesada!
            </h2>
            <p style={{ fontSize: '14px', color: '#64748B', lineHeight: '1.5', maxWidth: '380px', margin: '0 auto 20px' }}>
              Tu solicitud para activar el <strong>{selectedPlan.name}</strong> ({selectedPlan.price}) ha sido registrada en el sistema de Listo Patrón.
            </p>

            <button onClick={onClose} style={{
              background: '#F26000', color: '#FFFFFF', border: 'none', borderRadius: '14px',
              padding: '12px 28px', fontSize: '14px', fontWeight: '900', cursor: 'pointer',
              boxShadow: '0 4px 14px rgba(242,96,0,0.3)'
            }}>
              Finalizar y Continuar
            </button>
          </div>
        )}

      </div>
    </div>
  );
}

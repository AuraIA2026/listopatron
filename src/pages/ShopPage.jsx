import React, { useState, useEffect } from 'react';
import ShopCarouselRow from '../components/ShopCarouselRow';
import { PackagingQuoteWizard, ShopFaqSection } from '../components/ShopExtras';
import ShopCatalogPdfModal from '../components/ShopCatalogPdfModal';
import BagCustomizerStudio from '../components/BagCustomizerStudio';
import SocialProofToast from '../components/SocialProofToast';
import { trackEvent } from '../utils/analytics';
import { StarburstSticker, FlashTagSticker, PriceDropSticker, MiniCardSticker, OfferCountdownClock, FloatingOfferStickerDock } from '../components/OfferStickers';

const R = '/tienda/ropa/';
const E = '/tienda/empaques/';
const WA_NUMBER = '18099090455';

const getQuoteWhatsAppUrl = (product) => {
  const msg = `¡Hola Listo Patrón! Vi la oferta (${product.offerTag || 'Oferta Especial'}) de "${product.name}" en la tienda web y me gustaría cotizarlo para mi negocio.`;
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;
};

const getShareText = (product) => {
  const productUrl = `https://listopatron.com.do/?page=shop&item=${product.id}`;
  const offerNote = product.quoteOnly
    ? `🔥 ${product.offerTag || 'OFERTA'} (${product.offerLabel || 'Oferta Especial'})`
    : `RD$ ${product.price.toLocaleString()}`;
  return {
    url: productUrl,
    text: `Mira este producto en la Tienda de Listo Patrón 👇\n*${product.name}*\n${offerNote}\n${productUrl}`,
    plainText: `Mira este producto en la Tienda de Listo Patrón: ${product.name} (${offerNote}) ${productUrl}`,
  };
};

const getShareWhatsAppUrl = (product) => {
  const { text } = getShareText(product);
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
};

const getShareFacebookUrl = (product) => {
  const { url, plainText } = getShareText(product);
  return `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}&quote=${encodeURIComponent(plainText)}`;
};

const getShareHellouUrl = (product) => {
  const { url, plainText } = getShareText(product);
  return `https://hellou-three.vercel.app/?text=${encodeURIComponent(plainText)}&url=${encodeURIComponent(url)}&title=${encodeURIComponent(product.name)}`;
};

const products = [
  // === NUEVOS PRODUCTOS PERSONALIZADOS (SOLO OFERTAS Y COTIZAR POR WHATSAPP — SIN PRECIOS) ===
  {
    id: 201,
    name: 'Bolsa Kraft Vertical Personalizada para Delivery',
    price: null,
    quoteOnly: true,
    offerTag: '30% OFF',
    offerSub: 'LIMITADA',
    offerLabel: 'Oferta Limitada · Con tu logo',
    stickerStyle: 'starburst',
    stickerTheme: 'gold',
    rating: 4.9,
    reviews: 148,
    description: 'Bolsa de papel kraft resistente con doblez superior y estampado vertical de alto impacto para restaurantes, panaderías y comida rápida.',
    image: E + 'bolsa_kraft_vertical.jpg',
    badge: 'Oferta',
    category: 'empaques',
  },
  {
    id: 202,
    name: 'Bolsa Kraft con Sello Adhesivo de Seguridad',
    price: null,
    quoteOnly: true,
    offerTag: '30% OFF',
    offerSub: 'LIMITADA',
    offerLabel: 'Incluye sello personalizado',
    stickerStyle: 'flash',
    stickerTheme: 'fire',
    rating: 4.9,
    reviews: 112,
    description: 'Empaque kraft profesional con etiqueta de cierre inviolable con tu marca. Ideal para delivery seguro y presentación premium.',
    image: E + 'bolsa_kraft_sello.jpg',
    badge: 'Oferta',
    category: 'empaques',
  },
  {
    id: 203,
    name: 'Bolsa de Papel Gourmet con Diseño Ilustrado',
    price: null,
    quoteOnly: true,
    offerTag: '30% OFF',
    offerSub: 'HOY',
    offerLabel: 'Diseño personalizado incluido',
    stickerStyle: 'starburst',
    stickerTheme: 'red',
    rating: 5.0,
    reviews: 94,
    description: 'Bolsa personalizada full diseño con tu logo, ilustraciones y sello superior. Convierte cada pedido en publicidad para tu restaurante.',
    image: E + 'bolsa_gourmet_ilustrada.jpg',
    badge: 'Oferta',
    category: 'empaques',
  },
  {
    id: 204,
    name: 'Bolsa Stand-Up Personalizada para Café y Granos',
    price: null,
    quoteOnly: true,
    offerTag: '25% OFF',
    offerSub: 'OFERTA',
    offerLabel: 'Impresión full color',
    stickerStyle: 'flash',
    stickerTheme: 'gold',
    rating: 4.8,
    reviews: 76,
    description: 'Empaque tipo bolsa con fuelle lateral y acabado mate/kraft ideal para cafeterías, marcas de café, snacks y productos artesanales.',
    image: E + 'bolsa_cafe_standup.jpg',
    badge: 'Oferta',
    category: 'empaques',
  },
  {
    id: 205,
    name: 'Bolsa Kraft Doble Fuelle para Pica Pollo y Delivery',
    price: null,
    quoteOnly: true,
    offerTag: '30% OFF',
    offerSub: 'LIMITADA',
    offerLabel: 'Más pedida por restaurantes',
    stickerStyle: 'starburst',
    stickerTheme: 'gold',
    rating: 4.9,
    reviews: 203,
    description: 'Base ancha y papel de alto gramaje diseñado para comidas calientes, combos familiares y entregas rápidas sin romperse.',
    image: E + 'bolsa_kraft_pollo.jpg',
    badge: 'Oferta',
    category: 'empaques',
  },
  {
    id: 206,
    name: 'Bolsa Kraft con Laterales Estampados a tu Medida',
    price: null,
    quoteOnly: true,
    offerTag: '30% OFF',
    offerSub: 'LIMITADA',
    offerLabel: 'Estampado 360° con tu marca',
    stickerStyle: 'flash',
    stickerTheme: 'emerald',
    rating: 4.9,
    reviews: 89,
    description: 'Impresión en frente, laterales y base con tus redes y WhatsApp. Máxima recordación de marca en cada entrega a domicilio.',
    image: E + 'bolsa_kraft_estampada.jpg',
    badge: 'Oferta',
    category: 'empaques',
  },
  {
    id: 207,
    name: 'Bolsa Kraft Reforzada para Pollo y Comida Caliente',
    price: null,
    quoteOnly: true,
    offerTag: '30% OFF',
    offerSub: 'OFERTA',
    offerLabel: 'Envío a toda República Dominicana',
    stickerStyle: 'starburst',
    stickerTheme: 'orange',
    rating: 4.8,
    reviews: 134,
    description: 'Papel kraft grueso antigrasa con impresión nítida de tu logotipo. Perfecta para pica pollo, frituras, burgers y delivery diario.',
    image: E + 'bolsa_kraft_reforzada.jpg',
    badge: 'Oferta',
    category: 'empaques',
  },
  {
    id: 208,
    name: 'Envase Térmico Clamshell con Faja Personalizada',
    price: null,
    quoteOnly: true,
    offerTag: 'OFERTA',
    offerSub: 'FULL COLOR',
    offerLabel: 'Faja impresa a tu medida',
    stickerStyle: 'starburst',
    stickerTheme: 'red',
    rating: 4.9,
    reviews: 118,
    description: 'Envase térmico resistente acompañado de faja de cartulina impresa a todo color con el logo, colores y estilo de tu marca.',
    image: E + 'envase_faja_personalizada.jpg',
    badge: 'Oferta',
    category: 'cajas',
  },
  {
    id: 209,
    name: 'Caja de Hamburguesa Personalizada Full Color',
    price: null,
    quoteOnly: true,
    offerTag: '25% OFF',
    offerSub: 'LIMITADA',
    offerLabel: 'Cartulina grado alimenticio',
    stickerStyle: 'starburst',
    stickerTheme: 'gold',
    rating: 4.9,
    reviews: 165,
    description: 'Caja rígida con cierre seguro e impresión exterior de alta definición para hamburguesas, chimis, sandwiches y combos.',
    image: E + 'caja_hamburguesa_full.jpg',
    badge: 'Oferta',
    category: 'cajas',
  },
  {
    id: 210,
    name: 'Cajas Troqueladas Personalizadas para Papas y Snacks',
    price: null,
    quoteOnly: true,
    offerTag: 'OFERTA',
    offerSub: 'FÁBRICA',
    offerLabel: 'Precio directo de fábrica',
    stickerStyle: 'flash',
    stickerTheme: 'fire',
    rating: 4.8,
    reviews: 82,
    description: 'Cajas verticales llamativas y resistentes para chicken fries, nuggets, alitas, papitas y combos infantiles con tu arte.',
    image: E + 'cajas_snacks_troqueladas.jpg',
    badge: 'Oferta',
    category: 'cajas',
  },
  {
    id: 211,
    name: 'Combo Bolsa Blanca + Caja de Burger con Sello',
    price: null,
    quoteOnly: true,
    offerTag: '30% OFF',
    offerSub: 'COMBO',
    offerLabel: 'Oferta Especial en Combo',
    stickerStyle: 'starburst',
    stickerTheme: 'red',
    rating: 5.0,
    reviews: 141,
    description: 'Set combinado de bolsa blanca con sello adhesivo de seguridad y caja de hamburguesa a juego. Imagen limpia y profesional.',
    image: E + 'combo_bolsa_caja_burger.jpg',
    badge: 'Oferta',
    category: 'cajas',
  },
  {
    id: 212,
    name: 'Caja de Papas Fritas con Porta-Salsa Integrado',
    price: null,
    quoteOnly: true,
    offerTag: 'NUEVO',
    offerSub: 'OFERTA',
    offerLabel: 'Oferta de Lanzamiento',
    stickerStyle: 'flash',
    stickerTheme: 'electric',
    rating: 4.9,
    reviews: 67,
    description: 'Innovador empaque troquelado para papas fritas con soporte desplegable integrado para vasito de salsa o dip. ¡Impresiona a tus clientes!',
    image: E + 'caja_papas_portasalsa.jpg',
    badge: 'Oferta',
    category: 'cajas',
  },
  {
    id: 213,
    name: 'Camisa Uniforme de Restaurante Personalizada',
    price: null,
    quoteOnly: true,
    offerTag: 'OFERTA',
    offerSub: 'BORDADO',
    offerLabel: 'Con el logo de tu negocio',
    stickerStyle: 'flash',
    stickerTheme: 'fire',
    rating: 4.9,
    reviews: 109,
    description: 'Camisa estilo retro/ejecutivo para personal de cocina, caja y salón, con ribetes en contraste y bordado personalizado de tu marca.',
    image: E + 'camisa_restaurante.jpg',
    badge: 'Oferta',
    category: 'uniformes_local',
  },
  {
    id: 214,
    name: 'Mochila Térmica de Delivery Personalizada',
    price: null,
    quoteOnly: true,
    offerTag: '20% OFF',
    offerSub: 'CON LOGO',
    offerLabel: 'Térmica + bandas reflectivas',
    stickerStyle: 'starburst',
    stickerTheme: 'purple',
    rating: 5.0,
    reviews: 174,
    description: 'Mochila térmica impermeable de gran capacidad con interior aislante, cintas reflectivas nocturnas y el logotipo de tu negocio al frente.',
    image: E + 'mochila_delivery_termica.jpg',
    badge: 'Oferta',
    category: 'uniformes_local',
  },
  {
    id: 215,
    name: 'Kit Completo de Marca (Uniformes, Cajas, Bolsas y Vasos)',
    price: null,
    quoteOnly: true,
    offerTag: '30% OFF',
    offerSub: 'PACK VIP',
    offerLabel: 'Todo tu branding en un pack',
    stickerStyle: 'starburst',
    stickerTheme: 'gold',
    rating: 5.0,
    reviews: 158,
    description: 'Paquete integral para restaurantes y negocios: t-shirts, delantales, gorras, cajas, vasos, bolsas con asa, stickers y letrero con tu marca.',
    image: E + 'kit_marca_completo.jpg',
    badge: 'Oferta',
    category: 'uniformes_local',
  },
  // === ROPA DE TRABAJO Y SEGURIDAD ===
  { id: 101, name: 'Pantalón de Trabajo Alta Visibilidad (Amarillo)', price: 4260, rating: 4.3, reviews: 52, description: 'Pantalón reflectante, impermeable y elástico tipo cargo Ripstop, con bolsillos porta herramientas. Ideal para exteriores y construcción.', image: R + 'pantalon_amarillo.jpg', badge: 'Más vendido', category: 'pantalones' },
  { id: 102, name: 'Pantalón Cargo Reflectante (Negro / Naranja)', price: 3950, rating: 4.5, reviews: 214, description: 'Bolsillos colgantes para herramientas, rodillas reforzadas y bandas reflectivas para trabajar seguro de día y de noche.', image: R + 'pantalon_negro_naranja.jpg', badge: 'Popular', category: 'pantalones' },
  { id: 103, name: 'Pantalón de Trabajo Multibolsillos (Gris)', price: 2890, rating: 4.4, reviews: 167, description: 'Tela resistente con costuras dobles, rodilleras y múltiples bolsillos. Perfecto para carpintería, mecánica y albañilería.', image: R + 'pantalon_gris.jpg', badge: null, category: 'pantalones' },
  { id: 104, name: 'Chaqueta Softshell Alta Visibilidad (Naranja)', price: 4750, rating: 4.6, reviews: 98, description: 'Chaqueta impermeable y cortaviento con bandas reflectivas, cuello alto y bolsillo con cremallera. Protección y visibilidad total.', image: R + 'chaqueta_frente.jpg', badge: 'Nuevo', category: 'proteccion' },
  { id: 105, name: 'Chaqueta Reflectante de Trabajo (Vista Trasera)', price: 4750, rating: 4.6, reviews: 98, description: 'Doble banda reflectiva en espalda y mangas para máxima visibilidad en carreteras, almacenes y obras.', image: R + 'chaqueta_espalda.jpg', badge: null, category: 'proteccion' },
  { id: 106, name: 'Chaqueta Hi-Vis para Turnos Nocturnos', price: 4750, rating: 4.7, reviews: 61, description: 'Las bandas reflectivas brillan con cualquier luz: ideal para trabajos nocturnos y repartidores.', image: R + 'chaqueta_detalle.jpg', badge: 'Premium', category: 'proteccion' },
  { id: 107, name: 'Overol Naranja con Bandas Reflectivas', price: 3600, rating: 4.5, reviews: 132, description: 'Overol de algodón resistente con cintas reflectivas en pecho, brazos y piernas. Bolsillos en pecho y laterales.', image: R + 'overol_reflectivo.jpg', badge: 'Certificado', category: 'proteccion' },
  { id: 108, name: 'Overol Industrial Reflectivo (Uso en Campo)', price: 3600, rating: 4.4, reviews: 77, description: 'Pensado para petróleo, minería y construcción. Cómodo para jornadas largas bajo el sol.', image: R + 'overol_uso.jpg', badge: null, category: 'proteccion' },
  { id: 109, name: 'Overol Clásico de Trabajo (Naranja)', price: 2950, rating: 4.3, reviews: 205, description: 'Overol de manga larga en tela gruesa, cierre frontal y bolsillos funcionales. Un clásico para todo oficio.', image: R + 'overol_naranja.jpg', badge: 'Esencial', category: 'proteccion' },
  { id: 110, name: 'Chaleco de Seguridad Reflectante Multibolsillos', price: 890, rating: 4.7, reviews: 412, description: 'Chaleco de alta visibilidad con 9 bolsillos, porta carnet transparente y cierre frontal. Tela transpirable.', image: R + 'chaleco.jpg', badge: 'Oferta', category: 'seguridad' },
  { id: 111, name: 'Cinturón Porta Herramientas con Tirantes', price: 3250, rating: 4.6, reviews: 189, description: 'Tirantes acolchados, cinturón ajustable y bolsas múltiples para taladro, martillo, destornilladores y más.', image: R + 'cinturon.jpg', badge: 'Profesional', category: 'seguridad' },
  { id: 112, name: 'Kit Cinturón y Tirantes para Técnicos', price: 3250, rating: 4.6, reviews: 189, description: 'Reparte el peso de tus herramientas en los hombros y trabaja con las manos libres todo el día.', image: R + 'cinturon_uso.jpg', badge: null, category: 'seguridad' },
];

const oldProducts = [
  // Categoría Original: Equipos de Seguridad
  {
    id: 1,
    name: 'VIVOSUN Pulverizador a Presión (1.35 Galones)',
    price: 1750,
    rating: 4.8,
    reviews: 124,
    description: 'Botella de agua a presión para césped y jardín con correa ajustable para el hombro, ideal para fumigación, limpieza y riego del hogar.',
    image: './assets/product_sprayer.png',
    badge: 'Más vendido',
    category: 'seguridad'
  },
  {
    id: 2,
    name: 'Casco de Construcción Ajustable (Hard Hat)',
    price: 1450,
    rating: 4.9,
    reviews: 86,
    description: 'Casco de seguridad industrial ventilado con arnés de suspensión ajustable de 6 puntos y correa de barbilla. Certificación de seguridad.',
    image: './assets/product_helmet.png',
    badge: 'Popular',
    category: 'seguridad'
  },
  {
    id: 3,
    name: 'Chaleco de Seguridad Reflectante Hi-Vis',
    price: 590,
    rating: 4.7,
    reviews: 198,
    description: 'Chaleco reflectante de alta visibilidad clase 2 con múltiples bolsillos y cremallera frontal. Tela transpirable y duradera.',
    image: './assets/product_vest.png',
    badge: 'Esencial',
    category: 'seguridad'
  },
  // Categoría: Pantalones de Trabajo
  {
    id: 4,
    name: 'Pantalones Tácticos Elásticos Cargo (Negro)',
    price: 1780,
    rating: 4.2,
    reviews: 249,
    description: 'Pantalón cargo táctico para hombre, tejido elástico y cómodo. Gran cantidad de bolsillos reforzados para herramientas.',
    image: './assets/prod_pants_1.png',
    badge: 'Más vendido',
    category: 'pantalones'
  },
  {
    id: 5,
    name: 'Pantalones Tácticos de Senderismo (Gris Oscuro)',
    price: 1785,
    rating: 3.8,
    reviews: 72,
    description: 'Pantalones tácticos ligeros de secado rápido, ideales para senderismo y trabajos al aire libre bajo el sol.',
    image: './assets/prod_pants_2.png',
    badge: null,
    category: 'pantalones'
  },
  {
    id: 6,
    name: 'Pantalones Tácticos de Trabajo Resistentes (Gris)',
    price: 1785,
    rating: 4.0,
    reviews: 24,
    description: 'Pantalón de trabajo reforzado con costuras dobles. Gran durabilidad para construcción, carpintería o mecánica.',
    image: './assets/prod_pants_3.png',
    badge: null,
    category: 'pantalones'
  },
  {
    id: 7,
    name: 'Pantalones Tácticos whok (Gris Claro)',
    price: 1600,
    rating: 4.2,
    reviews: 338,
    description: 'Pantalones de trabajo tácticos de carga para hombre, resistentes y funcionales para el uso diario.',
    image: './assets/prod_pants_4.png',
    badge: 'Popular',
    category: 'pantalones'
  },
  {
    id: 8,
    name: 'Pantalones Juicy Trendz de Construcción (Gris/Negro)',
    price: 2500,
    rating: 4.2,
    reviews: 56,
    description: 'Pantalón de trabajo de alta resistencia con bolsillos flotantes porta-herramientas. Refuerzo en rodillas.',
    image: './assets/prod_pants_5.png',
    badge: 'Premium',
    category: 'pantalones'
  },
  {
    id: 9,
    name: 'Vaqueros de Ajuste Clásico Rustler (Azul)',
    price: 1340,
    rating: 4.5,
    reviews: 43900,
    description: 'Jeans de trabajo clásicos y relajados para hombre de alta durabilidad en mezclilla de alta calidad.',
    image: './assets/prod_pants_6.png',
    badge: 'Esencial',
    category: 'pantalones'
  },
  {
    id: 10,
    name: 'Pantalones de Trabajo Impermeables Ligeros (Verde Oliva)',
    price: 1160,
    rating: 5.0,
    reviews: 2,
    description: 'Pantalones ligeros impermeables y resistentes al viento, ideales para trabajos de fontanería y exteriores.',
    image: './assets/prod_pants_7.png',
    badge: 'Recomendado',
    category: 'pantalones'
  },
  {
    id: 11,
    name: 'DEWALT Protradesman Pantalones de Trabajo',
    price: 4900,
    rating: 4.6,
    reviews: 508,
    description: 'Pantalón de trabajo profesional DEWALT de alta gama, fabricado en algodón y poliéster elástico con bolsillos holster.',
    image: './assets/prod_pants_8.png',
    badge: 'Profesional',
    category: 'pantalones'
  },
  {
    id: 12,
    name: 'Generic Pantalones Tácticos Cargo (Marrón)',
    price: 1520,
    rating: 4.1,
    reviews: 658,
    description: 'Pantalones tácticos de carga elásticos con diseño clásico multibolsillos, repelentes al agua y al desgaste.',
    image: './assets/prod_pants_9.png',
    badge: null,
    category: 'pantalones'
  },
  // Categoría: Trajes y Protección
  {
    id: 13,
    name: 'Andes Overol de Protección Química (Blanco)',
    price: 1520,
    rating: 4.3,
    reviews: 158,
    description: 'Overol de protección química para el manejo de materiales peligrosos, pintura industrial o desinfección.',
    image: './assets/prod_safe_10.png',
    badge: 'Certificado',
    category: 'proteccion'
  },
  {
    id: 14,
    name: 'Overol Amarillo Hazmat de Material Peligroso',
    price: 1965,
    rating: 4.4,
    reviews: 32,
    description: 'Traje protector completo amarillo para materiales peligrosos y químicos agresivos. Capucha ajustable.',
    image: './assets/prod_safe_11.png',
    badge: 'Seguridad',
    category: 'proteccion'
  },
  {
    id: 15,
    name: 'Máscara Respiradora Profesional',
    price: 2500,
    rating: 4.4,
    reviews: 709,
    description: 'Máscara respiradora de media cara con filtros intercambiables de alta eficiencia, perfecta para pintura y soldadura.',
    image: './assets/prod_safe_12.png',
    badge: 'Más vendido',
    category: 'proteccion'
  },
  {
    id: 16,
    name: 'Traje de Pintura Reutilizable y Antiestático (Negro/Rojo)',
    price: 4100,
    rating: 4.0,
    reviews: 27,
    description: 'Overol reutilizable protector antiestático premium con ventilación trasera, ideal para cabinas de pintura y talleres.',
    image: './assets/prod_safe_13.png',
    badge: 'Premium',
    category: 'proteccion'
  },
  {
    id: 17,
    name: 'Overol Desechable Transpirable (Azul)',
    price: 1600,
    rating: 3.5,
    reviews: 29,
    description: 'Mono protector desechable transpirable de alta visibilidad para limpieza general y trabajos de mantenimiento.',
    image: './assets/prod_safe_14.png',
    badge: null,
    category: 'proteccion'
  },
  {
    id: 18,
    name: 'CAREGY Overoles Hazmat Desechables (2-Pack, Blanco)',
    price: 890,
    rating: 4.3,
    reviews: 344,
    description: 'Paquete de 2 overoles protectores desechables con capucha y puños elásticos para trabajos de pintura y barrera biológica.',
    image: './assets/prod_safe_15.png',
    badge: 'Oferta',
    category: 'proteccion'
  }
];

export default function ShopPage({ onNavigate, navigate }) {
  const handleBackToWeb = (e) => {
    if (e) {
      if (typeof e.preventDefault === 'function') e.preventDefault();
      if (typeof e.stopPropagation === 'function') e.stopPropagation();
    }

    // 1. Limpiar historial y query params en la URL del navegador
    if (typeof window !== 'undefined') {
      try {
        if (window.history && window.history.pushState) {
          const cleanPath = window.location.pathname.includes('index.html') 
            ? window.location.pathname 
            : '/';
          window.history.pushState({}, '', cleanPath);
        }
      } catch (err) {
        console.warn('Error clearing history in ShopPage:', err);
      }
    }

    // 2. Ejecutar función de navegación hacia la web / portada
    let handled = false;
    const navFn = onNavigate || navigate;
    if (typeof navFn === 'function') {
      try {
        navFn('landing');
        handled = true;
      } catch (err) {
        console.warn(err);
      }
      try {
        navFn('home');
        handled = true;
      } catch (err) {
        console.warn(err);
      }
    }

    // 3. Redirección infalible a la raíz de la web
    if (typeof window !== 'undefined') {
      if (!handled || window.location.search.includes('page=shop') || window.location.hash.includes('shop')) {
        window.location.href = '/';
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('listo_cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const isBagProduct = (product) => {
    if (!product) return false;
    const text = `${product.name || ''} ${product.description || ''}`.toLowerCase();
    return product.category === 'empaques' || text.includes('bolsa') || text.includes('funda');
  };

  const openBagCustomizerForProduct = (product) => {
    const text = `${product?.name || ''} ${product?.description || ''}`.toLowerCase();
    const isFoldStyle = text.includes('doblez') || text.includes('sello') || text.includes('stand-up') || text.includes('plegada');
    const bagColorId = text.includes('blanca') || text.includes('blanco')
      ? 'white'
      : text.includes('negra') || text.includes('negro')
        ? 'black'
        : text.includes('roja') || text.includes('rojo')
          ? 'red'
          : 'kraft';
    trackEvent('personalizar_desde_bolsa', { product_id: product?.id, product_name: product?.name });
    setCustomizerPreset({
      bagColorId,
      bagStyle: isFoldStyle ? 'fold' : 'handles',
      sourceLabel: product?.name || 'Bolsa',
      ts: Date.now(),
    });
    setZoomProduct(null);
    setTimeout(() => {
      document.getElementById('personalizar-bolsa')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
  };

  const [zoomProduct, setZoomProduct] = useState(null);
  const [customizerPreset, setCustomizerPreset] = useState(null);
  const [shareProduct, setShareProduct] = useState(null);
  const [shareNotice, setShareNotice] = useState('');
  const [showCatalogModal, setShowCatalogModal] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [quoteList, setQuoteList] = useState(() => {
    try {
      const saved = localStorage.getItem('listo_quote_list');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [quoteBusiness, setQuoteBusiness] = useState({ name: '', city: 'Santo Domingo' });
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isSuccessOpen, setIsSuccessOpen] = useState(false);
  
  // Checkout Form State
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    city: 'Santo Domingo',
    address: '',
    paymentMethod: 'contraentrega'
  });

  // Save cart & quote list to localStorage
  useEffect(() => {
    localStorage.setItem('listo_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem('listo_quote_list', JSON.stringify(quoteList));
    } catch {
      // ignore storage errors
    }
  }, [quoteList]);

  const getQtyOptions = (category) =>
    category === 'uniformes_local'
      ? ['5 uds.', '10 uds.', '25 uds.', '50+ uds.']
      : ['500 uds.', '1,000 uds.', '3,000 uds.', '5,000 uds.'];

  const isInQuoteList = (productId) => quoteList.some((q) => q.id === productId);

  const toggleQuoteProduct = (product) => {
    setQuoteList((prev) => {
      if (prev.some((q) => q.id === product.id)) {
        return prev.filter((q) => q.id !== product.id);
      }
      const defaultQty = getQtyOptions(product.category)[1];
      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          image: product.image,
          offerTag: product.offerTag || 'OFERTA',
          category: product.category,
          qtyLabel: defaultQty,
        },
      ];
    });
  };

  const updateQuoteQty = (id, qtyLabel) => {
    setQuoteList((prev) => prev.map((q) => (q.id === id ? { ...q, qtyLabel } : q)));
  };

  const removeQuoteItem = (id) => {
    setQuoteList((prev) => prev.filter((q) => q.id !== id));
  };

  const getMultiQuoteWhatsAppUrl = () => {
    const lines = quoteList
      .map((q, idx) => `${idx + 1}. *${q.name}* (${q.offerTag}) — Cantidad aprox.: *${q.qtyLabel}*`)
      .join('\n');
    const bizLine = quoteBusiness.name.trim() ? `\n*Negocio:* ${quoteBusiness.name.trim()}` : '';
    const cityLine = quoteBusiness.city ? `\n*Ciudad:* ${quoteBusiness.city}` : '';
    const msg = `¡Hola Listo Patrón! Quiero cotizar varios productos en oferta de la tienda web:${bizLine}${cityLine}\n\n*Productos seleccionados:*\n${lines}\n\n¿Me pueden enviar los precios con descuento y tiempo de entrega?`;
    return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;
  };

  // Calculate cart metrics
  const cartItemCount = cart.reduce((total, item) => total + item.quantity, 0);
  const cartSubtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  const itbis = Math.round(cartSubtotal * 0.18);
  const deliveryFee = cartSubtotal > 0 ? 250 : 0;
  const cartTotal = cartSubtotal + itbis + deliveryFee;

  const addToCart = (product) => {
    setCart(prevCart => {
      const existing = prevCart.find(item => item.id === product.id);
      if (existing) {
        return prevCart.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
    // Open cart drawer automatically
    setIsCartOpen(true);
  };

  const buyNow = (product) => {
    setCart([{ ...product, quantity: 1 }]);
    setIsCheckoutOpen(true);
  };

  const updateQuantity = (id, amount) => {
    setCart(prevCart => {
      return prevCart.map(item => {
        if (item.id === id) {
          const newQty = item.quantity + amount;
          return newQty > 0 ? { ...item, quantity: newQty } : null;
        }
        return item;
      }).filter(Boolean);
    });
  };

  const removeFromCart = (id) => {
    setCart(prevCart => prevCart.filter(item => item.id !== id));
  };

  const handleCheckoutSubmit = (e) => {
    e.preventDefault();
    setIsCheckoutOpen(false);
    setIsSuccessOpen(true);
  };

  const getWhatsAppLink = () => {
    const orderId = Math.floor(100000 + Math.random() * 900000);
    const cartDetails = cart.map(item => `• ${item.name} (${item.quantity}x)`).join('%0A');
    const text = `¡Hola Listo Patrón! He realizado un pedido en la tienda:%0A%0A*Orden:* %23LP-${orderId}%0A*Nombre:* ${formData.name}%0A*Teléfono:* ${formData.phone}%0A*Dirección:* ${formData.address}, ${formData.city}%0A*Método de Pago:* ${formData.paymentMethod === 'contraentrega' ? 'Contra Entrega' : 'Tarjeta / Transferencia'}%0A%0A*Productos:*%0A${cartDetails}%0A%0A*Total General:* RD$ ${cartTotal.toLocaleString()}`;
    return `https://wa.me/18099090455?text=${text}`;
  };

  // Reset page position on mount & support deep links (?cat=... & ?item=...)
  useEffect(() => {
    window.scrollTo(0, 0);
    if (typeof window !== 'undefined') {
      try {
        const params = new URLSearchParams(window.location.search);
        const cat = params.get('cat');
        if (cat && ['empaques', 'cajas', 'uniformes_local', 'pantalones', 'proteccion', 'seguridad'].includes(cat)) {
          setSelectedCategory(cat);
        }
        const itemId = Number(params.get('item'));
        if (itemId) {
          const found = products.find((p) => p.id === itemId);
          if (found) setZoomProduct(found);
        }
        if (params.get('customizer') === '1' || window.location.hash === '#personalizar-bolsa') {
          setTimeout(() => {
            document.getElementById('personalizar-bolsa')?.scrollIntoView({ behavior: 'smooth' });
          }, 300);
        }
      } catch {
        // ignore URL parse issues
      }
    }
  }, []);

  useEffect(() => {
    if (!zoomProduct && !shareProduct) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (shareProduct) setShareProduct(null);
        else setZoomProduct(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [zoomProduct, shareProduct]);

  const handleSelectCategory = (cat) => {
    setSelectedCategory(cat);
    if (typeof window !== 'undefined' && window.history && window.history.replaceState) {
      try {
        const cleanPath = window.location.pathname.includes('index.html') ? window.location.pathname : '/';
        const nextUrl = cat === 'all' ? `${cleanPath}?page=shop` : `${cleanPath}?page=shop&cat=${encodeURIComponent(cat)}`;
        window.history.replaceState({}, '', nextUrl);
      } catch {
        // ignore history error
      }
    }
  };
  const openShareModal = (product) => {
    setShareNotice('');
    setShareProduct(product);
  };

  const copyToClipboard = async (text) => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch {
      // fallback ignored
    }
    return false;
  };

  const normalizeText = (str = '') =>
    str.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

  const normalizedQuery = normalizeText(searchTerm.trim());

  const filteredProducts = products.filter((product) => {
    const matchesCat = selectedCategory === 'all' || product.category === selectedCategory;
    if (!matchesCat) return false;
    if (!normalizedQuery) return true;
    return (
      normalizeText(product.name).includes(normalizedQuery) ||
      normalizeText(product.description).includes(normalizedQuery)
    );
  });

  return (
    <div className="shop-page-wrapper">
      
      {/* SHOP NAVIGATION BAR */}
      <nav id="nav" className="shop-nav">
        <div className="shop-nav-brand" onClick={handleBackToWeb} title="Ir a la portada de Listo Patrón">
          <img 
            className="shop-brand-logo" 
            src="./assets/logo_listo_patron_nuevo.png" 
            alt="Listo Patrón" 
          />
          <span className="shop-nav-badge">
            Tienda Oficial 🛒
          </span>
        </div>

        <div className="shop-header-actions">
          {/* BOTÓN REGRESAR A LA WEB ADAPTADO AL ESTILO CÁPSULA (IMAGEN 6) */}
          <button 
            type="button" 
            onClick={handleBackToWeb} 
            className="shop-back-capsule-btn"
            title="Regresar a la página principal de Listo Patrón"
          >
            <span className="shop-capsule-brand">
              Listo<span style={{ color: '#FF6B00' }}>Patrón</span>
            </span>
            <span className="shop-capsule-pill">
              ← Regresar a la Web
            </span>
          </button>
          
          {/* BOTÓN CARRITO DE COMPRAS */}
          <button className="cart-nav-btn" onClick={() => setIsCartOpen(true)} title="Ver carrito de compras">
            <span className="cart-icon-wrapper">
              🛒
              {cartItemCount > 0 && <span className="cart-badge-count">{cartItemCount}</span>}
            </span>
            <span className="cart-btn-text">Carrito (RD$ {cartSubtotal.toLocaleString()})</span>
          </button>
        </div>
      </nav>

      {/* CARRUSEL PRINCIPAL: BOLSAS Y EMPAQUES */}
      <ShopCarouselRow
        products={products}
        onPick={(item) => {
          if (item?.quoteOnly) {
            window.open(getQuoteWhatsAppUrl(item), '_blank', 'noopener,noreferrer');
          } else {
            addToCart(item);
          }
        }}
      />

      {/* SHOP HERO HEADER */}
      <header className="shop-hero" style={{ position: 'relative' }}>
        <div className="shop-hero-overlay"></div>
        <div className="shop-hero-content">
          <div className="lp-linear-sticker-row">
            <FlashTagSticker
              icon="🔥"
              title="¡OFERTAS DE TIENDA!"
              subtitle="Precios directos de fábrica"
              variant="fire"
              compact
              rotate={0}
              onClick={() => setSelectedCategory('all')}
            />
            <PriceDropSticker
              label="ENVÍO RÁPIDO"
              sub="TODO RD 🇩🇴"
              rotate={0}
              onClick={() => setSelectedCategory('all')}
            />
          </div>
          <span className="shop-tag">INSUMOS PROFESIONALES</span>
          <h1 className="shop-hero-heading">
            <span className="shop-hero-subtitle">Equípate con</span>
            <div className="shop-hero-brand-row">
              <img 
                src="./assets/logo_listo_patron_nuevo.png" 
                alt="Listo Patrón" 
                className="shop-hero-brand-logo"
              />
              <span className="shop-hero-brand-name">Listo<span className="shop-hero-brand-accent">Patrón</span></span>
            </div>
          </h1>
          <p className="shop-hero-desc">Bolsas personalizadas, cajas full color, mochilas de delivery, uniformes y equipos de seguridad con envíos rápidos a toda República Dominicana.</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '10px', marginTop: '18px' }}>
            <button
              type="button"
              onClick={() => {
                trackEvent('ir_personalizador_bolsa', { source: 'shop_hero' });
                document.getElementById('personalizar-bolsa')?.scrollIntoView({ behavior: 'smooth' });
              }}
              style={{
                padding: '11px 22px',
                borderRadius: '999px',
                border: '2px solid #FDE047',
                background: 'linear-gradient(135deg, #25D366 0%, #128C7E 100%)',
                color: '#FFFFFF',
                fontWeight: '900',
                fontSize: '13.5px',
                cursor: 'pointer',
                boxShadow: '0 8px 22px rgba(37, 211, 102, 0.42)',
              }}
            >
              🎨 Personaliza Tu Bolsa (3 Caras) ↓
            </button>
            <button
              type="button"
              onClick={() => document.getElementById('cotizador-rapido')?.scrollIntoView({ behavior: 'smooth' })}
              style={{
                padding: '11px 22px',
                borderRadius: '999px',
                border: '2px solid rgba(255,255,255,0.35)',
                background: 'linear-gradient(135deg, #FF7A1F 0%, #F26000 100%)',
                color: '#FFFFFF',
                fontWeight: '900',
                fontSize: '13.5px',
                cursor: 'pointer',
                boxShadow: '0 8px 20px rgba(242, 96, 0, 0.4)',
              }}
            >
              ⚡ Armar Cotización en 3 Pasos ↓
            </button>
            <button
              type="button"
              onClick={() => {
                trackEvent('abrir_catalogo_pdf', { source: 'shop_hero' });
                setShowCatalogModal(true);
              }}
              style={{
                padding: '11px 20px',
                borderRadius: '999px',
                border: '1.5px solid rgba(255,255,255,0.45)',
                background: 'rgba(15, 23, 42, 0.78)',
                color: '#FFFFFF',
                fontWeight: '900',
                fontSize: '13.5px',
                cursor: 'pointer',
                backdropFilter: 'blur(6px)',
                boxShadow: '0 6px 16px rgba(0, 0, 0, 0.3)',
              }}
            >
              📄 Catálogo PDF / Compartir
            </button>
            <button
              type="button"
              onClick={() => document.getElementById('faq-tienda')?.scrollIntoView({ behavior: 'smooth' })}
              style={{
                padding: '11px 20px',
                borderRadius: '999px',
                border: '1.5px solid rgba(255,255,255,0.35)',
                background: 'rgba(255,255,255,0.1)',
                color: '#FFFFFF',
                fontWeight: '800',
                fontSize: '13.5px',
                cursor: 'pointer',
                backdropFilter: 'blur(6px)',
              }}
            >
              ❓ Dudas y Envíos ↓
            </button>
          </div>
        </div>
      </header>

      {/* PRODUCT CATALOG CATALOG */}
      <main className="shop-main">
        <div className="shop-container">
          {/* BARRA DE CONFIANZA DE FÁBRICA */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
              gap: '12px',
              marginBottom: '26px',
            }}
          >
            {[
              { ic: '🏭', t: 'Directo de fábrica', s: 'Bolsas, cajas y uniformes sin intermediarios' },
              { ic: '🎨', t: 'Personalizado con tu logo', s: 'Asesoría de diseño antes de imprimir' },
              { ic: '🚚', t: 'Envíos a las 32 provincias', s: 'Delivery, Caribe Tours y Metro Pac' },
              { ic: '💬', t: 'Cotización en minutos', s: 'Atención directa por WhatsApp 24/7' },
            ].map((b) => (
              <div
                key={b.t}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  background: '#FFFFFF',
                  border: '1.5px solid #FFE2CC',
                  borderRadius: '16px',
                  padding: '13px 15px',
                  boxShadow: '0 4px 14px rgba(242, 96, 0, 0.06)',
                }}
              >
                <span
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '12px',
                    background: '#FFF3EC',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '20px',
                    flexShrink: 0,
                  }}
                  aria-hidden="true"
                >
                  {b.ic}
                </span>
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontSize: '13.5px', fontWeight: '900', color: '#0F172A', lineHeight: 1.2 }}>{b.t}</div>
                  <div style={{ fontSize: '11.5px', color: '#64748B', fontWeight: '600', marginTop: '2px', lineHeight: 1.3 }}>{b.s}</div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ position: 'relative', marginBottom: '40px' }}>
            <StarburstSticker
              topText="¡OFERTA!"
              mainText="PRECIOS"
              subText="DE FÁBRICA"
              theme="gold"
              size={94}
              rotate={10}
              style={{ position: 'absolute', top: '16px', right: '16px', zIndex: 5 }}
              onClick={() => setSelectedCategory('pantalones')}
              title="Ver pantalones de trabajo en oferta"
            />
            <img src="/tienda/ropa/banner_pantalones.png" alt="Pantalones de trabajo flexibles, cómodos y elásticos" style={{ width: '100%', maxHeight: '420px', objectFit: 'cover', borderRadius: '22px', display: 'block', boxShadow: '0 14px 34px rgba(0,0,0,.15)' }} />
          </div>
          <h2 className="shop-section-title">Productos <span>Disponibles</span></h2>
          <p className="shop-section-sub">Insumos y equipos con los mejores estándares para tus servicios diarios.</p>

          {/* BUSCADOR EN VIVO DE PRODUCTOS */}
          <div style={{ maxWidth: '560px', margin: '0 auto 22px', position: 'relative' }}>
            <span
              aria-hidden="true"
              style={{
                position: 'absolute',
                left: '16px',
                top: '50%',
                transform: 'translateY(-50%)',
                fontSize: '18px',
                pointerEvents: 'none',
              }}
            >
              🔍
            </span>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Buscar bolsas, cajas, mochilas, uniformes, pantalones…"
              aria-label="Buscar productos en la tienda"
              style={{
                width: '100%',
                padding: '13px 44px 13px 46px',
                borderRadius: '999px',
                border: '2px solid #FFE2CC',
                background: '#FFFFFF',
                fontSize: '14.5px',
                fontWeight: '600',
                color: '#1E293B',
                boxShadow: '0 6px 20px rgba(242, 96, 0, 0.08)',
                outline: 'none',
                boxSizing: 'border-box',
              }}
            />
            {searchTerm && (
              <button
                type="button"
                onClick={() => setSearchTerm('')}
                aria-label="Limpiar búsqueda"
                style={{
                  position: 'absolute',
                  right: '12px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  width: '28px',
                  height: '28px',
                  borderRadius: '50%',
                  border: 'none',
                  background: '#F1F5F9',
                  color: '#475569',
                  fontWeight: '900',
                  cursor: 'pointer',
                }}
              >
                ✕
              </button>
            )}
          </div>
          
          {/* CATEGORY FILTERS */}
          <div className="filter-pills" style={{ "marginBottom": "30px", "justifyContent": "center", "display": "flex", "flexWrap": "wrap", "gap": "8px" }}>
            <button 
              className={`filter-pill ${selectedCategory === 'all' ? 'active' : ''}`}
              onClick={() => handleSelectCategory('all')}
            >
              Todos ({products.length})
            </button>
            <button 
              className={`filter-pill ${selectedCategory === 'empaques' ? 'active' : ''}`}
              onClick={() => handleSelectCategory('empaques')}
            >
              🛍️ Bolsas y Empaques
            </button>
            <button 
              className={`filter-pill ${selectedCategory === 'cajas' ? 'active' : ''}`}
              onClick={() => handleSelectCategory('cajas')}
            >
              📦 Cajas y Envases
            </button>
            <button 
              className={`filter-pill ${selectedCategory === 'uniformes_local' ? 'active' : ''}`}
              onClick={() => handleSelectCategory('uniformes_local')}
            >
              🎒 Uniformes y Delivery
            </button>
            <button 
              className={`filter-pill ${selectedCategory === 'pantalones' ? 'active' : ''}`}
              onClick={() => handleSelectCategory('pantalones')}
            >
              👖 Pantalones de Trabajo
            </button>
            <button 
              className={`filter-pill ${selectedCategory === 'proteccion' ? 'active' : ''}`}
              onClick={() => handleSelectCategory('proteccion')}
            >
              🛡️ Trajes y Protección
            </button>
            <button 
              className={`filter-pill ${selectedCategory === 'seguridad' ? 'active' : ''}`}
              onClick={() => handleSelectCategory('seguridad')}
            >
              🧯 Equipos de Seguridad
            </button>
          </div>

          <div className="products-grid">
            {filteredProducts.map((product) => (
              <div key={product.id} className="product-card" style={{ position: 'relative' }}>
                {product.quoteOnly ? (
                  product.stickerStyle === 'starburst' ? (
                    <StarburstSticker
                      topText="OFERTA"
                      mainText={product.offerTag || 'OFERTA'}
                      subText={product.offerSub || 'HOY'}
                      theme={product.stickerTheme || 'gold'}
                      size={78}
                      rotate={-8}
                      countdownDays={product.offerTag === '30% OFF' ? 6 : null}
                      style={{ position: 'absolute', top: '10px', left: product.offerTag === '30% OFF' ? '28px' : '10px', zIndex: 5 }}
                      onClick={() => window.open(getQuoteWhatsAppUrl(product), '_blank', 'noopener,noreferrer')}
                      title={`Cotizar ${product.name} por WhatsApp`}
                    />
                  ) : (
                    <FlashTagSticker
                      icon="🔥"
                      title={product.offerTag || 'OFERTA'}
                      subtitle={product.offerTag === '30% OFF' ? <OfferCountdownClock days={6} compact /> : (product.offerSub || 'Oferta Limitada')}
                      variant={product.stickerTheme || 'fire'}
                      compact
                      rotate={-3}
                      style={{ position: 'absolute', top: '12px', left: '12px', zIndex: 5 }}
                      onClick={() => window.open(getQuoteWhatsAppUrl(product), '_blank', 'noopener,noreferrer')}
                    />
                  )
                ) : product.badge === 'Oferta' ? (
                  <StarburstSticker
                    topText="¡HOT!"
                    mainText="OFERTA"
                    subText="HOY"
                    theme="red"
                    size={76}
                    rotate={-10}
                    style={{ position: 'absolute', top: '8px', left: '8px', zIndex: 5 }}
                    onClick={() => addToCart(product)}
                    title={`Agregar ${product.name} en oferta`}
                  />
                ) : product.badge === 'Más vendido' ? (
                  <FlashTagSticker
                    icon="⭐"
                    title="MÁS VENDIDO"
                    subtitle=""
                    variant="gold"
                    compact
                    rotate={-4}
                    style={{ position: 'absolute', top: '10px', left: '10px', zIndex: 5 }}
                    onClick={() => addToCart(product)}
                  />
                ) : product.badge === 'Popular' ? (
                  <MiniCardSticker text="🔥 POPULAR" variant="fire" rotate={-6} style={{ top: '10px', left: '10px', right: 'auto' }} />
                ) : product.badge === 'Nuevo' ? (
                  <MiniCardSticker text="✨ NUEVO" variant="emerald" rotate={-5} style={{ top: '10px', left: '10px', right: 'auto' }} />
                ) : (
                  product.badge && <span className="product-card-badge">{product.badge}</span>
                )}
                <div
                  className="product-img-wrapper"
                  onClick={() => setZoomProduct(product)}
                  title="Toca para ver la foto en grande"
                  style={
                    product.quoteOnly
                      ? { position: 'relative', padding: 0, height: '270px', overflow: 'hidden', background: '#F8FAFC', cursor: 'zoom-in' }
                      : { position: 'relative', cursor: 'zoom-in' }
                  }
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    className="product-img"
                    style={product.quoteOnly ? { width: '100%', height: '100%', objectFit: 'cover' } : undefined}
                  />
                  <span
                    style={{
                      position: 'absolute',
                      bottom: '10px',
                      left: '10px',
                      background: 'rgba(15, 23, 42, 0.72)',
                      color: '#FFFFFF',
                      fontSize: '11px',
                      fontWeight: '800',
                      padding: '4px 10px',
                      borderRadius: '999px',
                      backdropFilter: 'blur(6px)',
                      pointerEvents: 'none',
                    }}
                  >
                    🔍 Ver grande
                  </span>
                  <img src="./assets/logo_esquina.png" alt="Listo" className="shop-product-corner-badge" />
                </div>
                <div className="product-content">
                  <div className="product-rating">
                    <span className="stars">{'★'.repeat(Math.floor(product.rating))}</span>
                    <span className="rating-value">{product.rating}</span>
                    <span className="reviews">({product.reviews} opiniones)</span>
                  </div>
                  <h3 className="product-title">{product.name}</h3>
                  <p className="product-desc">{product.description}</p>
                  
                  <div className="product-footer" style={{ "flexDirection": "column", "gap": "10px", "alignItems": "stretch" }}>
                    {product.quoteOnly ? (
                      <>
                        <div style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: '8px',
                          background: 'linear-gradient(135deg, #FFF7ED 0%, #FFEDD5 100%)',
                          border: '1.5px solid #FDBA74',
                          borderRadius: '12px',
                          padding: '8px 12px'
                        }}>
                          <span style={{ fontSize: '12px', fontWeight: '900', color: '#C2410C', display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                            🔥 {product.offerLabel || 'Oferta Especial'}
                          </span>
                          <span style={{
                            background: '#F26000',
                            color: '#FFFFFF',
                            fontSize: '10.5px',
                            fontWeight: '900',
                            padding: '3px 8px',
                            borderRadius: '99px',
                            whiteSpace: 'nowrap'
                          }}>
                            {product.offerTag || 'OFERTA'}
                          </span>
                        </div>
                        {isBagProduct(product) && (
                          <button
                            type="button"
                            onClick={() => openBagCustomizerForProduct(product)}
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              gap: '8px',
                              width: '100%',
                              padding: '11px 14px',
                              borderRadius: '14px',
                              background: 'linear-gradient(135deg, #111318 0%, #1E2430 100%)',
                              border: '2px solid #F26000',
                              color: '#FFFFFF',
                              fontWeight: '900',
                              fontSize: '13.5px',
                              cursor: 'pointer',
                              boxShadow: '0 6px 16px rgba(242, 96, 0, 0.28)',
                              transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                              boxSizing: 'border-box'
                            }}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.transform = 'translateY(-2px)';
                              e.currentTarget.style.boxShadow = '0 10px 22px rgba(242, 96, 0, 0.42)';
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.transform = 'none';
                              e.currentTarget.style.boxShadow = '0 6px 16px rgba(242, 96, 0, 0.28)';
                            }}
                          >
                            <span>🎨 Personalizar Bolsa</span>
                            <span>→</span>
                          </button>
                        )}
                        <a
                          href={getQuoteWhatsAppUrl(product)}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => trackEvent('cotizar_whatsapp', { product_id: product.id, product_name: product.name, offer: product.offerTag || 'OFERTA' })}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '8px',
                            width: '100%',
                            padding: '12px 14px',
                            borderRadius: '14px',
                            background: 'linear-gradient(135deg, #25D366 0%, #128C7E 100%)',
                            color: '#FFFFFF',
                            fontWeight: '900',
                            fontSize: '14px',
                            textDecoration: 'none',
                            boxShadow: '0 6px 18px rgba(37, 211, 102, 0.35)',
                            transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                            boxSizing: 'border-box'
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.transform = 'translateY(-2px)';
                            e.currentTarget.style.boxShadow = '0 10px 24px rgba(37, 211, 102, 0.48)';
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.transform = 'none';
                            e.currentTarget.style.boxShadow = '0 6px 18px rgba(37, 211, 102, 0.35)';
                          }}
                        >
                          <span>💬 Cotizar por WhatsApp</span>
                          <span>→</span>
                        </a>
                        <div style={{ display: 'flex', gap: '8px' }}>
                          <button
                            type="button"
                            onClick={() => {
                              if (isInQuoteList(product.id)) {
                                setIsQuoteOpen(true);
                              } else {
                                toggleQuoteProduct(product);
                              }
                            }}
                            style={{
                              flex: 1,
                              padding: '9px 10px',
                              borderRadius: '12px',
                              border: isInQuoteList(product.id) ? '1.5px solid #F26000' : '1.5px dashed #CBD5E1',
                              background: isInQuoteList(product.id) ? '#FFF7ED' : '#FFFFFF',
                              color: isInQuoteList(product.id) ? '#C2410C' : '#334155',
                              fontWeight: '800',
                              fontSize: '12px',
                              cursor: 'pointer',
                              transition: 'all 0.2s ease',
                            }}
                          >
                            {isInQuoteList(product.id)
                              ? `✓ En lista (${quoteList.length})`
                              : '+ Sumar a cotización'}
                          </button>
                          <button
                            type="button"
                            onClick={() => openShareModal(product)}
                            title={`Compartir ${product.name} en WhatsApp, Facebook o Hellou`}
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              gap: '5px',
                              padding: '9px 12px',
                              borderRadius: '12px',
                              border: '1.5px solid #E2E8F0',
                              background: '#F8FAFC',
                              color: '#0F172A',
                              fontWeight: '800',
                              fontSize: '12px',
                              cursor: 'pointer',
                              whiteSpace: 'nowrap',
                              transition: 'all 0.2s ease',
                            }}
                          >
                            📤 Compartir
                          </button>
                        </div>
                      </>
                    ) : (
                      <>
                        <div style={{ "display": "flex", "justifyContent": "space-between", "alignItems": "center" }}>
                          <div className="product-price">
                            <span className="currency">RD$</span>
                            <span className="amount">{product.price.toLocaleString()}</span>
                          </div>
                        </div>
                        <div style={{ "display": "flex", "gap": "8px", "marginTop": "5px" }}>
                          <button className="add-to-cart-btn" onClick={() => addToCart(product)} style={{ "flex": "1", "padding": "10px 4px", "fontSize": "12px", "whiteSpace": "nowrap" }}>
                            Agregar 🛒
                          </button>
                          <button className="buy-now-btn" onClick={() => buyNow(product)}>
                            Comprar 🚀
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
          {filteredProducts.length === 0 && (
            <div style={{ textAlign: 'center', padding: '48px 20px', background: '#FFF7ED', borderRadius: '20px', border: '1.5px solid #FED7AA', marginTop: '12px' }}>
              <div style={{ fontSize: '40px', marginBottom: '10px' }}>🔎</div>
              <h3 style={{ margin: '0 0 6px', fontSize: '18px', fontWeight: '900', color: '#1E293B' }}>No encontramos productos con "{searchTerm}"</h3>
              <p style={{ margin: '0 0 16px', fontSize: '14px', color: '#64748B' }}>Prueba con otra palabra o mira todo el catálogo disponible.</p>
              <button
                type="button"
                onClick={() => { setSearchTerm(''); setSelectedCategory('all'); }}
                style={{ padding: '10px 22px', borderRadius: '999px', border: 'none', background: '#F26000', color: '#FFFFFF', fontWeight: '800', cursor: 'pointer' }}
              >
                Ver todos los productos
              </button>
            </div>
          )}
          {/* ESTUDIO INTERACTIVO: PERSONALIZA TU BOLSA (FRENTE · LADO · ATRÁS) */}
          <BagCustomizerStudio preset={customizerPreset} />

          {/* COTIZADOR RÁPIDO EN 3 PASOS + FAQ DE EMPAQUES Y ENVÍOS */}
          <PackagingQuoteWizard />
          <ShopFaqSection />
        </div>
      </main>

      {/* MODAL VISTA RÁPIDA / ZOOM DE FOTO */}
      {zoomProduct && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={zoomProduct.name}
          onClick={() => setZoomProduct(null)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 10050,
            background: 'rgba(13, 14, 21, 0.86)',
            backdropFilter: 'blur(10px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '18px',
            overflowY: 'auto',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: '#FFFFFF',
              borderRadius: '24px',
              maxWidth: '760px',
              width: '100%',
              overflow: 'hidden',
              boxShadow: '0 28px 70px rgba(0, 0, 0, 0.55)',
              position: 'relative',
              margin: 'auto',
            }}
          >
            <button
              type="button"
              onClick={() => setZoomProduct(null)}
              aria-label="Cerrar vista rápida"
              style={{
                position: 'absolute',
                top: '14px',
                right: '14px',
                zIndex: 10,
                width: '38px',
                height: '38px',
                borderRadius: '50%',
                border: '2px solid #FFFFFF',
                background: 'rgba(15, 23, 42, 0.78)',
                color: '#FFFFFF',
                fontSize: '18px',
                fontWeight: '900',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              ✕
            </button>

            <div style={{ background: '#F8FAFC', maxHeight: '62vh', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
              <img
                src={zoomProduct.image}
                alt={zoomProduct.name}
                style={{ width: '100%', maxHeight: '62vh', objectFit: 'contain', display: 'block' }}
              />
            </div>

            <div style={{ padding: '22px 24px 24px' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                {zoomProduct.quoteOnly ? (
                  <span style={{ background: '#F26000', color: '#FFFFFF', fontSize: '12px', fontWeight: '900', padding: '4px 12px', borderRadius: '999px' }}>
                    🔥 {zoomProduct.offerTag || 'OFERTA'} · {zoomProduct.offerLabel || 'Oferta Especial'}
                  </span>
                ) : (
                  <span style={{ background: '#FFF7ED', color: '#C2410C', fontSize: '14px', fontWeight: '900', padding: '4px 12px', borderRadius: '999px', border: '1px solid #FDBA74' }}>
                    RD$ {zoomProduct.price.toLocaleString()}
                  </span>
                )}
                {zoomProduct.offerTag === '30% OFF' && <OfferCountdownClock days={6} compact />}
              </div>

              <h3 style={{ margin: '0 0 8px', fontSize: '20px', fontWeight: '900', color: '#0F172A' }}>{zoomProduct.name}</h3>
              <p style={{ margin: '0 0 18px', fontSize: '14px', color: '#475569', lineHeight: '1.55' }}>{zoomProduct.description}</p>

              {zoomProduct.quoteOnly ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {isBagProduct(zoomProduct) && (
                    <button
                      type="button"
                      onClick={() => openBagCustomizerForProduct(zoomProduct)}
                      style={{
                        width: '100%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '8px',
                        padding: '13px 18px',
                        borderRadius: '14px',
                        background: 'linear-gradient(135deg, #111318 0%, #1E2430 100%)',
                        border: '2px solid #F26000',
                        color: '#FFFFFF',
                        fontWeight: '900',
                        fontSize: '15px',
                        cursor: 'pointer',
                        boxShadow: '0 8px 20px rgba(242, 96, 0, 0.32)',
                        boxSizing: 'border-box',
                      }}
                    >
                      🎨 Personalizar esta Bolsa (3 Caras) →
                    </button>
                  )}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                    <a
                      href={getQuoteWhatsAppUrl(zoomProduct)}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackEvent('cotizar_whatsapp', { source: 'zoom_modal', product_id: zoomProduct.id, product_name: zoomProduct.name })}
                      style={{
                        flex: '1 1 220px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '8px',
                        padding: '14px 18px',
                        borderRadius: '14px',
                        background: 'linear-gradient(135deg, #25D366 0%, #128C7E 100%)',
                        color: '#FFFFFF',
                        fontWeight: '900',
                        fontSize: '15px',
                        textDecoration: 'none',
                        boxShadow: '0 8px 22px rgba(37, 211, 102, 0.38)',
                        boxSizing: 'border-box',
                      }}
                    >
                      💬 Cotizar por WhatsApp →
                    </a>
                    <button
                      type="button"
                      onClick={() => openShareModal(zoomProduct)}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '6px',
                        padding: '14px 18px',
                        borderRadius: '14px',
                        border: '1.5px solid #CBD5E1',
                        background: '#F8FAFC',
                        color: '#0F172A',
                        fontWeight: '900',
                        fontSize: '14px',
                        cursor: 'pointer',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      📤 Compartir
                    </button>
                  </div>
                </div>
              ) : (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                  <button
                    type="button"
                    className="add-to-cart-btn"
                    onClick={() => { addToCart(zoomProduct); setZoomProduct(null); }}
                    style={{ flex: 1, padding: '12px' }}
                  >
                    Agregar al Carrito 🛒
                  </button>
                  <button
                    type="button"
                    className="buy-now-btn"
                    onClick={() => { buyNow(zoomProduct); setZoomProduct(null); }}
                    style={{ flex: 1, padding: '12px' }}
                  >
                    Comprar Ahora 🚀
                  </button>
                  <button
                    type="button"
                    onClick={() => openShareModal(zoomProduct)}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '6px',
                      padding: '12px 16px',
                      borderRadius: '12px',
                      border: '1.5px solid #CBD5E1',
                      background: '#F8FAFC',
                      color: '#0F172A',
                      fontWeight: '900',
                      fontSize: '13.5px',
                      cursor: 'pointer',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    📤 Compartir
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* MODAL COMPARTIR PRODUCTO (WHATSAPP, FACEBOOK, HELLOU Y ENLACE) */}
      {shareProduct && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Compartir ${shareProduct.name}`}
          onClick={() => setShareProduct(null)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 10060,
            background: 'rgba(13, 14, 21, 0.82)',
            backdropFilter: 'blur(10px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '18px',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: '#FFFFFF',
              borderRadius: '24px',
              maxWidth: '430px',
              width: '100%',
              padding: '22px',
              boxShadow: '0 26px 64px rgba(0, 0, 0, 0.48)',
              position: 'relative',
              fontFamily: "'Outfit', 'Nunito', sans-serif",
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
              <h3 style={{ margin: 0, fontSize: '18px', fontWeight: '900', color: '#0F172A' }}>
                📤 Compartir producto
              </h3>
              <button
                type="button"
                onClick={() => setShareProduct(null)}
                aria-label="Cerrar compartir"
                style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  border: 'none',
                  background: '#F1F5F9',
                  color: '#475569',
                  fontSize: '15px',
                  fontWeight: '900',
                  cursor: 'pointer',
                }}
              >
                ✕
              </button>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', background: '#FFF7ED', border: '1.5px solid #FED7AA', borderRadius: '16px', padding: '10px 12px', marginBottom: '16px' }}>
              <img
                src={shareProduct.image}
                alt={shareProduct.name}
                style={{ width: '56px', height: '56px', borderRadius: '12px', objectFit: 'cover', flexShrink: 0, background: '#FFFFFF' }}
              />
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: '13.5px', fontWeight: '900', color: '#0F172A', lineHeight: 1.25 }}>{shareProduct.name}</div>
                <div style={{ fontSize: '11.5px', fontWeight: '800', color: '#C2410C', marginTop: '3px' }}>
                  {shareProduct.quoteOnly ? `🔥 ${shareProduct.offerTag || 'OFERTA'} · Cotizar` : `RD$ ${shareProduct.price.toLocaleString()}`}
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {/* 1. WhatsApp */}
              <a
                href={getShareWhatsAppUrl(shareProduct)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('compartir_producto', { channel: 'whatsapp', product_id: shareProduct.id, product_name: shareProduct.name })}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '9px',
                  padding: '13px 16px',
                  borderRadius: '14px',
                  background: 'linear-gradient(135deg, #25D366 0%, #128C7E 100%)',
                  color: '#FFFFFF',
                  fontWeight: '900',
                  fontSize: '14.5px',
                  textDecoration: 'none',
                  boxShadow: '0 6px 16px rgba(37, 211, 102, 0.32)',
                }}
              >
                <span>💬</span>
                <span>Compartir por WhatsApp</span>
              </a>

              {/* 2. Facebook */}
              <a
                href={getShareFacebookUrl(shareProduct)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('compartir_producto', { channel: 'facebook', product_id: shareProduct.id, product_name: shareProduct.name })}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '9px',
                  padding: '13px 16px',
                  borderRadius: '14px',
                  background: 'linear-gradient(135deg, #1877F2 0%, #0D5BD6 100%)',
                  color: '#FFFFFF',
                  fontWeight: '900',
                  fontSize: '14.5px',
                  textDecoration: 'none',
                  boxShadow: '0 6px 16px rgba(24, 119, 242, 0.32)',
                }}
              >
                <svg viewBox="0 0 24 24" fill="white" width="18" height="18" aria-hidden="true">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
                <span>Compartir en Facebook</span>
              </a>

              {/* 3. Hellou (Tu app nueva — Negro con logo oficial) */}
              <a
                href={getShareHellouUrl(shareProduct)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={async () => {
                  const { plainText } = getShareText(shareProduct);
                  await copyToClipboard(plainText);
                  setShareNotice('✨ Texto y enlace copiados — ¡listos para publicar en Hellou!');
                  trackEvent('compartir_producto', { channel: 'hellou', product_id: shareProduct.id, product_name: shareProduct.name });
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '10px',
                  padding: '12px 16px',
                  borderRadius: '14px',
                  background: 'linear-gradient(135deg, #16181F 0%, #090A0E 100%)',
                  border: '1.5px solid rgba(255, 255, 255, 0.14)',
                  color: '#FFFFFF',
                  fontWeight: '900',
                  fontSize: '14.5px',
                  textDecoration: 'none',
                  boxShadow: '0 8px 20px rgba(0, 0, 0, 0.35)',
                }}
              >
                <img
                  src="/assets/hellou_logo.png"
                  alt="Hellou App"
                  style={{ height: '26px', width: 'auto', display: 'block', objectFit: 'contain' }}
                />
                <span>Compartir en Hellou App</span>
              </a>

              {/* 4. Copiar enlace directo */}
              <button
                type="button"
                onClick={async () => {
                  const { url } = getShareText(shareProduct);
                  const ok = await copyToClipboard(url);
                  setShareNotice(ok ? '✅ ¡Enlace directo copiado al portapapeles!' : `Enlace: ${url}`);
                  trackEvent('compartir_producto', { channel: 'copy_link', product_id: shareProduct.id, product_name: shareProduct.name });
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  padding: '11px 16px',
                  borderRadius: '14px',
                  border: '1.5px solid #CBD5E1',
                  background: '#F8FAFC',
                  color: '#1E293B',
                  fontWeight: '800',
                  fontSize: '13.5px',
                  cursor: 'pointer',
                }}
              >
                <span>🔗</span>
                <span>Copiar enlace del producto</span>
              </button>
            </div>

            {shareNotice && (
              <div style={{ marginTop: '12px', textAlign: 'center', fontSize: '12.5px', fontWeight: '800', color: '#047857', background: '#ECFDF5', border: '1px solid #A7F3D0', borderRadius: '10px', padding: '8px 10px' }}>
                {shareNotice}
              </div>
            )}
          </div>
        </div>
      )}

      {/* SHOPPING CART SIDEBAR (DRAWER) */}
      <div className={`cart-drawer-backdrop ${isCartOpen ? 'open' : ''}`} onClick={() => setIsCartOpen(false)}>
        <div className="cart-drawer" onClick={(e) => e.stopPropagation()}>
          <div className="cart-drawer-header">
            <h3>Tu Carrito 🛒</h3>
            <button className="close-cart-btn" onClick={() => setIsCartOpen(false)}>✕</button>
          </div>

          {cart.length === 0 ? (
            <div className="cart-empty-state">
              <span className="empty-cart-icon">🛍️</span>
              <p>Tu carrito está vacío</p>
              <button className="shop-now-btn" onClick={() => setIsCartOpen(false)}>Empezar a comprar</button>
            </div>
          ) : (
            <div className="cart-drawer-content">
              
              {/* CART ITEMS LIST */}
              <div className="cart-items-list">
                {cart.map((item) => (
                  <div key={item.id} className="cart-item">
                    <div className="cart-item-img-wrap">
                      <img src={item.image} alt={item.name} />
                    </div>
                    <div className="cart-item-info">
                      <h4>{item.name}</h4>
                      <div className="cart-item-price">RD$ {item.price.toLocaleString()}</div>
                      <div className="cart-item-qty-actions">
                        <button onClick={() => updateQuantity(item.id, -1)} className="qty-btn">-</button>
                        <span className="qty-value">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, 1)} className="qty-btn">+</button>
                        <button onClick={() => removeFromCart(item.id)} className="delete-item-btn" title="Eliminar">🗑️</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* CART SUMMARY */}
              <div className="cart-summary-box">
                <div className="summary-line">
                  <span>Subtotal</span>
                  <span>RD$ {cartSubtotal.toLocaleString()}</span>
                </div>
                <div className="summary-line">
                  <span>ITBIS (18%)</span>
                  <span>RD$ {itbis.toLocaleString()}</span>
                </div>
                <div className="summary-line">
                  <span>Envío (Todo RD)</span>
                  <span>RD$ {deliveryFee.toLocaleString()}</span>
                </div>
                <hr className="summary-divider"/>
                <div className="summary-line total">
                  <span>Total General</span>
                  <span>RD$ {cartTotal.toLocaleString()}</span>
                </div>
                
                <button className="checkout-proceed-btn" onClick={() => {
                  setIsCartOpen(false);
                  setIsCheckoutOpen(true);
                }}>
                  Completar Compra 💳
                </button>
              </div>

            </div>
          )}
        </div>
      </div>

      {/* CHECKOUT MODAL */}
      {isCheckoutOpen && (
        <div className="checkout-modal-backdrop" onClick={() => setIsCheckoutOpen(false)}>
          <div className="checkout-modal" onClick={(e) => e.stopPropagation()}>
            <div className="checkout-modal-header">
              <h3>Datos de Entrega 🚚</h3>
              <button className="close-modal-btn" onClick={() => setIsCheckoutOpen(false)}>✕</button>
            </div>
            
            <form onSubmit={handleCheckoutSubmit} className="checkout-form">
              <div className="form-group">
                <label htmlFor="name">Nombre Completo</label>
                <input 
                  type="text" 
                  id="name" 
                  required 
                  value={formData.name} 
                  onChange={(e) => setFormData({...formData, name: e.target.value})} 
                  placeholder="Ej. Carlos Pérez" 
                />
              </div>

              <div className="form-group">
                <label htmlFor="phone">Teléfono / WhatsApp</label>
                <input 
                  type="tel" 
                  id="phone" 
                  required 
                  value={formData.phone} 
                  onChange={(e) => setFormData({...formData, phone: e.target.value})} 
                  placeholder="Ej. 809-909-0455" 
                />
              </div>

              <div className="form-group">
                <label htmlFor="city">Ciudad</label>
                <select 
                  id="city" 
                  value={formData.city} 
                  onChange={(e) => setFormData({...formData, city: e.target.value})}
                >
                  <option value="Santo Domingo">Santo Domingo</option>
                  <option value="Santiago">Santiago</option>
                  <option value="La Romana">La Romana</option>
                  <option value="San Cristóbal">San Cristóbal</option>
                  <option value="Punta Cana">Punta Cana / Bávaro</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="address">Dirección Exacta</label>
                <textarea 
                  id="address" 
                  required 
                  rows="3"
                  value={formData.address} 
                  onChange={(e) => setFormData({...formData, address: e.target.value})} 
                  placeholder="Ej. Calle Duarte #45, Apto 2B, Ensanche Naco"
                />
              </div>

              <div className="form-group">
                <label>Método de Pago</label>
                <div className="radio-options">
                  <label className="radio-label">
                    <input 
                      type="radio" 
                      name="paymentMethod" 
                      value="contraentrega" 
                      checked={formData.paymentMethod === 'contraentrega'}
                      onChange={() => setFormData({...formData, paymentMethod: 'contraentrega'})}
                    />
                    <span>Pago Contra Entrega (Efectivo/Transferencia)</span>
                  </label>
                  <label className="radio-label">
                    <input 
                      type="radio" 
                      name="paymentMethod" 
                      value="online" 
                      checked={formData.paymentMethod === 'online'}
                      onChange={() => setFormData({...formData, paymentMethod: 'online'})}
                    />
                    <span>Tarjeta de Crédito / Depósito Previo</span>
                  </label>
                </div>
              </div>

              <div className="checkout-modal-summary">
                <span>Total a Pagar:</span>
                <strong>RD$ {cartTotal.toLocaleString()}</strong>
              </div>

              <button type="submit" className="confirm-order-btn">
                Confirmar Compra y Pedir por WhatsApp 🚀
              </button>
            </form>
          </div>
        </div>
      )}

      {/* SUCCESS MODAL */}
      {isSuccessOpen && (
        <div className="checkout-modal-backdrop">
          <div className="checkout-modal success-modal" style={{"textAlign": "center", "padding": "40px 30px"}}>
            <span className="success-icon">🎉</span>
            <h3 style={{"fontSize": "26px", "color": "#222", "margin": "16px 0 8px"}}>¡Pedido Confirmado!</h3>
            <p style={{"color": "#666", "fontSize": "15px", "lineHeight": "1.6", "marginBottom": "24px"}}>
              Hemos registrado tus datos para el envío. Para agilizar la entrega y coordinar el pago, haz clic en el botón de abajo para enviarnos tu comprobante y detalles directo por WhatsApp.
            </p>
            
            <a 
              href={getWhatsAppLink()} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="whatsapp-confirm-link"
              onClick={() => {
                setIsSuccessOpen(false);
                setCart([]);
                handleBackToWeb();
              }}
            >
              Enviar Detalles a WhatsApp 💬
            </a>
          </div>
        </div>
      )}

      {/* BOTÓN FLOTANTE DE COTIZACIÓN MÚLTIPLE (ESQUINA INFERIOR DERECHA, SE ELEVA EN MÓVIL) */}
      {quoteList.length > 0 && (
        <button
          type="button"
          className="lp-shop-quote-fab"
          onClick={() => setIsQuoteOpen(true)}
          aria-label={`Abrir mi cotización con ${quoteList.length} productos`}
        >
          <span style={{ fontSize: '17px' }}>📋</span>
          <span>Mi Cotización ({quoteList.length})</span>
          <span style={{ background: '#FFFFFF', color: '#128C7E', borderRadius: '999px', padding: '2px 9px', fontSize: '11.5px', fontWeight: '900' }}>
            Enviar →
          </span>
        </button>
      )}

      {/* DRAWER COTIZADOR MULTI-PRODUCTO POR WHATSAPP */}
      {isQuoteOpen && (
        <div
          className="cart-drawer-backdrop open"
          onClick={() => setIsQuoteOpen(false)}
          style={{ zIndex: 10040 }}
        >
          <div className="cart-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="cart-drawer-header" style={{ background: 'linear-gradient(135deg, #FF7A1F 0%, #F26000 100%)', color: '#FFFFFF' }}>
              <h3 style={{ color: '#FFFFFF', margin: 0 }}>📋 Cotización Múltiple ({quoteList.length})</h3>
              <button className="close-cart-btn" onClick={() => setIsQuoteOpen(false)} style={{ color: '#FFFFFF' }}>✕</button>
            </div>

            {quoteList.length === 0 ? (
              <div className="cart-empty-state">
                <span className="empty-cart-icon">📋</span>
                <p>Aún no has sumado productos a tu cotización.</p>
                <button className="shop-now-btn" onClick={() => setIsQuoteOpen(false)}>Explorar ofertas</button>
              </div>
            ) : (
              <div className="cart-drawer-content">
                <div className="cart-items-list">
                  {quoteList.map((item) => (
                    <div key={item.id} className="cart-item" style={{ alignItems: 'flex-start' }}>
                      <div className="cart-item-img-wrap">
                        <img src={item.image} alt={item.name} style={{ objectFit: 'cover' }} />
                      </div>
                      <div className="cart-item-info">
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '6px' }}>
                          <h4 style={{ margin: '0 0 4px' }}>{item.name}</h4>
                          <button
                            type="button"
                            onClick={() => removeQuoteItem(item.id)}
                            className="delete-item-btn"
                            title="Quitar de cotización"
                          >
                            🗑️
                          </button>
                        </div>
                        <span style={{ display: 'inline-block', background: '#FFF7ED', color: '#C2410C', border: '1px solid #FDBA74', borderRadius: '99px', padding: '2px 8px', fontSize: '10.5px', fontWeight: '900', marginBottom: '8px' }}>
                          🔥 {item.offerTag}
                        </span>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
                          {getQtyOptions(item.category).map((opt) => (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => updateQuoteQty(item.id, opt)}
                              style={{
                                padding: '4px 8px',
                                borderRadius: '8px',
                                border: item.qtyLabel === opt ? '1.5px solid #F26000' : '1px solid #CBD5E1',
                                background: item.qtyLabel === opt ? '#F26000' : '#FFFFFF',
                                color: item.qtyLabel === opt ? '#FFFFFF' : '#334155',
                                fontSize: '11px',
                                fontWeight: '800',
                                cursor: 'pointer',
                              }}
                            >
                              {opt}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="cart-summary-box" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <input
                    type="text"
                    value={quoteBusiness.name}
                    onChange={(e) => setQuoteBusiness({ ...quoteBusiness, name: e.target.value })}
                    placeholder="Nombre de tu negocio (opcional)"
                    style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1.5px solid #CBD5E1', fontSize: '13.5px', boxSizing: 'border-box' }}
                  />
                  <select
                    value={quoteBusiness.city}
                    onChange={(e) => setQuoteBusiness({ ...quoteBusiness, city: e.target.value })}
                    aria-label="Ciudad para cotización"
                    style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1.5px solid #CBD5E1', fontSize: '13.5px', background: '#FFFFFF', boxSizing: 'border-box' }}
                  >
                    <option value="Santo Domingo">📍 Santo Domingo</option>
                    <option value="Santiago">📍 Santiago</option>
                    <option value="Punta Cana / Bávaro">📍 Punta Cana / Bávaro</option>
                    <option value="La Romana">📍 La Romana</option>
                    <option value="San Cristóbal">📍 San Cristóbal</option>
                    <option value="La Vega / Cibao">📍 La Vega / Cibao</option>
                    <option value="Otra provincia RD">📍 Otra provincia RD</option>
                  </select>

                  <a
                    href={getMultiQuoteWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent('cotizar_multiple_whatsapp', { items_count: quoteList.length, city: quoteBusiness.city })}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '8px',
                      width: '100%',
                      padding: '13px 16px',
                      borderRadius: '14px',
                      background: 'linear-gradient(135deg, #25D366 0%, #128C7E 100%)',
                      color: '#FFFFFF',
                      fontWeight: '900',
                      fontSize: '14.5px',
                      textDecoration: 'none',
                      boxShadow: '0 8px 20px rgba(37, 211, 102, 0.4)',
                      boxSizing: 'border-box',
                    }}
                  >
                    💬 Enviar Cotización por WhatsApp →
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* MODAL CATÁLOGO DESCARGABLE PDF / COMPARTIR */}
      <ShopCatalogPdfModal
        isOpen={showCatalogModal}
        onClose={() => setShowCatalogModal(false)}
        products={products}
      />

      {/* PRUEBA SOCIAL DISCRETA EN LA TIENDA */}
      <SocialProofToast context="shop" />

      {/* FOOTER */}
      <FloatingOfferStickerDock
        onOpenPartner={() => { window.location.href = '/?page=socios'; }}
        onOpenPlans={() => { window.location.href = '/?comprar-plan=1'; }}
        onOpenShop={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        onOpenBolsasWhatsApp={() => {
          const msg = encodeURIComponent("¡Hola Listo Patrón! Quiero fabricar bolsas con mi logo y aprovechar la oferta limitada de 30% OFF.");
          window.open(`https://wa.me/18099090455?text=${msg}`, '_blank');
        }}
      />

      <footer className="shop-footer">
        <p className="footer-copy">© {new Date().getFullYear()} Listo Patrón. Todos los derechos reservados.</p>
      </footer>

    </div>
  );
}

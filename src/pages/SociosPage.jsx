// src/pages/SociosPage.jsx — Únete a Pedidos Listo (listopatron.com.do/unete)
import React, { useEffect, useState } from 'react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase';
import './socios.css';
import {
  StarburstSticker,
  FlashTagSticker,
  PriceDropSticker,
  ComicPopSticker,
  MiniCardSticker,
  OfferCountdownClock,
  FloatingOfferStickerDock,
} from '../components/OfferStickers';

const APP_URL = 'https://pedidoslisto.vercel.app';
const IOS_URL = 'https://apps.apple.com/search?term=pedidos%20listo';
const ANDROID_URL = 'https://play.google.com/store/search?q=pedidos%20listo&c=apps';
const WA = '18099090455';

const BENEFITS = [
  { ic: '🎁', t: '90 días sin pagar', d: 'Arranca sin costo: durante tus primeros 3 meses cada peso que entra es tuyo.' },
  { ic: '💰', t: 'Tu caja en la pantalla', d: 'Cobra en efectivo, tarjeta o transferencia, calcula la devuelta y cuadra el turno sin libreta.' },
  { ic: '🧾', t: 'Comprobantes al día', d: 'Emite B01, B02, B14 y B15 con ITBIS y propina legal, en regla con la DGII.' },
  { ic: '📲', t: 'Órdenes al instante', d: 'Un aviso sonoro te llama hasta que respondes. Indicas cuánto tarda y el cliente se entera.' },
  { ic: '🛵', t: 'Motoristas a la vista', d: 'Ubica en el mapa a los mensajeros más cercanos o despacha con tu propia gente.' },
  { ic: '🍽️', t: 'Salón y cocina conectados', d: 'Controla cada mesa, envía la comanda a cocina y saca el ticket en tu impresora térmica.' },
  { ic: '📊', t: 'Números que se entienden', d: 'Mira lo vendido hoy, en la semana o el mes, lo que más sale y descárgalo a Excel.' },
  { ic: '💻', t: 'Usa lo que ya tienes', d: 'Corre en tu celular, tablet o computadora. Nada de rentar aparatos.' },
];

const STEPS = [
  { ic: '✍️', t: 'Cuéntanos de tu negocio' },
  { ic: '🤝', t: 'Aprueba el acuerdo en línea' },
  { ic: '🔍', t: 'Verificamos tus datos' },
  { ic: '📸', t: 'Monta catálogo, horas y marca' },
  { ic: '🖥️', t: 'Enciende tu pantalla de órdenes' },
  { ic: '🎉', t: '¡Abre tus puertas digitales!' },
];

const TIPS = [
  { img: '/unete/colmado.png', t: '¿Qué papeles debo preparar?', d: 'La lista completa para que tu colmado, cocina o restaurante quede activo sin vueltas ni demoras.' },
  { img: '/unete/pizza.png', t: 'Fotos que abren el apetito', d: 'Un plato bien fotografiado vende el doble. Te damos trucos sencillos con tu celular.' },
  { img: '/unete/cafe.png', t: 'Un tablero para todo el local', d: 'Órdenes, caja, mesas y reportes conviven en una sola pantalla para que operes sin enredos.' },
  { img: '/pedidos_listo_hero.png', t: 'Gana clientes desde la semana uno', d: 'Aprovecha a la comunidad de Listo Patrón y las promociones para llenar tu cocina.' },
];

const SOLUTIONS = [
  { tag: 'Destaca', t: 'Vitrina preferencial', d: 'Los locales con buen servicio suben en la lista y aparecen primero ante los clientes de su zona.' },
  { tag: 'Delivery', t: 'Red de motoristas Listo', d: 'Pide un mensajero cercano con un toque y sigue el trayecto en el mapa hasta la puerta del cliente.' },
  { tag: 'Caja', t: 'Punto de venta fiscal', d: 'Facturas con comprobante, cuadre de turno y reportes listos para tu contador, sin pagar otro sistema.' },
];

const BUSINESS = ['🍔 Comida rápida', '🍕 Pizzerías', '🥗 Saludable', '☕ Cafeterías', '🥖 Panaderías', '🛒 Colmados', '💊 Farmacias', '🍰 Reposterías', '🍗 Pica pollo', '🌮 Comida mexicana', '🍣 Sushi', '🧃 Jugos'];

const FAQ = [
  ['¿Los 3 meses sin costo son reales?', 'Sí. En tus primeros 90 días no pagas porcentaje por tus órdenes ni por usar la caja.'],
  ['¿Qué me piden para empezar?', 'El nombre del local, un número de contacto y lo que vendes. El RNC lo puedes agregar después.'],
  ['¿Tengo que comprar algún equipo?', 'No. Basta con un celular, tablet o computadora con conexión a internet. La impresora térmica es opcional.'],
  ['¿Puedo despachar con mis mensajeros?', 'Claro. Trabaja con tu gente, llama a un motorista cercano de la red Listo, o combina ambos.'],
  ['¿Qué negocios pueden unirse?', 'Restaurantes, cafeterías, colmados, supermercados, farmacias, tiendas, ferreterías y mucho más.'],
  ['¿En qué momento me llega el dinero?', 'Lo cobrado en efectivo queda en tu caja al instante; lo pagado en línea se transfiere a tu cuenta bancaria.'],
  ['¿Dónde actualizo precios, fotos y horarios?', 'En las secciones Menú y Local del programa. Los cambios se ven al momento.'],
  ['Si algo falla, ¿quién me ayuda?', 'Nuestro equipo por WhatsApp, directo desde el programa o desde esta web.'],
  ['¿Cómo luce una jornada normal?', 'Abres caja, suena una orden, la aceptas con su tiempo, la marcas lista, se entrega y al final cuadras el turno.'],
  ['¿Cuánto dura la verificación?', 'Por lo general de 1 a 3 días hábiles después de tener tus documentos completos.'],
  ['¿Sirve si cocino desde casa?', 'Sí. Cocinas caseras y negocios solo de delivery pueden sumarse si cumplen los requisitos.'],
  ['¿Hasta qué distancia reparto?', 'Tú defines tu zona. El mapa te muestra motoristas en un radio de 3 km de tu local.'],
];

const TYPES = ['Restaurante', 'Cafetería / Panadería', 'Comida rápida', 'Colmado / Supermercado', 'Farmacia', 'Tienda / Ropa', 'Ferretería', 'Otro'];

export default function SociosPage({ onNavigate }) {
  const [f, setF] = useState({ negocio: '', tipo: TYPES[0], ciudad: '', nombre: '', telefono: '', sucursales: '1' });
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const [err, setErr] = useState('');
  const [faq, setFaq] = useState(0);
  const [docs, setDocs] = useState(true);
  const [tryOpen, setTry] = useState(false);
  const [venta, setVenta] = useState(150000);
  const [compRate, setCompRate] = useState(25); // 25% o 30% de apps tradicionales
  const [shareNote, setShareNote] = useState('');
  const [scr, setScr] = useState('ordenes');
  const [showBar, setShowBar] = useState(false);

  useEffect(() => {
    const onS = () => setShowBar(window.scrollY > 600);
    window.addEventListener('scroll', onS, { passive: true });
    return () => window.removeEventListener('scroll', onS);
  }, []);

  useEffect(() => {
    document.title = 'Pedidos Listo para tu negocio | 90 días sin costo | Listo Patrón';
    const m = document.querySelector('meta[name="description"]');
    if (m) m.setAttribute('content', 'Únete a Pedidos Listo y opera tu local desde una sola pantalla: caja con comprobantes fiscales, órdenes a domicilio y motoristas cercanos. 90 días sin costo.');
    const og = { 'og:title': 'Pedidos Listo · 90 días gratis para tu negocio', 'og:description': 'Caja con NCF, órdenes a domicilio y motoristas cercanos en una sola pantalla. Únete sin costo por 3 meses.', 'og:image': 'https://listopatron.com.do/pedidos_listo_hero.png', 'og:url': 'https://listopatron.com.do/unete', 'og:type': 'website' };
    Object.entries(og).forEach(([k, v]) => { let t = document.querySelector(`meta[property="${k}"]`); if (!t) { t = document.createElement('meta'); t.setAttribute('property', k); document.head.appendChild(t); } t.setAttribute('content', v); });
  }, []);

  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    if (!f.negocio.trim() || !f.telefono.trim()) { setErr('Escribe el nombre del negocio y un teléfono.'); return; }
    setErr(''); setSending(true);
    try {
      await addDoc(collection(db, 'solicitudes_socios'), { ...f, promo: '3_meses_gratis', origen: 'web_unete', estado: 'nuevo', createdAt: serverTimestamp() });
    } catch (ex) {
      console.warn('solicitudes_socios:', ex);
      const txt = encodeURIComponent(`Hola, quiero sumar mi negocio a Pedidos Listo (90 días sin costo).\nNegocio: ${f.negocio}\nTipo: ${f.tipo}\nCiudad: ${f.ciudad}\nContacto: ${f.nombre} ${f.telefono}`);
      window.open(`https://wa.me/${WA}?text=${txt}`, '_blank');
    }
    setDone(true); setSending(false);
  };

  const goForm = () => document.getElementById('registro')?.scrollIntoView({ behavior: 'smooth' });

  return (
    <div className="sx">
      <header className="sx-nav">
        <div className="sx-wrap sx-nav-in">
          <button className="sx-logo" onClick={() => onNavigate?.('home')} aria-label="Inicio">
            <img src="/unete/logo-pill.png" alt="Pedidos Listo" />
          </button>
          <nav className="sx-links">
            <a href="#pasos">¿Cómo trabajamos?</a>
            <a href="#beneficios">Ventajas</a>
            <a href="#comparar">El cambio</a>
            <a href="#faq">Dudas</a>
            <a href={APP_URL} target="_blank" rel="noreferrer">Entrar a mi local</a>
          </nav>
          <button id="sx-nav-cta" className="sx-btn light" onClick={goForm}>Unirme</button>
        </div>
      </header>

      <main>
        {/* PORTADA */}
        <section className="sx-hero">
          <div className="sx-wrap sx-hero-in">
            <div className="sx-hero-txt">
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                <span className="sx-pill" style={{ marginBottom: 0 }}>🎁 Promoción de apertura</span>
                <FlashTagSticker
                  icon="🧾"
                  title="CAJA + NCF GRATIS"
                  subtitle="Incluido sin costo"
                  variant="emerald"
                  compact
                  rotate={-3}
                  onClick={goForm}
                />
              </div>
              <h1>Haz crecer tu local con <span>Pedidos Listo</span>.<br /><u>90 días</u> sin pagar nada.</h1>
              <p>Órdenes a domicilio, caja con comprobante fiscal y mensajeros a pocos minutos. Una sola pantalla pensada para el comercio dominicano.</p>
              <div className="sx-hero-cta">
                <button id="sx-hero-cta" className="sx-btn light big" onClick={goForm}>Quiero unirme →</button>
                <button id="sx-probar" className="sx-btn ghost big" onClick={() => setTry(!tryOpen)}>Probar la plataforma {tryOpen ? '▴' : '▾'}</button>
              </div>
              {tryOpen && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, margin: '4px 0 18px', animation: 'fadeIn .3s' }}>
                  {[
                    { id: 'sx-try-web', ic: '🌐', s: 'Úsala ahora en', t: 'Versión Web', href: APP_URL },
                    { id: 'sx-try-ios', ic: '🍎', s: 'Descárgala en', t: 'App Store', href: IOS_URL },
                    { id: 'sx-try-android', ic: '▶', s: 'Disponible en', t: 'Google Play', href: ANDROID_URL },
                  ].map(b => (
                    <a key={b.id} id={b.id} href={b.href} target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', gap: 10, background: '#111', color: '#fff', padding: '9px 16px', borderRadius: 12, textDecoration: 'none', border: '1px solid rgba(255,255,255,.35)', boxShadow: '0 6px 18px rgba(0,0,0,.18)', transition: 'transform .2s' }} onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'} onMouseLeave={e => e.currentTarget.style.transform = 'none'}>
                      <span style={{ fontSize: 22, lineHeight: 1 }}>{b.ic}</span>
                      <span style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.1 }}><small style={{ fontSize: 10, opacity: .8 }}>{b.s}</small><b style={{ fontSize: 15 }}>{b.t}</b></span>
                    </a>
                  ))}
                </div>
              )}
              <ul className="sx-checks"><li>✓ Sin porcentaje por 90 días</li><li>✓ Sin ataduras</li><li>✓ Sin aparatos que comprar</li></ul>
            </div>
            <div className="sx-hero-art" style={{ position: 'relative' }}>
              <StarburstSticker
                topText="¡APERTURA!"
                mainText="90 DÍAS"
                subText="GRATIS"
                theme="gold"
                size={104}
                rotate={11}
                style={{ position: 'absolute', top: '-22px', right: '4px', zIndex: 10 }}
                onClick={goForm}
                title="¡90 días gratis en Pedidos Listo! Haz clic para inscribir tu local"
              />
              <div className="sx-mock">
                <div className="sx-mock-top"><b>🔔 ¡Nuevo pedido!</b><span>02:41</span></div>
                <div className="sx-mock-row"><span>2× Chimi de res</span><b>RD$ 500</b></div>
                <div className="sx-mock-row"><span>1× Mangú con los 3 golpes</span><b>RD$ 350</b></div>
                <div className="sx-mock-row"><span>2× Morir soñando</span><b>RD$ 300</b></div>
                <div className="sx-mock-total"><span>Total</span><b>RD$ 1,150</b></div>
                <div className="sx-mock-btns"><span className="no">Rechazar</span><span className="ok">Aceptar · 20 min</span></div>
              </div>
              <div className="sx-float f1">🛵 3 motoristas cerca</div>
              <div className="sx-float f2">🧾 Factura B02 lista</div>
            </div>
          </div>
        </section>

        <section className="sx-stats">
          <div className="sx-wrap sx-stats-in">
            <div><b>90 días</b><span>sin costo alguno</span></div>
            <div><b>15%</b><span>al terminar la promo</span></div>
            <div><b>60 seg</b><span>para unirte</span></div>
            <div><b>24/7</b><span>ayuda por WhatsApp</span></div>
          </div>
        </section>

        {/* 6 PASOS + PAPELES */}
        <section id="pasos" className="sx-sec">
          <div className="sx-wrap">
            <h2>De cero a vendiendo en 6 pasos</h2>
            <p className="sx-sub">Te acompañamos en cada uno, sin filas ni papeleo complicado.</p>
            <div className="sx-steps6">
              {STEPS.map((s, i) => (
                <div key={s.t} className="sx-step6">
                  <small>Paso {i + 1}</small>
                  <div className="sx-step6-ic">{s.ic}</div>
                  <p>{s.t}</p>
                </div>
              ))}
            </div>
            <div className={`sx-docs ${docs ? 'open' : ''}`}>
              <button onClick={() => setDocs(!docs)}><span>📋 Lo que debes tener a mano</span><span>{docs ? '−' : '+'}</span></button>
              <div className="sx-docs-body">
                <div>
                  <b>Negocio a tu nombre</b>
                  <ul><li>Tu cédula.</li><li>Una foto de tu carta o menú.</li><li>Datos de tu cuenta de banco.</li><li>El acuerdo de Pedidos Listo (lo apruebas en línea).</li></ul>
                </div>
                <div>
                  <b>Empresa registrada</b>
                  <ul><li>RNC vigente en la DGII.</li><li>Cédula de quien representa la empresa.</li><li>Foto de la carta o menú.</li></ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* BANDA CON VIDEO */}
        <section className="sx-band">
          <div className="sx-wrap sx-band-in">
            <div className="sx-band-txt">
              <div style={{ marginBottom: '14px' }}>
                <ComicPopSticker
                  emoji="🔥"
                  bigText="¡0% COMISIÓN!"
                  smallText="Por tus primeros 90 días"
                  rotate={-4}
                  onClick={goForm}
                />
              </div>
              <h2>¡Tu cocina merece más clientes!</h2>
              <p>Mientras lo piensas, otros ya están despachando. Empieza hoy y paga en 90 días.</p>
              <button className="sx-btn light" onClick={goForm}>Sumar mi negocio</button>
            </div>
            <div style={{ position: 'relative' }}>
              <StarburstSticker
                topText="¡OFERTA!"
                mainText="3 MESES"
                subText="0% COSTO"
                theme="gold"
                size={96}
                rotate={10}
                style={{ position: 'absolute', top: '-18px', right: '6px', zIndex: 10 }}
                onClick={goForm}
                title="¡3 meses gratis sin contrato!"
              />
              <div className="sx-video"><video src="/unete/entrega.mp4" autoPlay muted loop playsInline /></div>
            </div>
          </div>
        </section>

        {/* VENTAJAS */}
        <section id="beneficios" className="sx-sec">
          <div className="sx-wrap">
            <h2>Una sola herramienta para todo tu local</h2>
            <p className="sx-sub">Va mucho más allá de recibir órdenes: es el centro de mando de tu negocio.</p>
            <div className="sx-grid">
              {BENEFITS.map((b, idx) => (
                <article key={b.t} className="sx-card" style={{ position: 'relative' }}>
                  {idx === 0 && <MiniCardSticker text="🔥 GRATIS" variant="fire" rotate={7} />}
                  {idx === 2 && <MiniCardSticker text="⚡ DGII OK" variant="emerald" rotate={-6} />}
                  {idx === 4 && <MiniCardSticker text="🛵 EN VIVO" variant="gold" rotate={6} />}
                  <div className="sx-ic">{b.ic}</div><h3>{b.t}</h3><p>{b.d}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* VITRINA DEL PROGRAMA */}
        <section id="programa" className="sx-sec">
          <div className="sx-wrap">
            <h2>Así se ve tu programa por dentro</h2>
            <p className="sx-sub">Toca cada pantalla y mira cómo trabajarás el día a día.</p>
            <div className="sx-scr-tabs">
              {[['ordenes', '🔔 Órdenes'], ['caja', '💰 Caja'], ['mapa', '🛵 Motoristas']].map(([k, l]) => (
                <button key={k} id={`sx-scr-${k}`} className={scr === k ? 'on' : ''} onClick={() => setScr(k)}>{l}</button>
              ))}
            </div>
            <div className="sx-screen">
              <div className="sx-screen-bar"><i /><i /><i /><span>pedidoslisto.vercel.app</span></div>
              <div className="sx-screen-body" key={scr}>
                <aside><b>Pedidos Listo</b>{['🔔 Órdenes', '💰 Caja', '🍽️ Mesas', '📖 Menú', '🛵 Delivery', '📊 Reportes'].map((x) => <span key={x} className={(scr === 'ordenes' && x.includes('Órd')) || (scr === 'caja' && x.includes('Caja')) || (scr === 'mapa' && x.includes('Deliv')) ? 'on' : ''}>{x}</span>)}</aside>
                {scr === 'ordenes' && (
                  <div className="sx-cols">
                    {[['Nuevas', [['#1042', 'Chimi + Morir soñando', 'RD$ 650']]], ['En cocina', [['#1040', 'Mangú con los 3 golpes', 'RD$ 350'], ['#1039', 'Pica pollo familiar', 'RD$ 1,200']]], ['Listas', [['#1037', 'Pizza grande', 'RD$ 890']]]].map(([t, os]) => (
                      <div key={t}><h4>{t} <small>{os.length}</small></h4>{os.map((o) => <div key={o[0]} className="sx-oc"><b>{o[0]}</b><span>{o[1]}</span><em>{o[2]}</em></div>)}</div>
                    ))}
                  </div>
                )}
                {scr === 'caja' && (
                  <div className="sx-cash">
                    <div className="sx-kpis">{[['Vendido hoy', 'RD$ 18,450'], ['Tickets', '37'], ['Efectivo', 'RD$ 9,200'], ['Tarjeta', 'RD$ 9,250']].map(([a, v]) => <div key={a}><small>{a}</small><b>{v}</b></div>)}</div>
                    <div className="sx-ticket"><b>Factura B02 · Consumidor final</b><p><span>2× Chimi de res</span><span>RD$ 500</span></p><p><span>ITBIS 18%</span><span>RD$ 90</span></p><p><span>Propina legal 10%</span><span>RD$ 50</span></p><p className="t"><span>Total</span><span>RD$ 640</span></p><button className="sx-btn block">Cobrar e imprimir</button></div>
                  </div>
                )}
                {scr === 'mapa' && (
                  <div className="sx-map">
                    <div className="sx-map-area"><span className="me">🏪</span><span style={{ top: '22%', left: '30%' }}>🛵</span><span style={{ top: '62%', left: '70%' }}>🛵</span><span style={{ top: '35%', left: '78%' }}>🛵</span><i /></div>
                    <div className="sx-riders">{[['Carlos M.', '0.6 km · 3 min'], ['Yeuri P.', '1.2 km · 5 min'], ['Ana R.', '2.4 km · 9 min']].map(([n, d]) => <div key={n}><b>{n}</b><small>{d}</small><button className="sx-btn sm">Llamar</button></div>)}</div>
                  </div>
                )}
              </div>
            </div>
            <div style={{ textAlign: 'center', marginTop: 24 }}><a className="sx-btn big" href={APP_URL} target="_blank" rel="noreferrer">Probarlo en vivo →</a></div>
          </div>
        </section>

        {/* GUÍA */}
        <section className="sx-sec alt">
          <div className="sx-wrap">
            <h2>Ideas para arrancar con el pie derecho</h2>
            <p className="sx-sub">Consejos cortos para que tu local brille desde el primer día.</p>
            <div className="sx-tips">
              {TIPS.map((t, i) => (
                <article key={t.t} className="sx-tip">
                  <div className="sx-tip-img" style={{ backgroundImage: `url('${t.img}')` }} />
                  <div className="sx-tip-b"><h3>{t.t}</h3><p>{t.d}</p><button className="sx-btn sm" onClick={i === 0 ? () => { setDocs(true); document.getElementById('pasos')?.scrollIntoView({ behavior: 'smooth' }); } : goForm}>{i === 0 ? 'Ver la lista' : 'Quiero ayuda con esto'}</button></div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* DESTACADOS CON FOTOS */}
        <section className="sx-band tall">
          <div className="sx-wrap sx-feat">
            <div className="sx-feat-row">
              <div className="sx-feat-txt"><h3>Tu plato, tu mejor anuncio</h3><p>Sube fotos reales de tu comida y deja que hablen por ti. Los clientes compran con los ojos, y en Pedidos Listo tu menú luce grande y apetitoso.</p></div>
              <div className="sx-feat-img" style={{ backgroundImage: "url('/unete/plato3.jpg')" }} />
            </div>
            <div className="sx-feat-row rev">
              <div className="sx-feat-img" style={{ backgroundImage: "url('/unete/plato1.jpg')" }} />
              <div className="sx-feat-txt"><h3>Rapidez que se nota</h3><p>La alarma te avisa al segundo, la comanda sale a cocina y el cliente ve el tiempo estimado. Menos llamadas, más órdenes despachadas.</p></div>
            </div>
          </div>
        </section>

        {/* EL CAMBIO */}
        <section id="comparar" className="sx-sec">
          <div className="sx-wrap">
            <h2>El cambio que nota tu negocio</h2>
            <p className="sx-sub">Así se trabaja hoy y así se trabaja con Pedidos Listo.</p>
            <div className="sx-table-wrap">
              <table className="sx-table">
                <thead><tr><th></th><th>Como lo haces hoy</th><th className="me">Con Pedidos Listo</th></tr></thead>
                <tbody>
                  <tr><td>Arranque</td><td>Pagas desde el día uno</td><td className="me">90 días sin costo</td></tr>
                  <tr><td>Órdenes</td><td>Llamadas y mensajes sueltos</td><td className="me">Todo en una pantalla</td></tr>
                  <tr><td>Cobro</td><td>Libreta y calculadora</td><td className="me">Caja automática</td></tr>
                  <tr><td>Comprobantes fiscales</td><td>A mano</td><td className="me">Al instante</td></tr>
                  <tr><td>Salón y cocina</td><td>Papelitos</td><td className="me">Comanda impresa</td></tr>
                  <tr><td>Mensajeros</td><td>Buscar a quién llamar</td><td className="me">Mapa con los más cercanos</td></tr>
                  <tr><td>Equipos</td><td>Comprar o rentar</td><td className="me">Tu celular o PC</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* MOTORISTAS */}
        <section className="sx-sec alt">
          <div className="sx-wrap sx-fleet">
            <div>
              <h2>Mensajeros a la vuelta de la esquina</h2>
              <p>Concéntrate en cocinar rico; del traslado se encarga la red Listo. Mira en el mapa quién está cerca, pide con un toque o usa tus propios motoristas.</p>
              <button className="sx-btn" onClick={goForm}>Empezar ahora</button>
            </div>
            <div className="sx-video"><video src="/unete/moto.mp4" autoPlay muted loop playsInline /></div>
          </div>
        </section>

        {/* HERRAMIENTAS */}
        <section className="sx-band">
          <div className="sx-wrap">
            <h2 className="light">Extras que hacen la diferencia</h2>
            <div className="sx-sols">
              {SOLUTIONS.map((s) => (
                <article key={s.t} className="sx-sol"><span>Pedidos Listo · {s.tag}</span><h3>{s.t}</h3><p>{s.d}</p></article>
              ))}
            </div>
          </div>
        </section>

        {/* CALCULADORA DE AHORRO VS APPS TRADICIONALES (25% - 30%) + COMPARTIR */}
        <section id="ahorro" className="sx-sec alt">
          <div className="sx-wrap sx-calc">
            <div>
              <h2>¿Cuánto te ahorras frente a otras apps?</h2>
              <p className="sx-calc-p">
                Mueve la barra con tus ventas a domicilio al mes y compara <b>Pedidos Listo (0% comisión por 90 días)</b> contra las apps tradicionales que cobran 25%–30%.
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '14px' }}>
                {[25, 30].map((rate) => (
                  <button
                    key={rate}
                    type="button"
                    onClick={() => setCompRate(rate)}
                    style={{
                      padding: '7px 14px',
                      borderRadius: '999px',
                      fontSize: '12.5px',
                      fontWeight: '800',
                      cursor: 'pointer',
                      border: compRate === rate ? '2px solid #F26000' : '1.5px solid #CBD5E1',
                      background: compRate === rate ? '#FFF7ED' : '#FFFFFF',
                      color: compRate === rate ? '#C2410C' : '#334155',
                    }}
                  >
                    Comparar vs. App del {rate}% comisión
                  </button>
                ))}
              </div>

              <label htmlFor="sx-venta" className="sx-calc-l">Ventas a domicilio al mes: <b>RD$ {venta.toLocaleString('es-DO')}</b></label>
              <input id="sx-venta" type="range" min="20000" max="1000000" step="10000" value={venta} onChange={(e) => setVenta(+e.target.value)} />

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: '10px', marginTop: '14px' }}>
                <div style={{ background: '#FEF2F2', border: '1px solid #FECACA', borderRadius: '14px', padding: '10px 12px' }}>
                  <div style={{ fontSize: '11px', fontWeight: '800', color: '#991B1B' }}>Otras apps ({compRate}% × 3 meses)</div>
                  <div style={{ fontSize: '17px', fontWeight: '900', color: '#DC2626', marginTop: '2px' }}>
                    -RD$ {Math.round(venta * (compRate / 100) * 3).toLocaleString('es-DO')}
                  </div>
                </div>
                <div style={{ background: '#F0FDF4', border: '1px solid #BBF7D0', borderRadius: '14px', padding: '10px 12px' }}>
                  <div style={{ fontSize: '11px', fontWeight: '800', color: '#166534' }}>Pedidos Listo (90 días gratis)</div>
                  <div style={{ fontSize: '17px', fontWeight: '900', color: '#15803D', marginTop: '2px' }}>
                    RD$ 0 en comisiones
                  </div>
                </div>
              </div>

              {/* BARRA PARA COMPARTIR ESTA OFERTA */}
              <div style={{ marginTop: '18px', paddingTop: '14px', borderTop: '1px dashed #CBD5E1' }}>
                <div style={{ fontSize: '12px', fontWeight: '800', color: '#475569', marginBottom: '8px' }}>
                  📣 Recomienda esta oferta a otro dueño de negocio:
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
                  {(() => {
                    const sociosUrl = 'https://listopatron.com.do/?page=socios';
                    const saved3m = Math.round(venta * (compRate / 100) * 3).toLocaleString('es-DO');
                    const shareText = `🏪 Mira Pedidos Listo de Listo Patrón: 90 días con 0% comisión + Caja POS con NCF gratis para restaurantes y comercios en RD (te ahorras RD$ ${saved3m} en 3 meses). Regístrate aquí: ${sociosUrl}`;
                    return (
                      <>
                        <a
                          href={`https://wa.me/?text=${encodeURIComponent(shareText)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{
                            background: '#25D366', color: '#FFFFFF', textDecoration: 'none',
                            padding: '8px 13px', borderRadius: '10px', fontSize: '12px', fontWeight: '800',
                            display: 'inline-flex', alignItems: 'center', gap: '6px'
                          }}
                        >
                          💬 WhatsApp
                        </a>
                        <a
                          href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(sociosUrl)}&quote=${encodeURIComponent(shareText)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{
                            background: '#1877F2', color: '#FFFFFF', textDecoration: 'none',
                            padding: '8px 13px', borderRadius: '10px', fontSize: '12px', fontWeight: '800',
                            display: 'inline-flex', alignItems: 'center', gap: '6px'
                          }}
                        >
                          f Facebook
                        </a>
                        <button
                          type="button"
                          onClick={async () => {
                            try { if (navigator.clipboard?.writeText) await navigator.clipboard.writeText(shareText); } catch {}
                            setShareNote('✓ Texto copiado — pégalo en Hellou App.');
                            setTimeout(() => setShareNote(''), 3000);
                            window.open('https://hellou-three.vercel.app/', '_blank', 'noopener,noreferrer');
                          }}
                          style={{
                            background: 'linear-gradient(135deg, #16181F 0%, #090A0E 100%)',
                            color: '#FFFFFF', border: '1px solid rgba(255,255,255,0.18)',
                            padding: '7px 13px', borderRadius: '10px', fontSize: '12px', fontWeight: '800',
                            cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '7px'
                          }}
                        >
                          <img src="./assets/hellou_logo.png" alt="Hellou App" style={{ width: '16px', height: '16px', objectFit: 'contain' }} />
                          <span>Hellou App</span>
                        </button>
                      </>
                    );
                  })()}
                </div>
                {shareNote && <div style={{ fontSize: '11.5px', fontWeight: '800', color: '#15803D', marginTop: '6px' }}>{shareNote}</div>}
              </div>
            </div>
            <div className="sx-calc-card" style={{ position: 'relative' }}>
              <StarburstSticker
                topText="AHORRO"
                mainText="100%"
                subText="PARA TI"
                theme="green"
                size={94}
                rotate={10}
                style={{ position: 'absolute', top: '-20px', right: '6px', zIndex: 8 }}
                onClick={goForm}
                title="¡Ahorra el 100% durante tus primeros 90 días!"
              />
              <small>Te ahorras en 3 meses vs. {compRate}%</small>
              <b>RD$ {Math.round(venta * (compRate / 100) * 3).toLocaleString('es-DO')}</b>
              <span>
                Y en 1 año (combinando 90 días al 0% + 15% después) ahorras aprox.{' '}
                <strong>RD$ {Math.round(venta * (compRate / 100) * 3 + venta * ((compRate - 15) / 100) * 9).toLocaleString('es-DO')}/año</strong>.
              </span>
              <button className="sx-btn big block" onClick={goForm}>Quiero ese ahorro</button>
            </div>
          </div>
        </section>

        {/* PRECIOS */}
        <section id="precios" className="sx-sec">
          <div className="sx-wrap">
            <h2>Claro desde el primer día</h2>
            <p className="sx-sub">Sin letras pequeñas: así funciona el costo.</p>
            <div className="lp-section-sticker-row" style={{ marginBottom: '26px' }}>
              <PriceDropSticker
                label="¡SIN CONTRATOS!"
                sub="0% POR ORDEN"
                rotate={-3}
                onClick={goForm}
              />
              <FlashTagSticker
                icon="🔥"
                title="30% OFF BOLSAS"
                subtitle={<OfferCountdownClock days={6} compact />}
                variant="gold"
                compact
                rotate={3}
                onClick={() => {
                  const msg = encodeURIComponent("¡Hola Listo Patrón! Quiero fabricar bolsas con mi logo y aprovechar la oferta limitada de 30% OFF.");
                  window.open(`https://wa.me/${WA}?text=${msg}`, '_blank');
                }}
              />
            </div>
            <div className="sx-plans">
              <article className="sx-plan hot" style={{ position: 'relative' }}>
                <StarburstSticker
                  topText="¡OFERTA!"
                  mainText="RD$ 0"
                  subText="90 DÍAS"
                  theme="gold"
                  size={92}
                  rotate={11}
                  style={{ position: 'absolute', top: '-18px', right: '8px', zIndex: 8 }}
                  onClick={goForm}
                  title="¡RD$ 0 durante tus primeros 90 días!"
                />
                <span>Promoción de apertura</span>
                <h3>Meses 1 a 3</h3>
                <b>RD$ 0</b>
                <ul><li>✓ 0% por orden</li><li>✓ Caja y comprobantes fiscales</li><li>✓ Motoristas cercanos</li><li>✓ Entrenamiento y montaje del menú</li></ul>
                <button className="sx-btn light block" onClick={goForm}>Empezar gratis</button>
              </article>
              <article className="sx-plan">
                <span>Después de la promo</span>
                <h3>Desde el mes 4</h3>
                <b>15% <small>por orden a domicilio</small></b>
                <ul><li>✓ Solo pagas cuando vendes</li><li>✓ La caja del salón sigue sin costo</li><li>✓ Sin mensualidad fija ni contrato</li><li>✓ Te vas cuando quieras</li></ul>
                <button className="sx-btn block" onClick={goForm}>Reservar mis 90 días</button>
              </article>
            </div>
          </div>
        </section>

        {/* ZONAS */}
        <section className="sx-sec alt">
          <div className="sx-wrap">
            <h2>Llegamos a donde está tu negocio</h2>
            <p className="sx-sub">Arrancamos por las ciudades con más movimiento y seguimos sumando.</p>
            <div className="sx-chips">{['📍 Santo Domingo', '📍 Santo Domingo Este', '📍 Santiago', '📍 Punta Cana', '📍 La Romana', '📍 San Francisco de Macorís', '📍 Puerto Plata', '📍 La Vega', '🚀 ¡Pronto en tu ciudad!'].map((z) => <span key={z}>{z}</span>)}</div>
          </div>
        </section>

        {/* TIPOS DE NEGOCIO */}
        <section className="sx-sec">
          <div className="sx-wrap">
            <h2>Hecho para todo tipo de negocio</h2>
            <p className="sx-sub">Si vendes algo que se pueda llevar a una puerta, aquí tienes espacio.</p>
            <div className="sx-chips">{BUSINESS.map((b) => <span key={b}>{b}</span>)}</div>
          </div>
        </section>

        {/* 3 PASOS + FORMULARIO */}
        <section id="registro" className="sx-sec sx-reg">
          <div className="sx-wrap sx-reg-in">
            <div className="sx-reg-txt">
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '14px' }}>
                <FlashTagSticker
                  icon="🎁"
                  title="OFERTA DE APERTURA"
                  subtitle="Activa hoy tus 90 días gratis"
                  variant="fire"
                  compact
                  rotate={-3}
                  onClick={goForm}
                />
              </div>
              <h2>Súmate a Pedidos Listo</h2>
              <p>Déjanos tus datos y nuestro equipo te escribe hoy mismo. <b>Tus primeros 90 días corren por nuestra cuenta.</b></p>
              <ul className="sx-checks dark"><li>✓ Montamos tu catálogo contigo</li><li>✓ Entrenamiento incluido</li><li>✓ Te vas cuando quieras</li></ul>
            </div>
            <form className="sx-form" onSubmit={submit}>
              {done ? (
                <div className="sx-done">
                  <div>🎉</div><h3>¡Recibido! Ya estás en camino</h3>
                  <p>Te escribiremos al {f.telefono}. Mientras tanto, puedes ir explorando la plataforma.</p>
                  <a className="sx-btn big" href={APP_URL} target="_blank" rel="noreferrer">Entrar a Pedidos Listo</a>
                </div>
              ) : (
                <>
                  <label htmlFor="sx-negocio">Nombre del negocio *</label>
                  <input id="sx-negocio" value={f.negocio} onChange={set('negocio')} placeholder="Ej. Listo Patrón" />
                  <div className="sx-row">
                    <div><label htmlFor="sx-tipo">Tipo</label>
                      <select id="sx-tipo" value={f.tipo} onChange={set('tipo')}>{TYPES.map((t) => <option key={t}>{t}</option>)}</select></div>
                    <div><label htmlFor="sx-suc">Sucursales</label>
                      <select id="sx-suc" value={f.sucursales} onChange={set('sucursales')}>{['1', '2', '3-5', '6+'].map((t) => <option key={t}>{t}</option>)}</select></div>
                  </div>
                  <label htmlFor="sx-ciudad">Ciudad</label>
                  <input id="sx-ciudad" value={f.ciudad} onChange={set('ciudad')} placeholder="Santiago, Santo Domingo…" />
                  <div className="sx-row">
                    <div><label htmlFor="sx-nombre">Tu nombre</label><input id="sx-nombre" value={f.nombre} onChange={set('nombre')} /></div>
                    <div><label htmlFor="sx-tel">Teléfono *</label><input id="sx-tel" inputMode="tel" value={f.telefono} onChange={set('telefono')} placeholder="809-000-0000" /></div>
                  </div>
                  {err && <div className="sx-err">{err}</div>}
                  <button id="sx-submit" className="sx-btn big block" disabled={sending}>{sending ? 'Enviando…' : 'Activar mis 90 días sin costo'}</button>
                  <small>Al enviar aceptas los términos y condiciones de Listo Patrón.</small>
                </>
              )}
            </form>
          </div>
        </section>

        {/* DUDAS */}
        <section id="faq" className="sx-sec">
          <div className="sx-wrap sx-faq">
            <h2>Lo que más nos preguntan</h2>
            {FAQ.map(([q, a], i) => (
              <div key={q} className={`sx-q ${faq === i ? 'open' : ''}`}>
                <button onClick={() => setFaq(faq === i ? -1 : i)}>{q}<span>{faq === i ? '−' : '+'}</span></button>
                <p>{a}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <FloatingOfferStickerDock
        onOpenPartner={goForm}
        onOpenPlans={() => { window.location.href = '/?comprar-plan=1'; }}
        onOpenShop={() => onNavigate ? onNavigate('shop') : (window.location.href = '/?page=shop')}
        onOpenBolsasWhatsApp={() => {
          const msg = encodeURIComponent("¡Hola Listo Patrón! Quiero fabricar bolsas con mi logo y aprovechar la oferta limitada de 30% OFF.");
          window.open(`https://wa.me/${WA}?text=${msg}`, '_blank');
        }}
      />

      <div className={`sx-mbar ${showBar ? 'on' : ''}`}>
        <span><b>90 días gratis</b> para tu local</span>
        <button id="sx-mbar-cta" className="sx-btn light" onClick={goForm}>Unirme</button>
      </div>

      <footer className="sx-foot">
        <div className="sx-wrap sx-foot-grid">
          <div>
            <img src="/pedidos-listo-blanco.png" alt="Pedidos Listo" />
            <p>Caja, órdenes y motoristas para el comercio dominicano. 90 días sin costo.</p>
            <button className="sx-btn light" onClick={goForm}>Unirme sin costo</button>
          </div>
          <div>
            <h4>Plataforma</h4>
            <a href="#pasos">¿Cómo trabajamos?</a>
            <a href="#beneficios">Ventajas</a>
            <a href="#faq">Dudas</a>
            <a href={APP_URL} target="_blank" rel="noreferrer">Entrar a mi local</a>
          </div>
          <div>
            <h4>Comunidad</h4>
            <a href="/" onClick={(e) => { e.preventDefault(); onNavigate?.('home'); }}>Listo Patrón</a>
            <a href={`https://wa.me/${WA}?text=${encodeURIComponent('Hola, quiero ser motorista de Pedidos Listo')}`} target="_blank" rel="noreferrer">Soy motorista 🛵</a>
            <a href={IOS_URL} target="_blank" rel="noreferrer">App Store</a>
            <a href={ANDROID_URL} target="_blank" rel="noreferrer">Google Play</a>
          </div>
          <div>
            <h4>Contacto</h4>
            <a href={`https://wa.me/${WA}`} target="_blank" rel="noreferrer">💬 WhatsApp 809-909-0455</a>
            <a href="mailto:info@listopatron.com.do">✉️ info@listopatron.com.do</a>
            <span>📍 República Dominicana</span>
          </div>
        </div>
        <div className="sx-wrap sx-foot-bottom">
          <span>© {new Date().getFullYear()} Listo Patrón · Hecho en República Dominicana 🇩🇴</span>
          <span>Pagas en 90 días · Sin ataduras</span>
        </div>
      </footer>
    </div>
  );
}

import React from 'react';
import { MiniCardSticker } from './OfferStickers';
import './ServiceCategoryGrid.css';

// Iconos vectoriales duotono de alta precisión (estilo ejecutivo / app moderna)
const CATEGORY_ICONS = {
  mantenimiento: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76Z"
        fill="currentColor"
        fillOpacity="0.16"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="5.5" cy="18.5" r="0.9" fill="currentColor" />
    </svg>
  ),
  limpieza: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 3l1.6 4.4L18 9l-4.4 1.6L12 15l-1.6-4.4L6 9l4.4-1.6L12 3Z"
        fill="currentColor"
        fillOpacity="0.18"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M19 14l.8 2.2L22 17l-2.2.8L19 20l-.8-2.2L16 17l2.2-.8L19 14Z"
        fill="currentColor"
        fillOpacity="0.22"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M5.5 15.5l.6 1.6 1.6.6-1.6.6-.6 1.6-.6-1.6-1.6-.6 1.6-.6.6-1.6Z"
        fill="currentColor"
      />
    </svg>
  ),
  cuidado: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 20c4.5-2.2 7.5-5.3 7.5-9.2 0-2.6-1.8-4.5-4.1-4.5-1.4 0-2.6.7-3.4 1.9-.8-1.2-2-1.9-3.4-1.9-2.3 0-4.1 1.9-4.1 4.5C4.5 14.7 7.5 17.8 12 20Z"
        fill="currentColor"
        fillOpacity="0.16"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12 3v2M17.5 4.5l-1 1.5M6.5 4.5l1 1.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  ),
  eventos: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect
        x="3.5"
        y="5.5"
        width="17"
        height="15"
        rx="3"
        fill="currentColor"
        fillOpacity="0.14"
        stroke="currentColor"
        strokeWidth="1.9"
      />
      <path
        d="M8 3.5v3M16 3.5v3M3.5 10h17"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <path
        d="M12 12.6l.95 1.95 2.15.31-1.55 1.51.37 2.13L12 17.48l-1.92 1.02.37-2.13-1.55-1.51 2.15-.31L12 12.6Z"
        fill="currentColor"
      />
    </svg>
  ),
  personalizado: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect
        x="3.5"
        y="4"
        width="14"
        height="5.5"
        rx="2"
        fill="currentColor"
        fillOpacity="0.18"
        stroke="currentColor"
        strokeWidth="1.9"
      />
      <path
        d="M17.5 6.75h1.5a1.5 1.5 0 0 1 1.5 1.5v1.6a1.8 1.8 0 0 1-1.8 1.8h-6.2a1.5 1.5 0 0 0-1.5 1.5V15"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <rect
        x="9.2"
        y="15"
        width="3.6"
        height="5.8"
        rx="1.4"
        fill="currentColor"
        fillOpacity="0.22"
        stroke="currentColor"
        strokeWidth="1.9"
      />
    </svg>
  ),
  electricista: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M13.2 2.5L4.8 13.2h6.4l-1.2 8.3 8.8-10.7h-6.4l.8-8.3Z"
        fill="currentColor"
        fillOpacity="0.2"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  plomero: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 3.2C12 3.2 6 10.1 6 14.3A6 6 0 0 0 12 20.3a6 6 0 0 0 6-6C18 10.1 12 3.2 12 3.2Z"
        fill="currentColor"
        fillOpacity="0.18"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9.5 14.5a2.6 2.6 0 0 0 2.5 2.6"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
    </svg>
  ),
  motos: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="6.2" cy="16.8" r="3.2" fill="currentColor" fillOpacity="0.16" stroke="currentColor" strokeWidth="1.9" />
      <circle cx="17.8" cy="16.8" r="3.2" fill="currentColor" fillOpacity="0.16" stroke="currentColor" strokeWidth="1.9" />
      <path
        d="M6.2 16.8h4.8l2.8-5.5h3.2M13.2 7.5h3l1.6 9.3M9.5 11.3h4.3M7.5 11.3l2 5.5"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  ninera: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="8.5" r="4.2" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="1.9" />
      <path
        d="M10.4 8.3h.01M13.6 8.3h.01M10.6 10.2c.4.4.9.6 1.4.6s1-.2 1.4-.6"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M5.5 20.2c.6-3.3 3.2-5.4 6.5-5.4s5.9 2.1 6.5 5.4"
        fill="currentColor"
        fillOpacity="0.14"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <path
        d="M12 4.3c0-1 .7-1.7 1.6-1.7"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  ),
  todos: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3.5" y="3.5" width="7" height="7" rx="2" fill="currentColor" fillOpacity="0.28" stroke="currentColor" strokeWidth="1.9" />
      <rect x="13.5" y="3.5" width="7" height="7" rx="2" fill="currentColor" fillOpacity="0.28" stroke="currentColor" strokeWidth="1.9" />
      <rect x="3.5" y="13.5" width="7" height="7" rx="2" fill="currentColor" fillOpacity="0.28" stroke="currentColor" strokeWidth="1.9" />
      <path d="M14 17h6.5M17.5 14l3 3-3 3" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
};

const CATEGORIES = [
  {
    id: 'mantenimiento',
    name: 'Mantenimiento',
    sub: 'Hogar y reparaciones',
    query: 'Mantenimiento',
    color: '#EA580C',
    bg: 'linear-gradient(145deg, #FFF3E8 0%, #FFE1C7 100%)',
    border: 'rgba(234, 88, 12, 0.2)',
    shadow: 'rgba(234, 88, 12, 0.16)',
  },
  {
    id: 'limpieza',
    name: 'Limpieza',
    sub: 'Profunda y express',
    query: 'Limpieza',
    color: '#0284C7',
    bg: 'linear-gradient(145deg, #EFF9FF 0%, #D7F0FF 100%)',
    border: 'rgba(2, 132, 199, 0.2)',
    shadow: 'rgba(2, 132, 199, 0.16)',
    sticker: { text: '🔥 TOP', variant: 'fire', rotate: 8 },
  },
  {
    id: 'cuidado',
    name: 'Cuidado personal',
    sub: 'Belleza y bienestar',
    query: 'Cuidado personal',
    color: '#E11D48',
    bg: 'linear-gradient(145deg, #FFF1F4 0%, #FFE0E8 100%)',
    border: 'rgba(225, 29, 72, 0.2)',
    shadow: 'rgba(225, 29, 72, 0.15)',
  },
  {
    id: 'eventos',
    name: 'Eventos',
    sub: 'Bodas y celebraciones',
    query: 'Eventos',
    color: '#7C3AED',
    bg: 'linear-gradient(145deg, #F5F3FF 0%, #E7E0FF 100%)',
    border: 'rgba(124, 58, 237, 0.2)',
    shadow: 'rgba(124, 58, 237, 0.16)',
  },
  {
    id: 'personalizado',
    name: 'Personalizado',
    sub: 'Pintura y acabados',
    query: 'Personalizado',
    color: '#D97706',
    bg: 'linear-gradient(145deg, #FFFBEB 0%, #FEF0C3 100%)',
    border: 'rgba(217, 119, 6, 0.22)',
    shadow: 'rgba(217, 119, 6, 0.16)',
  },
  {
    id: 'electricista',
    name: 'Electricista',
    sub: 'Instalación 24/7',
    query: 'Electricista',
    color: '#CA8A04',
    bg: 'linear-gradient(145deg, #FEFCE8 0%, #FEF08A 100%)',
    border: 'rgba(202, 138, 4, 0.26)',
    shadow: 'rgba(202, 138, 4, 0.2)',
    sticker: { text: '⚡ RÁPIDO', variant: 'gold', rotate: -7 },
  },
  {
    id: 'plomero',
    name: 'Plomero',
    sub: 'Tuberías y fugas',
    query: 'Plomero',
    color: '#0D9488',
    bg: 'linear-gradient(145deg, #F0FDFA 0%, #CCFBF1 100%)',
    border: 'rgba(13, 148, 136, 0.22)',
    shadow: 'rgba(13, 148, 136, 0.18)',
    sticker: { text: '💥 OFERTA', variant: 'emerald', rotate: 7 },
  },
  {
    id: 'motos',
    name: 'Mec. Motos',
    sub: 'Motos y motores',
    query: 'Mecánica',
    color: '#334155',
    bg: 'linear-gradient(145deg, #F8FAFC 0%, #E2E8F0 100%)',
    border: 'rgba(51, 65, 85, 0.2)',
    shadow: 'rgba(51, 65, 85, 0.15)',
  },
  {
    id: 'ninera',
    name: 'Niñera',
    sub: 'Cuidado verificado',
    query: 'Niñera',
    color: '#EC4899',
    bg: 'linear-gradient(145deg, #FDF2F8 0%, #FCE7F3 100%)',
    border: 'rgba(236, 72, 153, 0.22)',
    shadow: 'rgba(236, 72, 153, 0.16)',
  },
  {
    id: 'todos',
    name: 'Ver todos',
    sub: '20+ especialidades',
    query: '',
    isCta: true,
  },
];

export default function ServiceCategoryGrid({ onSelectCategory }) {
  return (
    <div className="lp-pro-cats-grid">
      {CATEGORIES.map((cat) => {
        const href = cat.query
          ? `https://listopatron.vercel.app/?search=${encodeURIComponent(cat.query)}`
          : 'https://listopatron.vercel.app';

        return (
          <a
            key={cat.id}
            href={href}
            onClick={(e) => {
              e.preventDefault();
              if (onSelectCategory) onSelectCategory(cat.query);
            }}
            className={`lp-pro-cat-card ${cat.isCta ? 'is-cta' : ''}`}
          >
            {cat.sticker && (
              <MiniCardSticker
                text={cat.sticker.text}
                variant={cat.sticker.variant}
                rotate={cat.sticker.rotate}
              />
            )}

            <span
              className="lp-pro-cat-icon-box"
              style={
                cat.isCta
                  ? undefined
                  : {
                      '--cat-bg': cat.bg,
                      '--cat-color': cat.color,
                      '--cat-border': cat.border,
                      '--cat-shadow': cat.shadow,
                    }
              }
            >
              {CATEGORY_ICONS[cat.id]}
            </span>

            <span className="lp-pro-cat-texts">
              <span className="lp-pro-cat-name">{cat.name}</span>
              <span className="lp-pro-cat-sub">{cat.sub}</span>
            </span>
          </a>
        );
      })}
    </div>
  );
}

import React, { useState, useEffect, lazy, Suspense } from 'react'
import LandingPage from './pages/LandingPage'
import { initAnalytics } from './utils/analytics'
import './index.css'
import './premium.css'

const ShopPage = lazy(() => import('./pages/ShopPage'))
const SociosPage = lazy(() => import('./pages/SociosPage'))

export default function App() {
  const [currentPage, setCurrentPage] = useState(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (['/socios', '/unete'].includes(window.location.pathname.replace(/\/$/, '')) || params.get('page') === 'socios') return 'socios';
      if (params.get('page') === 'shop' || window.location.hash.includes('shop')) return 'shop';
    }
    return 'home';
  });

  const handleNavigate = (page) => {
    if (typeof window !== 'undefined') {
      if (page === 'login' || page === 'app' || page === 'pro' || page === 'search' || page === 'mandame' || page === 'booking') {
        window.location.href = 'https://listopatron.vercel.app';
        return;
      }
      if (page === 'home' || page === 'landing') {
        try {
          if (window.history && window.history.pushState) {
            const cleanPath = window.location.pathname.includes('index.html') ? window.location.pathname : '/';
            window.history.pushState({}, '', cleanPath);
          }
        } catch (e) {
          console.warn('Navigation error:', e);
        }
        setCurrentPage('home');
      } else if (page === 'shop') {
        try {
          if (window.history && window.history.pushState) {
            const cleanPath = window.location.pathname.includes('index.html') ? window.location.pathname : '/';
            window.history.pushState({}, '', cleanPath + '?page=shop');
          }
        } catch (e) {
          console.warn('Navigation error:', e);
        }
        setCurrentPage('shop');
      } else {
        setCurrentPage(page);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setCurrentPage(page);
    }
  };

  useEffect(() => {
    initAnalytics();
    const handlePopState = () => {
      const params = new URLSearchParams(window.location.search);
      if (params.get('page') === 'shop' || window.location.hash.includes('shop')) {
        setCurrentPage('shop');
      } else {
        setCurrentPage('home');
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  return (
    <Suspense
      fallback={
        <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#F26000', color: '#FFFFFF', fontFamily: "'Outfit', sans-serif", fontWeight: 800, fontSize: '18px' }}>
          Cargando Listo Patrón…
        </div>
      }
    >
      {currentPage === 'socios' ? (
        <SociosPage onNavigate={(p) => { if (p === 'home') { window.location.href = '/'; } else handleNavigate(p); }} />
      ) : currentPage === 'home' || currentPage === 'landing' ? (
        <LandingPage navigate={handleNavigate} onNavigate={handleNavigate} />
      ) : (
        <ShopPage onNavigate={handleNavigate} navigate={handleNavigate} />
      )}
    </Suspense>
  )
}

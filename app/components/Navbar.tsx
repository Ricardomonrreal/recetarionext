"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const pathname = usePathname();

  const getActiveTab = () => {
    if (pathname === '/' || pathname.startsWith('/busqueda')) return 'home';
    if (pathname.startsWith('/recetario') || pathname.startsWith('/detalle')) return 'recetario';
    if (pathname.startsWith('/crear')) return 'crear';
    if (pathname.startsWith('/perfil')) return 'perfil';
    if (pathname.startsWith('/favoritos')) return 'favoritos';
    return 'home';
  };

  const activeTab = getActiveTab();

  const tabs = [
    {
      id: 'home',
      route: '/',
      label: 'Inicio',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
          <polyline points="9 22 9 12 15 12 15 22"/>
        </svg>
      )
    },
    {
      id: 'recetario',
      route: '/recetario',
      label: 'Recetario',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
          <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
          <path d="M8 7h8"/>
          <path d="M8 11h6"/>
        </svg>
      )
    },
    {
      id: 'crear',
      route: '/crear',
      label: 'Crear',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <line x1="12" y1="5" x2="12" y2="19"/>
          <line x1="5" y1="12" x2="19" y2="12"/>
        </svg>
      )
    },
    {
      id: 'perfil',
      route: '/perfil',
      label: 'Perfil',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
          <circle cx="12" cy="7" r="4"/>
        </svg>
      )
    },
    {
      id: 'favoritos',
      route: '/favoritos',
      label: 'Me gusta',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
        </svg>
      )
    }
  ];

  return (
    <nav className="navbar" id="navbar">
      {tabs.map(tab => (
        <Link 
          key={tab.id}
          href={tab.route} 
          className={`navbar__tab ${activeTab === tab.id ? 'navbar__tab--active' : ''}`}
          id={`nav-${tab.id}`}
        >
          <span className={`navbar__icon ${tab.id === 'crear' ? 'navbar__icon--crear' : ''}`}>
            {tab.icon}
          </span>
          <span className="navbar__label">{tab.label}</span>
        </Link>
      ))}
    </nav>
  );
}

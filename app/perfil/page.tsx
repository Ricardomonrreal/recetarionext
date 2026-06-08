"use client";

import Link from 'next/link';
import { useRecipes } from '../context/RecipesContext';
import Header from '../components/Header';

export default function PerfilPage() {
  const { recipes } = useRecipes();
  const favoritesCount = recipes.filter(r => r.liked).length;

  return (
    <>
      <Header title="Perfil" showSearch={false} />

      <main className="page page--perfil page-animate" id="page-perfil">
        <div className="perfil">
          {/* Avatar y nombre */}
          <div className="perfil__header">
            <div className="perfil__avatar" id="perfil-avatar">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                <circle cx="12" cy="7" r="4"/>
              </svg>
            </div>
            <h2 className="perfil__name">Sofía Pérez</h2>
            <p className="perfil__bio">Amante de los cócteles y preparados</p>
          </div>

          {/* Estadísticas */}
          <div className="perfil__stats" id="perfil-stats">
            <div className="perfil__stat">
              <span className="perfil__stat-number">{recipes.length}</span>
              <span className="perfil__stat-label">Recetas</span>
            </div>
            <div className="perfil__stat-divider"></div>
            <div className="perfil__stat">
              <span className="perfil__stat-number">{favoritesCount}</span>
              <span className="perfil__stat-label">Favoritos</span>
            </div>
            <div className="perfil__stat-divider"></div>
            <div className="perfil__stat">
              <span className="perfil__stat-number">2</span>
              <span className="perfil__stat-label">Categorías</span>
            </div>
          </div>

          {/* Opciones del perfil */}
          <div className="perfil__menu" id="perfil-menu">
            <Link href="/recetario" className="perfil__menu-item">
              <div className="perfil__menu-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
                  <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
                </svg>
              </div>
              <span className="perfil__menu-text">Mis recetas</span>
              <svg className="perfil__menu-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="9 18 15 12 9 6"/>
              </svg>
            </Link>
            
            <Link href="/favoritos" className="perfil__menu-item">
              <div className="perfil__menu-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                </svg>
              </div>
              <span className="perfil__menu-text">Mis favoritos</span>
              <svg className="perfil__menu-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="9 18 15 12 9 6"/>
              </svg>
            </Link>

            <Link href="/crear" className="perfil__menu-item">
              <div className="perfil__menu-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <line x1="12" y1="5" x2="12" y2="19"/>
                  <line x1="5" y1="12" x2="19" y2="12"/>
                </svg>
              </div>
              <span className="perfil__menu-text">Crear receta</span>
              <svg className="perfil__menu-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="9 18 15 12 9 6"/>
              </svg>
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}

"use client";

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRecipes } from '../context/RecipesContext';

export default function BusquedaPage() {
  const { recipes } = useRecipes();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  // Enfocar el input de búsqueda automáticamente al abrir la página
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  const handleClear = () => {
    setQuery('');
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  const filteredRecipes = recipes.filter(recipe => {
    const q = query.toLowerCase().trim();
    if (!q) return true;
    return (
      recipe.name.toLowerCase().includes(q) ||
      recipe.description.toLowerCase().includes(q)
    );
  });

  return (
    <>
      <header className="header header--search" id="search-header">
        <Link href="/" className="header__back" id="btn-search-back">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6"/>
          </svg>
        </Link>
        <div className="search-input-wrapper" id="search-wrapper">
          <svg className="search-input__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8"/>
            <line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <input 
            type="text" 
            className="search-input" 
            id="search-input" 
            placeholder="Buscar recetas..." 
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          {query.length > 0 && (
            <button 
              className="search-input__clear" 
              id="btn-search-clear" 
              onClick={handleClear} 
              aria-label="Limpiar búsqueda"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="18" y1="6" x2="6" y2="18"/>
                <line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            </button>
          )}
        </div>
      </header>

      <main className="page page--busqueda page-animate" id="page-busqueda">
        <div className="search-results" id="search-results">
          {filteredRecipes.length === 0 ? (
            <div className="empty-state" id="empty-search">
              <div className="empty-state__icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <circle cx="11" cy="11" r="8"/>
                  <line x1="21" y1="21" x2="16.65" y2="16.65"/>
                </svg>
              </div>
              <h3 className="empty-state__title">Sin resultados</h3>
              <p className="empty-state__text">Intenta con otro término de búsqueda</p>
            </div>
          ) : (
            filteredRecipes.map(recipe => (
              <Link 
                key={recipe.id} 
                href={`/detalle/${recipe.id}`} 
                className="search-result-item" 
                id={`search-item-${recipe.id}`}
              >
                <img src={recipe.image} alt={recipe.name} className="search-result-item__img" loading="lazy"/>
                <div className="search-result-item__info">
                  <span className="search-result-item__name">{recipe.name}</span>
                </div>
                <svg className="search-result-item__arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polyline points="9 18 15 12 9 6"/>
                </svg>
              </Link>
            ))
          )}
        </div>
      </main>
    </>
  );
}

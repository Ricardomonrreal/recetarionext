"use client";

import React from 'react';
import Link from 'next/link';
import { useRecipes } from '../../context/RecipesContext';

interface DetalleClientProps {
  id: string;
}

export default function DetalleClient({ id }: DetalleClientProps) {
  const { recipes, toggleLike } = useRecipes();

  const recipe = recipes.find(r => r.id === Number(id));

  if (!recipe) {
    return (
      <main className="page page--detalle" id="page-detalle">
        <div className="detalle-empty">
          <p>Receta no encontrada</p>
          <Link href="/recetario" className="btn btn--primary">Volver al recetario</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="page page--detalle page-animate" id="page-detalle">
      <div className="detalle" id={`detalle-${recipe.id}`}>
        {/* Imagen con botón de regresar */}
        <div className="detalle__img-container">
          <img src={recipe.image} alt={recipe.name} className="detalle__img"/>
          <Link href="/recetario" className="detalle__back" id="btn-detalle-back">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6"/>
            </svg>
          </Link>
          <button 
            className={`detalle__like ${recipe.liked ? 'detalle__like--active' : ''}`} 
            id="btn-detalle-like" 
            onClick={() => toggleLike(recipe.id)}
            aria-label="Dar me gusta a la receta"
          >
            <svg viewBox="0 0 24 24" fill={recipe.liked ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
          </button>
        </div>

        {/* Info de la receta */}
        <div className="detalle__content">
          <div className="detalle__header">
            <h1 className="detalle__name">{recipe.name}</h1>
          </div>

          <p className="detalle__description">{recipe.description}</p>

          <div className="detalle__section">
            <h2 className="detalle__section-title">Ingredientes</h2>
            <ul className="detalle__ingredients">
              {recipe.ingredients.map((ing, idx) => (
                <li key={idx} className="detalle__ingredient">
                  <span className="detalle__ingredient-dot"></span>
                  {ing}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
}

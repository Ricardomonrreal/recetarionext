"use client";

import Link from 'next/link';
import { useRecipes } from '../context/RecipesContext';
import Header from '../components/Header';

export default function RecetarioPage() {
  const { recipes, toggleLike } = useRecipes();

  return (
    <>
      <Header title="Preparados" />

      <main className="page page--recetario page-animate" id="page-recetario">
        <div className="recipe-grid" id="recipe-grid">
          {recipes.map(recipe => (
            <Link key={recipe.id} href={`/detalle/${recipe.id}`} className="recipe-card" id={`recipe-card-${recipe.id}`}>
              <div className="recipe-card__img-wrapper">
                <img src={recipe.image} alt={recipe.name} className="recipe-card__img" loading="lazy" />
                <button 
                  className={`recipe-card__like ${recipe.liked ? 'recipe-card__like--active' : ''}`} 
                  id={`like-btn-${recipe.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    toggleLike(recipe.id);
                  }}
                  aria-label="Guardar receta en favoritos"
                >
                  <svg viewBox="0 0 24 24" fill={recipe.liked ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                  </svg>
                </button>
              </div>
              <span className="recipe-card__name">{recipe.name}</span>
            </Link>
          ))}
        </div>
      </main>
    </>
  );
}

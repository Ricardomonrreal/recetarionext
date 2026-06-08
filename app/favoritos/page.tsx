"use client";

import Link from 'next/link';
import { useRecipes } from '../context/RecipesContext';
import Header from '../components/Header';

export default function FavoritosPage() {
  const { recipes } = useRecipes();
  const favorites = recipes.filter(r => r.liked);

  const emptyState = (
    <div className="empty-state" id="empty-favorites">
      <div className="empty-state__icon">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
        </svg>
      </div>
      <h3 className="empty-state__title">Sin favoritos aún</h3>
      <p className="empty-state__text">Marca recetas como favoritas 🤍 para guardarlas aquí</p>
      <Link href="/recetario" className="btn btn--primary">Explorar recetas</Link>
    </div>
  );

  const grid = (
    <div className="recipe-grid" id="favorites-grid">
      {favorites.map(recipe => (
        <Link key={recipe.id} href={`/detalle/${recipe.id}`} className="recipe-card" id={`fav-card-${recipe.id}`}>
          <div className="recipe-card__img-wrapper">
            <img src={recipe.image} alt={recipe.name} className="recipe-card__img" loading="lazy"/>
            <span className="recipe-card__like recipe-card__like--active">
              <svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
              </svg>
            </span>
          </div>
          <span className="recipe-card__name">{recipe.name}</span>
        </Link>
      ))}
    </div>
  );

  return (
    <>
      <Header title="Me gusta" showSearch={true} showBack={false} />

      <main className="page page--favoritos page-animate" id="page-favoritos">
        {favorites.length === 0 ? emptyState : grid}
      </main>
    </>
  );
}

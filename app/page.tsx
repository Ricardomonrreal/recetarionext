"use client";

import Link from 'next/link';
import { useRecipes } from './context/RecipesContext';
import Header from './components/Header';

export default function Home() {
  const { recipes } = useRecipes();

  // Obtenemos recetas destacadas y recientes
  const popular = recipes.slice(0, 4);
  const recent = recipes.slice(2, 6);

  return (
    <>
      <Header title="Inicio" />

      <main className="page page--home page-animate" id="page-home">
        {/* Hero de bienvenida */}
        <section className="home-hero" id="home-hero">
          <div className="home-hero__content">
            <h2 className="home-hero__greeting">¡Hola!</h2>
            <p className="home-hero__subtitle">¿Qué vamos a preparar hoy?</p>
          </div>
        </section>

        {/* Recetas populares */}
        <section className="home-section" id="section-popular">
          <div className="home-section__header">
            <h3 className="home-section__title">Populares</h3>
            <Link href="/recetario" className="home-section__link">Ver todo</Link>
          </div>
          <div className="home-carousel" id="carousel-popular">
            {popular.map(recipe => (
              <Link key={recipe.id} href={`/detalle/${recipe.id}`} className="home-card" id={`home-card-${recipe.id}`}>
                <div className="home-card__img-wrapper">
                  <img src={recipe.image} alt={recipe.name} className="home-card__img" loading="lazy" />
                </div>
                <div className="home-card__info">
                  <span className="home-card__name">{recipe.name}</span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Recetas recientes */}
        <section className="home-section" id="section-recent">
          <div className="home-section__header">
            <h3 className="home-section__title">Recientes</h3>
            <Link href="/recetario" className="home-section__link">Ver todo</Link>
          </div>
          <div className="home-list" id="list-recent">
            {recent.map(recipe => (
              <Link key={recipe.id} href={`/detalle/${recipe.id}`} className="home-list-item" id={`home-list-${recipe.id}`}>
                <img src={recipe.image} alt={recipe.name} className="home-list-item__img" loading="lazy" />
                <div className="home-list-item__info">
                  <span className="home-list-item__name">{recipe.name}</span>
                  <span className="home-list-item__desc">
                    {recipe.description.substring(0, 60)}...
                  </span>
                </div>
                <svg className="home-list-item__arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="9 18 15 12 9 6"/>
                </svg>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}

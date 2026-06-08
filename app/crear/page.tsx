"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useRecipes } from '../context/RecipesContext';
import Header from '../components/Header';

export default function CrearPage() {
  const { addRecipe } = useRecipes();
  const router = useRouter();

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [ingredients, setIngredients] = useState<string[]>(['']);
  
  // Estados para manejar el Toast animado
  const [toast, setToast] = useState<string | null>(null);
  const [showToastClass, setShowToastClass] = useState(false);

  const handleAddIngredient = () => {
    setIngredients(prev => [...prev, '']);
  };

  const handleIngredientChange = (index: number, value: string) => {
    setIngredients(prev => {
      const updated = [...prev];
      updated[index] = value;
      return updated;
    });
  };

  const handleRemoveIngredient = (index: number) => {
    setIngredients(prev => prev.filter((_, idx) => idx !== index));
  };

  const showToast = (message: string) => {
    setToast(message);
    setTimeout(() => {
      setShowToastClass(true);
    }, 50);

    setTimeout(() => {
      setShowToastClass(false);
      setTimeout(() => {
        setToast(null);
      }, 300);
    }, 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const trimmedName = name.trim();
    const trimmedDesc = description.trim();
    const filteredIngredients = ingredients
      .map(ing => ing.trim())
      .filter(ing => ing.length > 0);

    if (!trimmedName || !trimmedDesc || filteredIngredients.length === 0) {
      showToast('Completa todos los campos');
      return;
    }

    addRecipe({
      name: trimmedName,
      description: trimmedDesc,
      ingredients: filteredIngredients
    });

    showToast('¡Receta guardada!');

    setTimeout(() => {
      router.push('/recetario');
    }, 1000);
  };

  return (
    <>
      <Header title="Nueva Receta" showSearch={false} />

      <main className="page page--crear page-animate" id="page-crear">
        <form className="crear-form" id="crear-form" onSubmit={handleSubmit}>
          {/* Imagen placeholder */}
          <div className="crear-form__img-upload" id="crear-img-upload">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
              <circle cx="8.5" cy="8.5" r="1.5"/>
              <polyline points="21 15 16 10 5 21"/>
            </svg>
            <span>Agregar foto</span>
          </div>

          {/* Nombre */}
          <div className="crear-form__group">
            <label className="crear-form__label" htmlFor="recipe-name">Nombre de la receta</label>
            <input 
              type="text" 
              className="crear-form__input" 
              id="recipe-name" 
              placeholder="Ej: Mojito de fresa" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          {/* Descripción */}
          <div className="crear-form__group">
            <label className="crear-form__label" htmlFor="recipe-desc">Descripción</label>
            <textarea 
              className="crear-form__textarea" 
              id="recipe-desc" 
              rows={3} 
              placeholder="Describe tu preparado..." 
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            ></textarea>
          </div>

          {/* Ingredientes */}
          <div className="crear-form__group">
            <label className="crear-form__label">Ingredientes</label>
            <div className="crear-form__ingredients" id="ingredients-list">
              {ingredients.map((ingredient, idx) => (
                <div key={idx} className="crear-form__ingredient-row">
                  <input 
                    type="text" 
                    className="crear-form__input crear-form__input--ing" 
                    placeholder="Ej: Ron (2 oz)" 
                    value={ingredient}
                    onChange={(e) => handleIngredientChange(idx, e.target.value)}
                    required={idx === 0}
                  />
                  <button 
                    type="button" 
                    className="crear-form__remove-btn" 
                    onClick={() => handleRemoveIngredient(idx)}
                    disabled={ingredients.length <= 1}
                    aria-label="Eliminar ingrediente"
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <line x1="18" y1="6" x2="6" y2="18"/>
                      <line x1="6" y1="6" x2="18" y2="18"/>
                    </svg>
                  </button>
                </div>
              ))}
            </div>
            <button 
              type="button" 
              className="crear-form__add-ing" 
              id="btn-add-ingredient"
              onClick={handleAddIngredient}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="12" y1="5" x2="12" y2="19"/>
                <line x1="5" y1="12" x2="19" y2="12"/>
              </svg>
              Agregar ingrediente
            </button>
          </div>

          {/* Botón guardar */}
          <button type="submit" className="btn btn--primary btn--full" id="btn-save-recipe">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/>
              <polyline points="17 21 17 13 7 13 7 21"/>
              <polyline points="7 3 7 8 15 8"/>
            </svg>
            Guardar receta
          </button>
        </form>

        {/* Toast Notificación */}
        {toast && (
          <div className={`toast ${showToastClass ? 'toast--show' : ''}`}>
            {toast}
          </div>
        )}
      </main>
    </>
  );
}

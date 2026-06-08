"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';

export interface Recipe {
  id: number;
  name: string;
  image: string;
  description: string;
  ingredients: string[];
  category?: string;
  liked: boolean;
}

const defaultRecipes: Recipe[] = [
  {
    id: 1,
    name: 'Cuba',
    image: '/images/cuba.png',
    description: 'Preparado clásico con ron y un poquito de Coca-Cola.',
    ingredients: [
      'Ron (3 oz)',
      'Coca-Cola (500 ml)',
      'Hielo al gusto',
      'Limón (1 rodaja)'
    ],
    liked: false
  },
  {
    id: 2,
    name: 'Mangonada con Bacardi',
    image: '/images/mangonada.png',
    description: 'Agrega aquí una descripción de la receta.',
    ingredients: [
      'Bacardi Blanca (2 oz)',
      'Mango (1 taza, en trozos)',
      'Chamoy (2 cdas)',
      'Chile en polvo',
      'Hielo (1 taza)',
      'Limón (jugo de 1)'
    ],
    category: 'Preparados',
    liked: false
  },
  {
    id: 3,
    name: 'Mojito',
    image: '/images/mojito.png',
    description: 'Agrega aquí una descripción de la receta.',
    ingredients: [
      'Ron blanco (2 oz)',
      'Hierbabuena (8-10 hojas)',
      'Limón (jugo de 1)',
      'Azúcar (2 cditas)',
      'Agua mineral (al gusto)',
      'Hielo picado'
    ],
    liked: false
  },
  {
    id: 4,
    name: 'Piña Colada',
    image: '/images/pina_colada.png',
    description: 'Agrega aquí una descripción de la receta.',
    ingredients: [
      'Ron blanco (2 oz)',
      'Crema de coco (2 oz)',
      'Jugo de piña (4 oz)',
      'Hielo (1 taza)',
      'Piña (1 rodaja, para decorar)',
      'Cereza marrasquino',
      'Leche Carnation (un montón)'
    ],
    category: 'Cócteles',
    liked: false
  },
  {
    id: 5,
    name: 'Tequila Sunrise',
    image: '/images/tequila_sunrise.png',
    description: 'Agrega aquí una descripción de la receta.',
    ingredients: [
      'Tequila (2 oz)',
      'Jugo de naranja (4 oz)',
      'Granadina (1 oz)',
      'Hielo al gusto',
      'Naranja (1 rodaja)',
      'Cereza marrasquino'
    ],
    category: 'Cócteles',
    liked: false
  },
  {
    id: 6,
    name: 'Margarita',
    image: '/images/margarita.png',
    description: 'Agrega aquí una descripción de la receta.',
    ingredients: [
      'Tequila (2 oz)',
      'Triple sec (1 oz)',
      'Limón (jugo de 2)',
      'Sal (para escarchar)',
      'Hielo (1 taza)'
    ],
    category: 'Cócteles',
    liked: false
  }
];

interface RecipesContextType {
  recipes: Recipe[];
  toggleLike: (id: number) => void;
  addRecipe: (recipe: { name: string; description: string; ingredients: string[]; image?: string }) => Recipe;
  mounted: boolean;
}

const RecipesContext = createContext<RecipesContextType | undefined>(undefined);

export function RecipesProvider({ children }: { children: React.ReactNode }) {
  const [recipes, setRecipes] = useState<Recipe[]>(defaultRecipes);
  const [mounted, setMounted] = useState(false);

  const STORAGE_KEY = 'recetario_recipes';
  const CUSTOM_KEY = 'recetario_custom';

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    const custom = localStorage.getItem(CUSTOM_KEY);

    let baseRecipes = saved ? JSON.parse(saved) : [...defaultRecipes];
    let customRecipes = custom ? JSON.parse(custom) : [];

    setRecipes([...baseRecipes, ...customRecipes]);
    setMounted(true);
  }, []);

  const toggleLike = (id: number) => {
    const saved = localStorage.getItem(STORAGE_KEY);
    let baseRecipes: Recipe[] = saved ? JSON.parse(saved) : [...defaultRecipes];

    const custom = localStorage.getItem(CUSTOM_KEY);
    let customRecipes: Recipe[] = custom ? JSON.parse(custom) : [];

    // Buscar en base
    const idx = baseRecipes.findIndex(r => r.id === id);
    if (idx !== -1) {
      baseRecipes[idx].liked = !baseRecipes[idx].liked;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(baseRecipes));
    } else {
      // Buscar en custom
      const cidx = customRecipes.findIndex(r => r.id === id);
      if (cidx !== -1) {
        customRecipes[cidx].liked = !customRecipes[cidx].liked;
        localStorage.setItem(CUSTOM_KEY, JSON.stringify(customRecipes));
      }
    }

    // Actualizar estado local reactivo
    setRecipes(prev =>
      prev.map(r => (r.id === id ? { ...r, liked: !r.liked } : r))
    );
  };

  const addRecipe = (recipeData: { name: string; description: string; ingredients: string[]; image?: string }) => {
    const custom = localStorage.getItem(CUSTOM_KEY);
    let customRecipes: Recipe[] = custom ? JSON.parse(custom) : [];

    // Calcular ID máximo global
    const maxId = recipes.reduce((max, r) => Math.max(max, r.id), 0);
    const newRecipe: Recipe = {
      id: maxId + 1,
      name: recipeData.name,
      image: recipeData.image || '/images/cuba.png', // Fallback a cuba.png si no hay imagen
      description: recipeData.description,
      ingredients: recipeData.ingredients,
      liked: false,
    };

    customRecipes.push(newRecipe);
    localStorage.setItem(CUSTOM_KEY, JSON.stringify(customRecipes));

    setRecipes(prev => [...prev, newRecipe]);
    return newRecipe;
  };

  return (
    <RecipesContext.Provider value={{ recipes, toggleLike, addRecipe, mounted }}>
      {children}
    </RecipesContext.Provider>
  );
}

export function useRecipes() {
  const context = useContext(RecipesContext);
  if (!context) {
    throw new Error('useRecipes must be used within a RecipesProvider');
  }
  return context;
}

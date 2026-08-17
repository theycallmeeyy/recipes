import { recipes as staticRecipes } from './recipes';

const fallbackImage = 'https://images.unsplash.com/photo-1541832676-9b763b0239ab?w=800&auto=format&fit=crop';

export function normalizeRecipe(recipe = {}) {
  const safeRecipe = recipe || {};
  const category = safeRecipe.category || 'Main Dishes';
  const region = safeRecipe.region || 'Nationwide';
  const difficulty = safeRecipe.difficulty || 'Easy';
  const tags = Array.isArray(safeRecipe.tags) ? safeRecipe.tags : [];

  return {
    ...safeRecipe,
    id: safeRecipe.id || safeRecipe.slug || `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    slug: safeRecipe.slug || safeRecipe.name?.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') || 'recipe',
    category,
    region,
    difficulty,
    image: safeRecipe.image || fallbackImage,
    ingredients: Array.isArray(safeRecipe.ingredients) ? safeRecipe.ingredients : [],
    instructions: Array.isArray(safeRecipe.instructions) ? safeRecipe.instructions : [],
    tags: Array.from(new Set([...tags, category, region, difficulty].filter(Boolean)))
  };
}

export function getRecipeCatalog(customRecipes = []) {
  return [...staticRecipes.map(normalizeRecipe), ...customRecipes.map(normalizeRecipe)];
}

export function searchRecipes(recipes, query = '') {
  const normalizedQuery = query.trim().toLowerCase();

  if (!normalizedQuery) {
    return recipes;
  }

  return recipes.filter((recipe) => {
    const searchableText = [
      recipe.name,
      recipe.description,
      recipe.category,
      recipe.region,
      recipe.subRegion,
      ...(Array.isArray(recipe.tags) ? recipe.tags : []),
      ...(Array.isArray(recipe.ingredients) ? recipe.ingredients.map((ingredient) => ingredient.name) : [])
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase();

    return searchableText.includes(normalizedQuery);
  });
}

export function getCategoryCounts(recipes = []) {
  return recipes.reduce((acc, recipe) => {
    const category = recipe.category || 'Uncategorized';
    acc[category] = (acc[category] || 0) + 1;
    return acc;
  }, {});
}

export const recipeCatalog = staticRecipes.map(normalizeRecipe);

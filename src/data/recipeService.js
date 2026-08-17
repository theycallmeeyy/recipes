import { recipes as staticRecipes } from './recipes';

const fallbackImage = 'https://images.unsplash.com/photo-1541832676-9b763b0239ab?w=800&auto=format&fit=crop';

function normalizeString(value, fallback = '') {
  if (typeof value === 'string') {
    const trimmed = value.trim();
    return trimmed || fallback;
  }

  if (typeof value === 'number') {
    return String(value);
  }

  return fallback;
}

function slugifyRecipeText(value, fallback = 'recipe') {
  const cleaned = normalizeString(value, fallback)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

  return cleaned || fallback;
}

function createStableHash(value = '') {
  let hash = 0;

  for (const character of String(value)) {
    hash = (hash * 31 + character.charCodeAt(0)) >>> 0;
  }

  return hash.toString(36);
}

export function buildRecipeId(recipe = {}) {
  if (!recipe || typeof recipe !== 'object') {
    return 'recipe';
  }

  const explicitId = normalizeString(recipe.id);
  if (explicitId) {
    return explicitId;
  }

  const slug = normalizeString(recipe.slug) || slugifyRecipeText(recipe.name, 'recipe');
  const seed = [recipe.name, recipe.category, recipe.region, recipe.subRegion]
    .filter((value) => typeof value === 'string' && value.trim())
    .join('-');

  return `${slug}-${createStableHash(seed || slug)}`.replace(/-+/g, '-').replace(/^-|-$/g, '');
}

export function normalizeRecipe(recipe = {}) {
  const safeRecipe = recipe && typeof recipe === 'object' ? recipe : {};
  const category = normalizeString(safeRecipe.category, 'Main Dishes');
  const region = normalizeString(safeRecipe.region, 'Nationwide');
  const difficulty = normalizeString(safeRecipe.difficulty, 'Easy');
  const tags = Array.isArray(safeRecipe.tags)
    ? safeRecipe.tags
        .filter((tag) => typeof tag === 'string' && tag.trim())
        .map((tag) => tag.trim())
    : [];

  const normalizedIngredients = Array.isArray(safeRecipe.ingredients)
    ? safeRecipe.ingredients.filter((ingredient) => ingredient && typeof ingredient === 'object')
    : [];

  const normalizedInstructions = Array.isArray(safeRecipe.instructions)
    ? safeRecipe.instructions.filter((step) => typeof step === 'string' && step.trim())
    : [];

  const slug = normalizeString(safeRecipe.slug) || slugifyRecipeText(safeRecipe.name, 'recipe');

  return {
    ...safeRecipe,
    id: buildRecipeId(safeRecipe),
    slug,
    category,
    region,
    difficulty,
    image: normalizeString(safeRecipe.image, fallbackImage),
    ingredients: normalizedIngredients,
    instructions: normalizedInstructions,
    tags: Array.from(new Set([...tags, category, region, difficulty].filter(Boolean)))
  };
}

export function getRecipeCatalog(customRecipes = []) {
  const validCustomRecipes = Array.isArray(customRecipes) ? customRecipes : [];
  const validStaticRecipes = Array.isArray(staticRecipes) ? staticRecipes : [];
  return [...validStaticRecipes.map(normalizeRecipe), ...validCustomRecipes.map(normalizeRecipe)];
}

export function searchRecipes(recipes, query = '') {
  const safeRecipes = Array.isArray(recipes) ? recipes : [];
  const normalizedQuery = normalizeString(query).toLowerCase();

  if (!normalizedQuery) {
    return safeRecipes;
  }

  return safeRecipes.filter((recipe) => {
    if (!recipe || typeof recipe !== 'object') {
      return false;
    }

    const searchableText = [
      recipe.name,
      recipe.description,
      recipe.category,
      recipe.region,
      recipe.subRegion,
      ...(Array.isArray(recipe.tags) ? recipe.tags : []),
      ...(Array.isArray(recipe.ingredients)
        ? recipe.ingredients.map((ingredient) => {
            if (!ingredient || typeof ingredient !== 'object') {
              return '';
            }

            return [ingredient.name, ingredient.amount, ingredient.unit, ingredient.substitute]
              .filter((value) => typeof value === 'string' || typeof value === 'number')
              .map((value) => String(value))
              .join(' ');
          })
        : [])
    ]
      .filter((value) => typeof value === 'string' || typeof value === 'number')
      .map((value) => String(value).trim().toLowerCase())
      .filter(Boolean)
      .join(' ');

    return searchableText.includes(normalizedQuery);
  });
}

export function getCategoryCounts(recipes = []) {
  const safeRecipes = Array.isArray(recipes) ? recipes : [];

  return safeRecipes.reduce((acc, recipe) => {
    const category = recipe && typeof recipe === 'object' ? normalizeString(recipe.category, 'Uncategorized') : 'Uncategorized';
    acc[category] = (acc[category] || 0) + 1;
    return acc;
  }, {});
}

export const recipeCatalog = getRecipeCatalog();

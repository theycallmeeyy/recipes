import { createClient } from '@supabase/supabase-js';
import { buildRecipeId } from '../data/recipeService';

// Browser/client-side integration must only use the Supabase publishable anon key.
// Never bundle the service-role/secret key into Vite frontend code or VITE_* vars.
export function isSupabaseEnabled() {
  const url = import.meta.env.VITE_SUPABASE_URL;
  const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
  const enabled = import.meta.env.VITE_ENABLE_SUPABASE === 'true';

  return Boolean(enabled && url && anonKey);
}

export function getSupabaseClient() {
  const url = import.meta.env.VITE_SUPABASE_URL;
  const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

  if (!url || !anonKey) {
    return null;
  }

  return createClient(url, anonKey, {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true
    }
  });
}

export function normalizeSupabaseRecipe(row) {
  if (!row) {
    return null;
  }

  const ingredientRows = Array.isArray(row.recipe_ingredients)
    ? row.recipe_ingredients
    : Array.isArray(row.ingredients)
      ? row.ingredients
      : [];

  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    description: row.description,
    category: row.category || 'Main Dishes',
    region: row.region || 'Nationwide',
    subRegion: row.sub_region || undefined,
    prepTime: row.prep_time || 0,
    cookTime: row.cook_time || 0,
    totalTime: (row.prep_time || 0) + (row.cook_time || 0),
    servings: row.servings || 4,
    difficulty: row.difficulty || 'Easy',
    image: row.image_url || 'https://images.unsplash.com/photo-1541832676-9b763b0239ab?w=800&auto=format&fit=crop',
    tags: Array.isArray(row.tags) ? row.tags : [],
    ingredients: ingredientRows.map((ingredient) => ({
      name: ingredient.name,
      amount: ingredient.amount ?? null,
      unit: ingredient.unit ?? '',
      substitute: ingredient.substitute ?? ''
    })),
    instructions: Array.isArray(row.instructions) ? row.instructions : [],
    createdBy: row.created_by || 'supabase-admin'
  };
}

export async function fetchRecipesFromSupabase() {
  const supabase = getSupabaseClient();
  if (!supabase || !isSupabaseEnabled()) {
    return [];
  }

  const { data, error } = await supabase
    .from('recipes')
    .select('*, recipe_ingredients(*)')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Failed to fetch recipes from Supabase', error);
    return [];
  }

  return (data || []).map((row) => normalizeSupabaseRecipe(row));
}

export async function saveRecipeToSupabase(recipe) {
  const supabase = getSupabaseClient();
  if (!supabase || !isSupabaseEnabled()) {
    return null;
  }

  const normalizedRecipe = {
    id: buildRecipeId(recipe),
    slug: recipe.slug || recipe.name?.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') || 'recipe',
    name: recipe.name,
    description: recipe.description,
    category: recipe.category || 'Main Dishes',
    region: recipe.region || 'Nationwide',
    sub_region: recipe.subRegion || null,
    prep_time: recipe.prepTime || 0,
    cook_time: recipe.cookTime || 0,
    servings: recipe.servings || 4,
    difficulty: recipe.difficulty || 'Easy',
    image_url: recipe.image || null,
    tags: Array.isArray(recipe.tags) ? recipe.tags : [],
    instructions: Array.isArray(recipe.instructions) ? recipe.instructions : [],
    created_by: recipe.createdBy || (await supabase.auth.getUser()).data.user?.id || null
  };

  const { data: recipeRow, error: recipeError } = await supabase
    .from('recipes')
    .upsert(normalizedRecipe, { onConflict: 'id' })
    .select()
    .single();

  if (recipeError) {
    console.error('Failed to save recipe to Supabase', recipeError);
    return null;
  }

  const ingredients = Array.isArray(recipe.ingredients) ? recipe.ingredients : [];
  if (ingredients.length > 0) {
    await supabase.from('recipe_ingredients').delete().eq('recipe_id', recipeRow.id);

    const ingredientRows = ingredients.map((ingredient) => ({
      recipe_id: recipeRow.id,
      name: ingredient.name,
      amount: ingredient.amount ?? null,
      unit: ingredient.unit ?? null,
      substitute: ingredient.substitute ?? null
    }));

    const { error: ingredientsError } = await supabase.from('recipe_ingredients').insert(ingredientRows);
    if (ingredientsError) {
      console.error('Failed to save recipe ingredients to Supabase', ingredientsError);
    }
  }

  return normalizeSupabaseRecipe(recipeRow);
}

export async function deleteRecipeFromSupabase(recipeId) {
  const supabase = getSupabaseClient();
  if (!supabase || !isSupabaseEnabled()) {
    return false;
  }

  const { error } = await supabase.from('recipes').delete().eq('id', recipeId);
  if (error) {
    console.error('Failed to delete recipe from Supabase', error);
    return false;
  }

  return true;
}

export async function fetchProfileFromSupabase(userId) {
  const supabase = getSupabaseClient();
  if (!supabase || !isSupabaseEnabled()) {
    return null;
  }

  const { data, error } = await supabase.from('profiles').select('*').eq('id', userId).single();
  if (error) {
    console.error('Failed to fetch profile from Supabase', error);
    return null;
  }

  return data;
}

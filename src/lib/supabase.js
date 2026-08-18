import { createClient } from '@supabase/supabase-js';
import { recipes as staticRecipes } from '../data/recipes';

const resolveSupabaseEnvValue = (...candidates) => {
  for (const candidate of candidates) {
    if (typeof candidate === 'string' && candidate.trim()) {
      return candidate.trim();
    }
  }
  return '';
};

const supabaseUrl = resolveSupabaseEnvValue(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.SUPABASE_URL,
  typeof window !== 'undefined' ? window.__SUPABASE_URL__ : ''
);

const supabaseAnonKey = resolveSupabaseEnvValue(
  import.meta.env.VITE_SUPABASE_ANON_KEY,
  import.meta.env.SUPABASE_ANON_KEY,
  typeof window !== 'undefined' ? window.__SUPABASE_ANON_KEY__ : ''
);

export const supabase = supabaseUrl && supabaseAnonKey
  ? createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true
      }
    })
  : null;

export const FALLBACK_RECIPE_IMAGE = 'https://images.unsplash.com/photo-1547592180-85f173990554?w=800&auto=format&fit=crop';

const resolveTableName = async (tableNames) => {
  if (!supabase) return tableNames[0];

  for (const tableName of tableNames) {
    try {
      const { error } = await supabase.from(tableName).select('id').limit(1);
      if (!error) return tableName;

      const errorCode = String(error?.code || '').toUpperCase();
      const errorMessage = String(error?.message || '').toLowerCase();
      const isMissingTable = errorCode === 'PGRST205' || errorCode === '42P01' || errorMessage.includes('does not exist') || errorMessage.includes('could not find the table');

      if (isMissingTable) continue;

      return tableName;
    } catch (error) {
      const message = String(error?.message || '').toLowerCase();
      if (message.includes('does not exist') || message.includes('could not find the table')) continue;
      return tableNames[0];
    }
  }

  return tableNames[0];
};

const normalizeIngredient = (ingredient) => {
  if (!ingredient) return { name: 'Ingredient', amount: null, unit: '' };

  if (typeof ingredient === 'string') {
    return { name: ingredient, amount: null, unit: '' };
  }

  return {
    name: ingredient.name || 'Ingredient',
    amount: ingredient.amount ?? null,
    unit: ingredient.unit || '',
    substitute: ingredient.substitute || ''
  };
};

const normalizeRecipe = (recipe) => {
  const categoryName = recipe.category?.name || recipe.category || 'Uncategorized';
  const regionName = recipe.region?.name || recipe.region || 'Nationwide';

  return {
    id: recipe.id,
    name: recipe.name || 'Untitled Recipe',
    slug: recipe.slug || recipe.name?.toLowerCase().replace(/[^a-z0-9]+/g, '-') || recipe.id,
    description: recipe.description || 'No description available yet.',
    category: categoryName,
    region: regionName,
    subRegion: recipe.sub_region || recipe.subRegion || null,
    prepTime: Number(recipe.prep_time ?? recipe.prepTime ?? 0),
    cookTime: Number(recipe.cook_time ?? recipe.cookTime ?? 0),
    totalTime: Number(recipe.total_time ?? recipe.totalTime ?? (Number(recipe.prep_time ?? recipe.prepTime ?? 0) + Number(recipe.cook_time ?? recipe.cookTime ?? 0))),
    servings: Number(recipe.servings ?? 2),
    difficulty: recipe.difficulty || 'Easy',
    ingredients: Array.isArray(recipe.ingredients) ? recipe.ingredients.map(normalizeIngredient) : [],
    instructions: Array.isArray(recipe.instructions) ? recipe.instructions.filter(Boolean) : [],
    image: recipe.image || FALLBACK_RECIPE_IMAGE,
    tags: Array.isArray(recipe.tags) ? recipe.tags : [],
    culturalBackground: recipe.cultural_background || recipe.culturalBackground || 'No cultural background added yet.',
    variations: Array.isArray(recipe.variations) ? recipe.variations : [],
    source: recipe.source || 'Recipe archive',
    // New user fields
    authorId: recipe.author_id,
    sourceType: recipe.source_type || 'system',
    status: recipe.status || 'published',
    publishedAt: recipe.published_at,
    createdAt: recipe.created_at,
    updatedAt: recipe.updated_at
  };
};

export const fetchRecipeCatalog = async () => {
  if (!supabase) {
    return {
      recipes: staticRecipes,
      categories: [...new Set(staticRecipes.map((recipe) => recipe.category))],
      regions: [...new Set(staticRecipes.map((recipe) => recipe.region))],
      source: 'fallback'
    };
  }

  try {
    const recipeTable = await resolveTableName(['recipes', 'recipe']);

    // Fetch all published system recipes and published user recipes
    const { data, error } = await supabase
      .from(recipeTable)
      .select(`
        *,
        category:category_id(name, slug),
        region:region_id(name, slug),
        author:author_id(display_name)
      `)
      .eq('status', 'published')
      .order('name', { ascending: true });

    if (error) throw error;

    const recipes = (data || []).map(normalizeRecipe);

    return {
      recipes,
      categories: [...new Set(recipes.map((recipe) => recipe.category))],
      regions: [...new Set(recipes.map((recipe) => recipe.region))],
      source: 'supabase'
    };
  } catch (error) {
    console.error('Supabase recipe load failed, falling back to local data.', error);

    return {
      recipes: staticRecipes,
      categories: [...new Set(staticRecipes.map((recipe) => recipe.category))],
      regions: [...new Set(staticRecipes.map((recipe) => recipe.region))],
      source: 'fallback'
    };
  }
};

// Fetch community recipes (user-created, published)
export const fetchCommunityRecipes = async () => {
  if (!supabase) return [];

  try {
    const recipeTable = await resolveTableName(['recipes', 'recipe']);

    const { data, error } = await supabase
      .from(recipeTable)
      .select(`
        *,
        category:category_id(name, slug),
        region:region_id(name, slug),
        author:author_id(display_name)
      `)
      .eq('source_type', 'user')
      .eq('status', 'published')
      .order('published_at', { ascending: false });

    if (error) throw error;
    return (data || []).map(normalizeRecipe);
  } catch (error) {
    console.error('Failed to fetch community recipes:', error);
    return [];
  }
};

// Fetch current user's own recipes (all statuses)
export const fetchUserRecipes = async (userId) => {
  if (!supabase || !userId) return [];

  try {
    const recipeTable = await resolveTableName(['recipes', 'recipe']);

    const { data, error } = await supabase
      .from(recipeTable)
      .select(`
        *,
        category:category_id(name, slug),
        region:region_id(name, slug)
      `)
      .eq('author_id', userId)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return (data || []).map(normalizeRecipe);
  } catch (error) {
    console.error('Failed to fetch user recipes:', error);
    return [];
  }
};

// Get current user session
export const getCurrentUser = async () => {
  if (!supabase) return null;

  try {
    const { data: { user }, error } = await supabase.auth.getUser();
    if (error) throw error;
    return user;
  } catch (error) {
    console.error('Failed to get current user:', error);
    return null;
  }
};

// Get user session and profile
export const getUserSession = async () => {
  if (!supabase) return null;

  try {
    const { data: { session }, error } = await supabase.auth.getSession();
    if (error) throw error;
    return session;
  } catch (error) {
    console.error('Failed to get session:', error);
    return null;
  }
};

// Get user profile
export const getUserProfile = async (userId) => {
  if (!supabase || !userId) return null;

  try {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single();

    if (error && error.code !== 'PGRST116') throw error; // PGRST116 = no rows
    return data;
  } catch (error) {
    console.error('Failed to fetch profile:', error);
    return null;
  }
};

// Update user profile
export const updateUserProfile = async (userId, updates) => {
  if (!supabase || !userId) throw new Error('No user ID provided');

  try {
    const { data, error } = await supabase
      .from('profiles')
      .update(updates)
      .eq('id', userId)
      .select()
      .single();

    if (error) throw error;
    return data;
  } catch (error) {
    console.error('Failed to update profile:', error);
    throw error;
  }
};

// Upload image to Supabase Storage
export const uploadRecipeImage = async (userId, recipeId, file) => {
  if (!supabase || !userId || !file) throw new Error('Missing required parameters');

  try {
    const fileExt = file.name.split('.').pop();
    const fileName = `${recipeId}.${fileExt}`;
    const filePath = `${userId}/${fileName}`;

    const { error: uploadError } = await supabase.storage
      .from('recipe-images')
      .upload(filePath, file, { upsert: true });

    if (uploadError) throw uploadError;

    // Get public URL
    const { data } = supabase.storage
      .from('recipe-images')
      .getPublicUrl(filePath);

    return data.publicUrl;
  } catch (error) {
    console.error('Failed to upload image:', error);
    throw error;
  }
};

// Create user recipe in Supabase
export const createUserRecipe = async (userId, recipeData) => {
  if (!supabase || !userId) throw new Error('No user ID provided');

  try {
    const recipeTable = await resolveTableName(['recipes', 'recipe']);

    const { data, error } = await supabase
      .from(recipeTable)
      .insert({
        ...recipeData,
        author_id: userId,
        source_type: 'user',
        status: 'pending'
      })
      .select()
      .single();

    if (error) throw error;
    return normalizeRecipe(data);
  } catch (error) {
    console.error('Failed to create recipe:', error);
    throw error;
  }
};

// Update user recipe
export const updateUserRecipe = async (userId, recipeId, updates) => {
  if (!supabase || !userId || !recipeId) throw new Error('Missing required parameters');

  try {
    const recipeTable = await resolveTableName(['recipes', 'recipe']);

    const { data, error } = await supabase
      .from(recipeTable)
      .update(updates)
      .eq('id', recipeId)
      .eq('author_id', userId)
      .select()
      .single();

    if (error) throw error;
    return normalizeRecipe(data);
  } catch (error) {
    console.error('Failed to update recipe:', error);
    throw error;
  }
};

// Delete user recipe
export const deleteUserRecipe = async (userId, recipeId) => {
  if (!supabase || !userId || !recipeId) throw new Error('Missing required parameters');

  try {
    const recipeTable = await resolveTableName(['recipes', 'recipe']);

    const { error } = await supabase
      .from(recipeTable)
      .delete()
      .eq('id', recipeId)
      .eq('author_id', userId);

    if (error) throw error;
    return true;
  } catch (error) {
    console.error('Failed to delete recipe:', error);
    throw error;
  }
};

// Sign up with email
export const signUpWithEmail = async (email, password, displayName = '') => {
  if (!supabase) throw new Error('Supabase not configured');

  try {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          display_name: displayName.trim() || undefined,
          full_name: displayName.trim() || undefined,
        }
      }
    });

    if (error) throw error;
    return data;
  } catch (error) {
    console.error('Sign up failed:', error);
    throw error;
  }
};

// Sign in with email
export const signInWithEmail = async (email, password) => {
  if (!supabase) throw new Error('Supabase not configured');

  try {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    });

    if (error) throw error;
    return data;
  } catch (error) {
    console.error('Sign in failed:', error);
    throw error;
  }
};

// Sign out
export const signOut = async () => {
  if (!supabase) throw new Error('Supabase not configured');

  try {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
    return true;
  } catch (error) {
    console.error('Sign out failed:', error);
    throw error;
  }
};

export const isSupabaseConfigured = Boolean(supabase);

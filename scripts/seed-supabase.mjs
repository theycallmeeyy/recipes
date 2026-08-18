import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const repoRoot = path.resolve(fileURLToPath(new URL('..', import.meta.url)));
const envPath = path.join(repoRoot, '.env.local');

dotenv.config({ path: envPath });

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

export const initSupabaseClient = () => {
  if (!supabaseUrl || !supabaseServiceRoleKey) {
    throw new Error('Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in .env.local before running this local migration.');
  }

  return createClient(supabaseUrl, supabaseServiceRoleKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false
    }
  });
};

export const loadMigrationRecipes = async () => {
  const recipesFilePath = path.join(repoRoot, 'src', 'data', 'recipes.js');
  const source = fs.readFileSync(recipesFilePath, 'utf8');

  const sanitizedSource = source
    .replace(/import\s+([A-Za-z0-9_$]+)\s+from\s+['"][^'"]+\.(png|jpg|jpeg|gif|webp|svg)['"];?/gi, (match, varName) => {
      const assetMatch = match.match(/from\s+['"]([^'"]+)['"]/i);
      if (!assetMatch) return match;
      const assetPath = assetMatch[1];
      const fileName = path.basename(assetPath);
      return `const ${varName} = ${JSON.stringify(`/assets/${fileName}`)};`;
    })
    .replace(/import\s+\{\s*recipes\s+as\s+staticRecipes\s*\}\s+from\s+['"][^'"]+['"];?/g, '')
    .replace(/export\s+const\s+recipes\s*=\s*/g, 'const recipes = ')
    .replace(/\n\s*\];\s*$/, '\n];');

  const moduleUrl = `data:text/javascript;base64,${Buffer.from(`${sanitizedSource}\nexport { recipes };`).toString('base64')}`;
  const { recipes } = await import(moduleUrl);

  return recipes;
};

const resolveTableName = async (supabaseClient, candidates) => {
  for (const tableName of candidates) {
    try {
      const { error } = await supabaseClient.from(tableName).select('id').limit(1);
      if (!error) return tableName;
      const errorCode = String(error?.code || '').toUpperCase();
      const errorMessage = String(error?.message || '').toLowerCase();
      const isMissingTable = errorCode === 'PGRST205' || errorCode === '42P01' || errorMessage.includes('does not exist') || errorMessage.includes('could not find the table');
      if (isMissingTable) continue;
      return tableName;
    } catch (error) {
      const message = String(error?.message || '').toLowerCase();
      if (message.includes('does not exist') || message.includes('could not find the table')) continue;
      return candidates[0];
    }
  }

  return candidates[0];
};

const main = async () => {
  const staticRecipes = await loadMigrationRecipes();
  const supabase = initSupabaseClient();
  const recipeTableName = await resolveTableName(supabase, ['recipes', 'recipe']);

  const categoryRows = [...new Set(staticRecipes.map((recipe) => recipe.category))].map((name, index) => ({
    name,
    slug: name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
    description: `${name} recipes from the Filipino recipe catalog.`,
    sort_order: index
  }));

  const regionRows = [...new Set(staticRecipes.map((recipe) => recipe.region))].map((name, index) => ({
    name,
    slug: name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
    description: `${name} culinary traditions represented in the Filipino recipes collection.`,
    sort_order: index
  }));

  const categoryMap = new Map();
  const regionMap = new Map();

  const syncLookup = async () => {
    const { data: categoryData, error: categoryError } = await supabase.from('categories').upsert(categoryRows, { onConflict: 'name' }).select();
    if (categoryError) throw categoryError;

    categoryData.forEach((category) => categoryMap.set(category.name, category.id));

    const { data: regionData, error: regionError } = await supabase.from('regions').upsert(regionRows, { onConflict: 'name' }).select();
    if (regionError) throw regionError;

    regionData.forEach((region) => regionMap.set(region.name, region.id));
  };

  const buildRecipeRows = () => staticRecipes.map((recipe) => ({
    id: recipe.id,
    name: recipe.name,
    slug: recipe.slug,
    description: recipe.description,
    image: recipe.image,
    category_id: categoryMap.get(recipe.category) ?? null,
    region_id: regionMap.get(recipe.region) ?? null,
    sub_region: recipe.subRegion || null,
    prep_time: Number(recipe.prepTime ?? 0),
    cook_time: Number(recipe.cookTime ?? 0),
    servings: Number(recipe.servings ?? 2),
    difficulty: recipe.difficulty || 'Easy',
    ingredients: Array.isArray(recipe.ingredients) ? recipe.ingredients : [],
    instructions: Array.isArray(recipe.instructions) ? recipe.instructions : [],
    tips: Array.isArray(recipe.tips) ? recipe.tips : [],
    tags: Array.isArray(recipe.tags) ? recipe.tags : [],
    cultural_background: recipe.culturalBackground || null,
    variations: Array.isArray(recipe.variations) ? recipe.variations : [],
    source: recipe.source || null,
    // User ownership and moderation fields - system recipes have no author
    author_id: null,
    source_type: 'system',
    status: 'published',
    published_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  }));

  await syncLookup();

  const recipeRows = buildRecipeRows();

  const { error } = await supabase
    .from(recipeTableName)
    .upsert(recipeRows, { onConflict: 'id' });

  if (error) {
    throw error;
  }

  console.log(`Inserted or updated ${recipeRows.length} recipes into Supabase.`);
};

const isDirectExecution = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isDirectExecution) {
  main().catch((error) => {
    console.error('Supabase migration failed:', error);
    process.exit(1);
  });
}

import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Pages
import Home from './pages/Home';
import Recipes from './pages/Recipes';
import RecipeDetail from './pages/RecipeDetail';
import Regions from './pages/Regions';
import Categories from './pages/Categories';
import Favorites from './pages/Favorites';
import AddRecipe from './pages/AddRecipe';
import Profile from './pages/Profile';
import About from './pages/About';

import { recipes as staticRecipes } from './data/recipes';
import { fetchRecipeCatalog, supabase, getCurrentUser, signOut, uploadRecipeImage, createUserRecipe } from './lib/supabase';
import { mergeCustomIngredients } from './utils/moderation';

const GLOBAL_CUSTOM_RECIPES_KEY = 'filipino_global_custom_recipes';
const INGREDIENT_LIBRARY_KEY = 'filipino_ingredient_library';

export default function App() {
  const [activePage, setActivePage] = useState('home');
  const [favorites, setFavorites] = useState([]);
  const [customRecipes, setCustomRecipes] = useState([]);
  const [dbRecipes, setDbRecipes] = useState([]);
  const [ingredientLibrary, setIngredientLibrary] = useState([]);
  const [recipesLoading, setRecipesLoading] = useState(true);
  const [recipesError, setRecipesError] = useState('');
  
  // User Authentication State
  const [currentUser, setCurrentUser] = useState(null);
  
  // Search parameters shared from Home to Catalog
  const [recipesSearch, setRecipesSearch] = useState('');
  
  // Active navigation states for Tabs
  const [selectedRegion, setSelectedRegion] = useState('Luzon');
  const [selectedCategory, setSelectedCategory] = useState('Main Dishes');

  // Determine local storage keys dynamically based on logged in user
  const favoritesKey = currentUser 
    ? `filipino_recipe_favorites_${currentUser.email}` 
    : 'filipino_recipe_favorites_guest';

  useEffect(() => {
    let isMounted = true;

    const syncSharedCustomRecipes = () => {
      try {
        const savedCustom = localStorage.getItem(GLOBAL_CUSTOM_RECIPES_KEY);
        const parsedCustoms = savedCustom ? JSON.parse(savedCustom) : [];
        if (isMounted) {
          setCustomRecipes(parsedCustoms);
        }
      } catch (e) {
        console.error('Failed to load app storage', e);
      }
    };

    const initializeApp = async () => {
      try {
        setRecipesLoading(true);
        const result = await fetchRecipeCatalog();
        if (!isMounted) return;
        setDbRecipes(result.recipes || []);
        setRecipesError('');
      } catch (e) {
        if (!isMounted) return;
        console.error('Failed to load recipe catalog from Supabase', e);
        setDbRecipes(staticRecipes);
        setRecipesError('The recipe catalog is temporarily unavailable. Showing the saved local collection.');
      } finally {
        if (isMounted) setRecipesLoading(false);
      }

      // Check for existing Supabase session
      if (supabase) {
        try {
          const user = await getCurrentUser();
          if (!isMounted) return;
          if (user) {
            setCurrentUser(user);
          }
        } catch (error) {
          console.error('Failed to restore user session:', error);
        }
      }

      // Load local data
      try {
        syncSharedCustomRecipes();

        const savedIngredients = localStorage.getItem(INGREDIENT_LIBRARY_KEY);
        setIngredientLibrary(savedIngredients ? JSON.parse(savedIngredients) : []);
      } catch (e) {
        console.error('Failed to load app storage', e);
      }
    };

    initializeApp();

    const handleStorageSync = () => {
      syncSharedCustomRecipes();
    };

    window.addEventListener('storage', handleStorageSync);
    window.addEventListener('filipino-custom-recipes-updated', handleStorageSync);

    return () => {
      isMounted = false;
      window.removeEventListener('storage', handleStorageSync);
      window.removeEventListener('filipino-custom-recipes-updated', handleStorageSync);
    };
  }, []);

  useEffect(() => {
    try {
      const savedFavs = localStorage.getItem(favoritesKey);
      setFavorites(savedFavs ? JSON.parse(savedFavs) : []);
    } catch (e) {
      console.error('Failed to load account favorites', e);
    }
  }, [currentUser, favoritesKey]);

  useEffect(() => {
    try {
      localStorage.setItem(INGREDIENT_LIBRARY_KEY, JSON.stringify(ingredientLibrary));
    } catch (e) {
      console.error('Failed to save ingredient library', e);
    }
  }, [ingredientLibrary]);

  // Sync favorites with local storage
  const handleToggleFavorite = (recipeId) => {
    setFavorites(prev => {
      const updated = prev.includes(recipeId) 
        ? prev.filter(id => id !== recipeId) 
        : [...prev, recipeId];
      
      try {
        localStorage.setItem(favoritesKey, JSON.stringify(updated));
      } catch (e) {
        console.error('Failed to save favorites to localStorage', e);
      }
      return updated;
    });
  };

  // Add a new custom recipe
  const handleAddRecipe = async (newRecipe, uploadedFile = null) => {
    if (supabase && currentUser && uploadedFile) {
      try {
        const recipeId = newRecipe.id || `custom-${Date.now()}`;
        const imageUrl = await uploadRecipeImage(currentUser.id, recipeId, uploadedFile);

        const recipeToInsert = {
          id: recipeId,
          name: newRecipe.name,
          slug: newRecipe.slug,
          description: newRecipe.description,
          image: imageUrl,
          category: newRecipe.category,
          region: newRecipe.region,
          sub_region: newRecipe.subRegion || null,
          prep_time: Number(newRecipe.prepTime || 0),
          cook_time: Number(newRecipe.cookTime || 0),
          total_time: Number(newRecipe.totalTime || 0),
          servings: Number(newRecipe.servings || 4),
          difficulty: newRecipe.difficulty || 'Easy',
          ingredients: newRecipe.ingredients,
          instructions: newRecipe.instructions,
          tags: newRecipe.tags || [],
          cultural_background: newRecipe.culturalBackground || '',
          variations: newRecipe.variations || [],
          source: newRecipe.source || 'User-submitted Culinary Record',
          source_type: 'user',
          status: 'pending',
          author_id: currentUser.id
        };

        const savedRecipe = await createUserRecipe(currentUser.id, recipeToInsert);
        const finalRecipe = { ...newRecipe, ...savedRecipe, image: savedRecipe.image || imageUrl };

        setCustomRecipes(prev => {
          const updated = [...prev.filter(recipe => recipe.id !== finalRecipe.id), finalRecipe];
          localStorage.setItem(GLOBAL_CUSTOM_RECIPES_KEY, JSON.stringify(updated));
          window.dispatchEvent(new Event('filipino-custom-recipes-updated'));
          return updated;
        });

        setIngredientLibrary(prev => {
          const updated = mergeCustomIngredients(prev, newRecipe.ingredients.map(ing => ing.name));
          localStorage.setItem(INGREDIENT_LIBRARY_KEY, JSON.stringify(updated));
          return updated;
        });

        navigateToRecipe(finalRecipe.id);
        return;
      } catch (error) {
        console.error('Supabase recipe save failed, falling back to shared local storage:', error);
      }
    }

    setCustomRecipes(prev => {
      const updated = [...prev, newRecipe];
      try {
        localStorage.setItem(GLOBAL_CUSTOM_RECIPES_KEY, JSON.stringify(updated));
        window.dispatchEvent(new Event('filipino-custom-recipes-updated'));
      } catch (e) {
        console.error('Failed to save custom recipe to localStorage', e);
      }
      return updated;
    });

    setIngredientLibrary(prev => {
      const updated = mergeCustomIngredients(prev, newRecipe.ingredients.map(ing => ing.name));
      localStorage.setItem(INGREDIENT_LIBRARY_KEY, JSON.stringify(updated));
      return updated;
    });
    
    navigateToRecipe(newRecipe.id);
  };

  const handleDeleteCustomRecipe = (recipeId) => {
    setCustomRecipes(prev => {
      const updated = prev.filter(recipe => recipe.id !== recipeId);
      try {
        localStorage.setItem(GLOBAL_CUSTOM_RECIPES_KEY, JSON.stringify(updated));
      } catch (e) {
        console.error('Failed to delete custom recipe', e);
      }
      return updated;
    });
  };

  const handleDeleteIngredient = (ingredientName) => {
    setIngredientLibrary(prev => {
      const updated = prev.filter(item => item.toLowerCase() !== ingredientName.toLowerCase());
      try {
        localStorage.setItem(INGREDIENT_LIBRARY_KEY, JSON.stringify(updated));
      } catch (e) {
        console.error('Failed to delete ingredient', e);
      }
      return updated;
    });
  };

  const navigateToRecipe = (recipeId) => {
    if (!recipeId) return;
    setActivePage(`recipe-detail-${recipeId}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Handle user session update (called after successful auth)
  const handleSetUser = (user) => {
    setCurrentUser(user);
    // Navigation to profile is handled by Profile component after successful auth
  };

  // Log out user
  const handleLogout = async () => {
    try {
      if (supabase) {
        await signOut();
      }
      setCurrentUser(null);
      setActivePage('home');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (error) {
      console.error('Sign out failed:', error);
    }
  };

  // Combine database-backed recipes with any custom user-added recipes.
  const allRecipes = [...dbRecipes, ...customRecipes];

  if (recipesLoading && allRecipes.length === 0) {
    return (
      <div className="container section text-center">
        <div className="empty-state" style={{ marginTop: '48px' }}>
          <div className="empty-state-icon" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>⏳</div>
          <h3>Loading Recipes</h3>
          <p>Fetching the latest Filipino recipe collection from the database.</p>
        </div>
      </div>
    );
  }

  // Render active page component
  const renderPage = () => {
    if (activePage === 'home') {
      return (
        <Home 
          recipes={allRecipes}
          setActivePage={setActivePage}
          setRecipesSearch={setRecipesSearch}
          favorites={favorites}
          onToggleFavorite={handleToggleFavorite}
          onOpenRecipe={navigateToRecipe}
          setSelectedRegion={setSelectedRegion}
          setSelectedCategory={setSelectedCategory}
        />
      );
    }
    
    if (activePage === 'recipes') {
      return (
        <Recipes 
          recipes={allRecipes}
          activePage={activePage}
          setActivePage={setActivePage}
          searchQuery={recipesSearch}
          setSearchQuery={setRecipesSearch}
          favorites={favorites}
          onToggleFavorite={handleToggleFavorite}
          onOpenRecipe={navigateToRecipe}
          ingredientLibrary={ingredientLibrary}
        />
      );
    }
    
    if (activePage === 'regions') {
      return (
        <Regions 
          recipes={allRecipes}
          activePage={activePage}
          setActivePage={setActivePage}
          selectedRegion={selectedRegion}
          setSelectedRegion={setSelectedRegion}
          favorites={favorites}
          onToggleFavorite={handleToggleFavorite}
          onOpenRecipe={navigateToRecipe}
        />
      );
    }
    
    if (activePage === 'categories') {
      return (
        <Categories 
          recipes={allRecipes}
          activePage={activePage}
          setActivePage={setActivePage}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          favorites={favorites}
          onToggleFavorite={handleToggleFavorite}
          onOpenRecipe={navigateToRecipe}
        />
      );
    }
    
    if (activePage === 'favorites') {
      return (
        <Favorites 
          recipes={allRecipes}
          setActivePage={setActivePage}
          favorites={favorites}
          onToggleFavorite={handleToggleFavorite}
          onOpenRecipe={navigateToRecipe}
        />
      );
    }

    if (activePage === 'add-recipe') {
      return (
        <AddRecipe 
          onAddRecipe={handleAddRecipe}
          currentUser={currentUser}
        />
      );
    }

    if (activePage === 'profile') {
      return (
        <Profile 
          recipes={allRecipes}
          favorites={favorites}
          onToggleFavorite={handleToggleFavorite}
          currentUser={currentUser}
          onSetUser={handleSetUser}
          onLogout={handleLogout}
          setActivePage={setActivePage}
          onDeleteCustomRecipe={handleDeleteCustomRecipe}
          ingredientLibrary={ingredientLibrary}
          onDeleteIngredient={handleDeleteIngredient}
          onOpenRecipe={navigateToRecipe}
        />
      );
    }
    
    if (activePage === 'about') {
      return <About />;
    }

    // Recipe detail routing: e.g. "recipe-detail-<id>"
    if (activePage.startsWith('recipe-detail-')) {
      const recipeId = activePage.replace('recipe-detail-', '');
      const recipe = allRecipes.find(r => r.id === recipeId);
      
      if (recipe) {
        return (
          <RecipeDetail 
            recipe={recipe}
            isFavorite={favorites.includes(recipe.id)}
            onToggleFavorite={handleToggleFavorite}
            onBack={() => {
              // Go back to recipes catalog
              setActivePage('recipes');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        );
      }
    }

    // Default Fallback
    return (
      <div className="container section text-center">
        <h2>Page Not Found</h2>
        <button className="empty-state-btn" onClick={() => setActivePage('home')}>Return Home</button>
      </div>
    );
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      {recipesError && allRecipes.length === 0 && (
        <div className="container" style={{ paddingTop: '16px' }}>
          <div className="empty-state" style={{ margin: '0 auto', maxWidth: '720px' }}>
            <h3>Recipe feed unavailable</h3>
            <p>{recipesError}</p>
          </div>
        </div>
      )}

      <Navbar 
        activePage={activePage} 
        setActivePage={setActivePage} 
        favoriteCount={favorites.length} 
        currentUser={currentUser}
      />
      
      <main style={{ flexGrow: 1 }}>
        {renderPage()}
      </main>
      
      <Footer setActivePage={setActivePage} />
    </div>
  );
}

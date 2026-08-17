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

import { getRecipeCatalog } from './data/recipeService';

export default function App() {
  const [activePage, setActivePage] = useState('home');
  const [favorites, setFavorites] = useState([]);
  const [customRecipes, setCustomRecipes] = useState([]);
  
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

  const customRecipesKey = currentUser 
    ? `filipino_custom_recipes_${currentUser.email}` 
    : 'filipino_custom_recipes_guest';

  // 1. Initial Mount: Load active session if it exists
  useEffect(() => {
    try {
      const activeUser = localStorage.getItem('filipino_active_user');
      if (activeUser) {
        setCurrentUser(JSON.parse(activeUser));
      }
    } catch (e) {
      console.error("Failed to load active user session", e);
    }
  }, []);

  // 2. Load User Specific Data when currentUser session changes
  useEffect(() => {
    try {
      const savedFavs = localStorage.getItem(favoritesKey);
      setFavorites(savedFavs ? JSON.parse(savedFavs) : []);

      const savedCustom = localStorage.getItem(customRecipesKey);
      setCustomRecipes(savedCustom ? JSON.parse(savedCustom) : []);
    } catch (e) {
      console.error("Failed to load account data", e);
    }
  }, [currentUser, favoritesKey, customRecipesKey]);

  // Sync favorites with local storage
  const handleToggleFavorite = (recipeId) => {
    setFavorites(prev => {
      const updated = prev.includes(recipeId) 
        ? prev.filter(id => id !== recipeId) 
        : [...prev, recipeId];
      
      try {
        localStorage.setItem(favoritesKey, JSON.stringify(updated));
      } catch (e) {
        console.error("Failed to save favorites to localStorage", e);
      }
      return updated;
    });
  };

  // Add a new custom recipe
  const handleAddRecipe = (newRecipe) => {
    setCustomRecipes(prev => {
      const updated = [...prev, newRecipe];
      try {
        localStorage.setItem(customRecipesKey, JSON.stringify(updated));
      } catch (e) {
        console.error("Failed to save custom recipe to localStorage", e);
      }
      return updated;
    });
    
    // Redirect to detail view of new recipe
    setActivePage(`recipe-detail-${newRecipe.id}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Log in user
  const handleLogin = (user) => {
    setCurrentUser(user);
    localStorage.setItem('filipino_active_user', JSON.stringify(user));
    setActivePage('profile');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Log out user
  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('filipino_active_user');
    setActivePage('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Combine the app's static catalog with user-added recipes through a shared data layer.
  // This keeps the current UI intact while making the data model backend-ready.
  const allRecipes = getRecipeCatalog(customRecipes);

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
          onLogin={handleLogin}
          onLogout={handleLogout}
          setActivePage={setActivePage}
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

import React from 'react';
import RecipeCard from '../components/RecipeCard';
import { Heart, Search } from 'lucide-react';

export default function Favorites({ recipes, setActivePage, favorites, onToggleFavorite, onOpenRecipe }) {
  const favoriteRecipes = recipes.filter(recipe => favorites.includes(recipe.id));

  const handleBrowseClick = () => {
    setActivePage('recipes');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="container section animate-fade-in">
      <div className="section-header">
        <h1 className="section-title">My Favorite Recipes</h1>
        <p className="section-subtitle" style={{ marginTop: '12px' }}>
          Your handpicked collections of Filipino culinary delights. Access your saved recipes instantly, even offline, thanks to local browser storage.
        </p>
      </div>

      {favoriteRecipes.length > 0 ? (
        <div className="recipes-grid">
          {favoriteRecipes.map((recipe) => (
            <RecipeCard 
              key={recipe.id}
              recipe={recipe}
              isFavorite={true}
              onToggleFavorite={onToggleFavorite}
              onClick={() => onOpenRecipe(recipe.id)}
            />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <Heart size={48} className="empty-state-icon" style={{ color: 'var(--secondary)' }} />
          <h3>No Favorites Saved Yet</h3>
          <p>You haven't bookmarked any recipes yet. Browse our collection of dishes and click the heart icon on any recipe to save it here.</p>
          <button className="empty-state-btn" onClick={handleBrowseClick}>Explore Recipes</button>
        </div>
      )}
    </div>
  );
}

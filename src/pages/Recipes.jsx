import React from 'react';
import { Search, UtensilsCrossed } from 'lucide-react';
import RecipeCard from '../components/RecipeCard';

export default function Recipes({ recipes, searchQuery, setSearchQuery, favorites, onToggleFavorite, onOpenRecipe }) {
  const filteredRecipes = recipes.filter((recipe) => {
    if (!searchQuery) return true;

    const query = searchQuery.toLowerCase();
    const matchesName = recipe.name.toLowerCase().includes(query);
    const matchesDescription = recipe.description.toLowerCase().includes(query);
    const matchesRegion = recipe.region.toLowerCase().includes(query) || (recipe.subRegion && recipe.subRegion.toLowerCase().includes(query));
    const matchesCategory = recipe.category.toLowerCase().includes(query);
    const matchesTag = (recipe.tags || []).some((tag) => tag.toLowerCase().includes(query));
    const matchesIngredient = (recipe.ingredients || []).some((ingredient) => ingredient.name.toLowerCase().includes(query));

    return matchesName || matchesDescription || matchesRegion || matchesCategory || matchesTag || matchesIngredient;
  });

  return (
    <div className="container section animate-fade-in">
      <div className="section-header">
        <h1 className="section-title">Recipe Catalog</h1>
      </div>

      <div className="catalog-search-bar" style={{ marginBottom: '28px' }}>
        <Search className="catalog-search-icon" size={20} />
        <input
          type="text"
          placeholder="Search by name, ingredient, tag, or region..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          aria-label="Search recipes catalog"
        />
      </div>

      {filteredRecipes.length > 0 ? (
        <div className="recipes-grid">
          {filteredRecipes.map((recipe) => (
            <RecipeCard
              key={recipe.id}
              recipe={recipe}
              isFavorite={favorites.includes(recipe.id)}
              onToggleFavorite={onToggleFavorite}
              onClick={() => onOpenRecipe(recipe.id)}
            />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <UtensilsCrossed size={48} className="empty-state-icon" />
          <h3>No Recipes Found</h3>
          <p>We couldn't find any recipes matching your current search. Try a different keyword.</p>
        </div>
      )}
    </div>
  );
}

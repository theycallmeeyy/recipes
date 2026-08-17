import React, { useState, useMemo } from 'react';
import { Search, SlidersHorizontal, Heart, ChevronRight, UtensilsCrossed } from 'lucide-react';
import RecipeCard from '../components/RecipeCard';

export default function Recipes({ recipes, activePage, setActivePage, searchQuery, setSearchQuery, favorites, onToggleFavorite, ingredientLibrary = [] }) {
  // Filters state
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedRegions, setSelectedRegions] = useState([]);
  const [selectedDifficulties, setSelectedDifficulties] = useState([]);
  const [selectedIngredients, setSelectedIngredients] = useState([]);
  const [timeFilter, setTimeFilter] = useState(''); // 'quick', 'medium', 'slow', or ''
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  // Toggle helpers
  const handleCategoryToggle = (cat) => {
    setSelectedCategories(prev => 
      prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]
    );
  };

  const handleRegionToggle = (reg) => {
    setSelectedRegions(prev => 
      prev.includes(reg) ? prev.filter(r => r !== reg) : [...prev, reg]
    );
  };

  const handleDifficultyToggle = (diff) => {
    setSelectedDifficulties(prev => 
      prev.includes(diff) ? prev.filter(d => d !== diff) : [...prev, diff]
    );
  };

  const handleIngredientToggle = (ing) => {
    setSelectedIngredients(prev => 
      prev.includes(ing) ? prev.filter(i => i !== ing) : [...prev, ing]
    );
  };

  const clearAllFilters = () => {
    setSelectedCategories([]);
    setSelectedRegions([]);
    setSelectedDifficulties([]);
    setSelectedIngredients([]);
    setTimeFilter('');
    setSearchQuery('');
  };

  // Filtered recipe list computation
  const filteredRecipes = useMemo(() => {
    return recipes.filter(recipe => {
      // 1. Search Query match (Name, Description, Tag, Ingredient Name)
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const matchesName = recipe.name.toLowerCase().includes(query);
        const matchesDesc = recipe.description.toLowerCase().includes(query);
        const matchesRegion = recipe.region.toLowerCase().includes(query) || (recipe.subRegion && recipe.subRegion.toLowerCase().includes(query));
        const matchesCategory = recipe.category.toLowerCase().includes(query);
        const matchesTag = recipe.tags.some(tag => tag.toLowerCase().includes(query));
        const matchesIngredient = recipe.ingredients.some(ing => ing.name.toLowerCase().includes(query));
        
        if (!matchesName && !matchesDesc && !matchesRegion && !matchesCategory && !matchesTag && !matchesIngredient) {
          return false;
        }
      }

      // 2. Category Filter
      if (selectedCategories.length > 0 && !selectedCategories.includes(recipe.category)) {
        return false;
      }

      // 3. Region Filter
      if (selectedRegions.length > 0 && !selectedRegions.includes(recipe.region)) {
        return false;
      }

      // 4. Difficulty Filter
      if (selectedDifficulties.length > 0 && !selectedDifficulties.includes(recipe.difficulty)) {
        return false;
      }

      // 5. Ingredient Tag Filter
      if (selectedIngredients.length > 0) {
        const hasTag = recipe.tags.some(tag => selectedIngredients.includes(tag));
        if (!hasTag) return false;
      }

      // 6. Cooking Time Filter
      if (timeFilter) {
        const totalMinutes = recipe.prepTime + recipe.cookTime;
        if (timeFilter === 'quick' && totalMinutes >= 30) return false;
        if (timeFilter === 'medium' && (totalMinutes < 30 || totalMinutes > 60)) return false;
        if (timeFilter === 'slow' && totalMinutes <= 60) return false;
      }

      return true;
    });
  }, [searchQuery, selectedCategories, selectedRegions, selectedDifficulties, selectedIngredients, timeFilter]);

  // Categories list static check
  const allCategories = ['Main Dishes', 'Noodles & Rice', 'Soups & Stews', 'Snacks & Street Food', 'Desserts', 'Drinks'];
  const allRegions = ['Luzon', 'Visayas', 'Mindanao', 'Nationwide'];
  const allDifficulties = ['Easy', 'Medium', 'Hard'];
  const allIngredientTags = ingredientLibrary.length > 0 ? ingredientLibrary : ['Pork', 'Chicken', 'Beef', 'Seafood', 'Vegetable', 'Sweet', 'Spicy'];

  return (
    <div className="container section animate-fade-in">
      <div className="section-header">
        <h1 className="section-title">Recipe Catalog</h1>
        <p className="section-subtitle" style={{ marginTop: '12px' }}>
          Explore our collection of authentic Filipino recipes. Use the filters to find meals based on prep time, main ingredients, and geographic regions.
        </p>
      </div>

      <div className="catalog-layout">
        {/* Toggle Filters Button for Mobile */}
        <button 
          className="action-btn d-md-none" 
          onClick={() => setShowMobileFilters(!showMobileFilters)}
          style={{ width: '100%', justifyContent: 'center', marginBottom: '20px', backgroundColor: 'var(--primary)', borderColor: 'var(--primary)', color: 'white' }}
        >
          <SlidersHorizontal size={18} />
          <span>{showMobileFilters ? 'Hide Filters' : 'Show Filters & Search'}</span>
        </button>

        {/* Sidebar filters panel */}
        <aside className={`filters-sidebar ${showMobileFilters ? '' : 'd-none d-md-block'}`}>
          <div className="filters-header">
            <h2 className="filters-title">Filter Recipes</h2>
            <button className="filters-clear-btn" onClick={clearAllFilters}>Clear All</button>
          </div>

          {/* Categories */}
          <div className="filter-group">
            <h3 className="filter-group-title">Category</h3>
            <div className="filter-options">
              {allCategories.map(cat => (
                <label key={cat} className="filter-checkbox-label">
                  <input 
                    type="checkbox" 
                    className="filter-checkbox"
                    checked={selectedCategories.includes(cat)}
                    onChange={() => handleCategoryToggle(cat)}
                  />
                  <span>{cat}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Region */}
          <div className="filter-group">
            <h3 className="filter-group-title">Region</h3>
            <div className="filter-options">
              {allRegions.map(reg => (
                <label key={reg} className="filter-checkbox-label">
                  <input 
                    type="checkbox" 
                    className="filter-checkbox"
                    checked={selectedRegions.includes(reg)}
                    onChange={() => handleRegionToggle(reg)}
                  />
                  <span>{reg}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Main Ingredient */}
          <div className="filter-group">
            <h3 className="filter-group-title">Main Ingredient / Profile</h3>
            <div className="filter-chips">
              {allIngredientTags.map(tag => (
                <button
                  key={tag}
                  className={`filter-chip-btn ${selectedIngredients.includes(tag) ? 'active' : ''}`}
                  onClick={() => handleIngredientToggle(tag)}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          {/* Time Filter */}
          <div className="filter-group">
            <h3 className="filter-group-title">Cooking Time</h3>
            <div className="filter-options">
              <label className="filter-checkbox-label">
                <input 
                  type="radio" 
                  name="time"
                  className="filter-checkbox"
                  checked={timeFilter === 'quick'}
                  onChange={() => setTimeFilter('quick')}
                />
                <span>Quick (&lt; 30 mins)</span>
              </label>
              <label className="filter-checkbox-label">
                <input 
                  type="radio" 
                  name="time"
                  className="filter-checkbox"
                  checked={timeFilter === 'medium'}
                  onChange={() => setTimeFilter('medium')}
                />
                <span>Medium (30-60 mins)</span>
              </label>
              <label className="filter-checkbox-label">
                <input 
                  type="radio" 
                  name="time"
                  className="filter-checkbox"
                  checked={timeFilter === 'slow'}
                  onChange={() => setTimeFilter('slow')}
                />
                <span>Slow (&gt; 60 mins)</span>
              </label>
            </div>
          </div>

          {/* Difficulty */}
          <div className="filter-group">
            <h3 className="filter-group-title">Difficulty</h3>
            <div className="filter-options">
              {allDifficulties.map(diff => (
                <label key={diff} className="filter-checkbox-label">
                  <input 
                    type="checkbox" 
                    className="filter-checkbox"
                    checked={selectedDifficulties.includes(diff)}
                    onChange={() => handleDifficultyToggle(diff)}
                  />
                  <span>{diff}</span>
                </label>
              ))}
            </div>
          </div>
        </aside>

        {/* Recipes Grid & Search */}
        <div>
          <div className="catalog-search-bar">
            <Search className="catalog-search-icon" size={20} />
            <input 
              type="text" 
              placeholder="Search by name, ingredient, tag, or region..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search recipes catalog"
            />
          </div>

          <div className="results-info">
            Found {filteredRecipes.length} {filteredRecipes.length === 1 ? 'recipe' : 'recipes'} matching your criteria.
          </div>

          {filteredRecipes.length > 0 ? (
            <div className="recipes-grid">
              {filteredRecipes.map((recipe) => (
                <RecipeCard 
                  key={recipe.id}
                  recipe={recipe}
                  isFavorite={favorites.includes(recipe.id)}
                  onToggleFavorite={onToggleFavorite}
                  onClick={() => {
                    setActivePage(`recipe-detail-${recipe.id}`);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <UtensilsCrossed size={48} className="empty-state-icon" />
              <h3>No Recipes Found</h3>
              <p>We couldn't find any recipes matching your current filters or search terms. Try clearing filters or revising your search.</p>
              <button className="empty-state-btn" onClick={clearAllFilters}>Reset Search & Filters</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

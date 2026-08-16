import React, { useState } from 'react';
import { Search, Flame, ArrowRight, Map } from 'lucide-react';
import RecipeCard from '../components/RecipeCard';

export default function Home({ recipes, setActivePage, setRecipesSearch, setRecipesFilters, favorites, onToggleFavorite, setSelectedRegion, setSelectedCategory }) {
  const [searchQuery, setSearchQuery] = useState('');

  // Settle on 6 highly featured recipes
  const featuredIds = ['chicken-adobo', 'sinigang-na-baboy', 'kare-kare', 'cebu-lechon', 'chicken-inasal', 'halo-halo'];
  const featuredRecipes = recipes.filter(r => featuredIds.includes(r.id));

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setRecipesSearch(searchQuery);
    setActivePage('recipes');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRegionClick = (region) => {
    setSelectedRegion(region);
    setActivePage('regions');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCategoryClick = (category) => {
    setSelectedCategory(category);
    setActivePage('categories');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const regionCards = [
    {
      id: 'Luzon',
      name: 'Luzon',
      desc: 'Known for bold, savory dishes, complex stews like Kare-Kare, sour Sinigang broth, and the spicy, coconut-infused recipes of the Bicol region.',
      tag: 'Northern Islands',
      image: 'https://images.unsplash.com/photo-1615870216519-2f9fa575fa5c?w=600&auto=format&fit=crop'
    },
    {
      id: 'Visayas',
      name: 'Visayas',
      desc: 'Famed for masterfully grilled meats like Chicken Inasal, rich roasted Cebu Lechon, and citrus-marinated fresh seafood specialties.',
      tag: 'Central Islands',
      image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=600&auto=format&fit=crop'
    },
    {
      id: 'Mindanao',
      name: 'Mindanao',
      desc: 'Unique culinary landscape heavily integrated with spices, ginger, lemongrass, and charred coconut paste (pamapa) in dishes like Tiyula Itum.',
      tag: 'Southern Islands',
      image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=600&auto=format&fit=crop'
    }
  ];

  const categories = [
    { name: 'Main Dishes', count: recipes.filter(r => r.category === 'Main Dishes').length, icon: '🍛' },
    { name: 'Noodles & Rice', count: recipes.filter(r => r.category === 'Noodles & Rice').length, icon: '🥢' },
    { name: 'Soups & Stews', count: recipes.filter(r => r.category === 'Soups & Stews').length, icon: '🥣' },
    { name: 'Snacks & Street Food', count: recipes.filter(r => r.category === 'Snacks & Street Food').length, icon: '🍢' },
    { name: 'Desserts', count: recipes.filter(r => r.category === 'Desserts').length, icon: '🍧' },
    { name: 'Drinks', count: recipes.filter(r => r.category === 'Drinks').length, icon: '🍹' }
  ];

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <header className="hero">
        <div className="hero-pattern"></div>
        <div className="container hero-grid">
          <div className="hero-content">
            <span className="hero-tagline">AUTHENTIC FILIPINO CUISINE</span>
            <h1 className="hero-title">
              Discover the Flavors <br />of the <span>Philippines</span>
            </h1>
            <p className="hero-subtitle">
              Explore traditional Filipino dishes, sour broths, slow-roasted specialties, sweet desserts, and rich regional culinary traditions from across the archipelago.
            </p>
            
            <form onSubmit={handleSearchSubmit} className="hero-search">
              <Search className="hero-search-icon" size={20} />
              <input 
                type="text" 
                placeholder="Search recipes, ingredients, or regions..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search recipes"
              />
              <button type="submit">Search Recipes</button>
            </form>
          </div>
          
          <div className="hero-image-container">
            <div className="hero-blob"></div>
            <img 
              src="https://images.unsplash.com/photo-1541832676-9b763b0239ab?w=800&auto=format&fit=crop" 
              alt="Platter of traditional Filipino Chicken Adobo" 
              className="hero-img" 
            />
          </div>
        </div>
      </header>

      {/* Categories Section */}
      <section className="section bg-white" style={{ borderBottom: '1px solid var(--border-color)' }}>
        <div className="container">
          <div className="section-header text-center">
            <h2 className="section-title">Explore by Category</h2>
            <p className="section-subtitle" style={{ margin: '12px auto 0 auto' }}>
              Browse through local favorites categorized by meal type—from daily mains to refreshing summer drinks.
            </p>
          </div>

          <div className="categories-row">
            {categories.map((cat) => (
              <div 
                key={cat.name} 
                className="category-card"
                onClick={() => handleCategoryClick(cat.name)}
              >
                <div className="category-icon-wrapper">
                  <span style={{ fontSize: '32px' }}>{cat.icon}</span>
                </div>
                <div className="category-name">{cat.name}</div>
                <div className="category-count">{cat.count} {cat.count === 1 ? 'Recipe' : 'Recipes'}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Recipes Section */}
      <section className="section">
        <div className="container">
          <div className="section-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '20px' }}>
            <div>
              <h2 className="section-title">Featured Recipes</h2>
              <p className="section-subtitle" style={{ marginTop: '12px' }}>
                Handpicked selection of the most celebrated and beloved dishes from Filipino kitchens.
              </p>
            </div>
            <button 
              className="flex" 
              onClick={() => { setRecipesSearch(''); setActivePage('recipes'); }}
              style={{ alignItems: 'center', gap: '6px', color: 'var(--primary)', fontWeight: '700' }}
            >
              <span>View All Recipes</span>
              <ArrowRight size={16} />
            </button>
          </div>

          <div className="recipes-grid">
            {featuredRecipes.map((recipe) => (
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
        </div>
      </section>

      {/* Explore by Region Section */}
      <section className="section bg-white" style={{ borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
        <div className="container">
          <div className="section-header text-center">
            <h2 className="section-title">Explore by Region</h2>
            <p className="section-subtitle" style={{ margin: '12px auto 0 auto' }}>
              The Philippines is an archipelago of over 7,000 islands. Taste the diverse culinary cultures of Luzon, Visayas, and Mindanao.
            </p>
          </div>

          <div className="regions-grid">
            {regionCards.map((card) => (
              <div 
                key={card.id} 
                className="region-card"
                onClick={() => handleRegionClick(card.id)}
              >
                <img src={card.image} alt={card.name} className="region-card-img" />
                <div className="region-card-overlay">
                  <span className="region-card-tag">{card.tag}</span>
                  <h3 className="region-card-title">{card.name}</h3>
                  <p className="region-card-desc">{card.desc}</p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '14px', fontWeight: '700', color: 'var(--accent)' }}>
                    <span>Browse Specialties</span>
                    <ArrowRight size={14} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

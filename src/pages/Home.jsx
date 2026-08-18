import React, { useState } from 'react';
import { Search } from 'lucide-react';
import RecipeCarousel from '../components/RecipeCarousel';
import RegionCarousel from '../components/RegionCarousel';
import CategoryCarousel from '../components/CategoryCarousel';

export default function Home({ recipes, setActivePage, setRecipesSearch, favorites, onToggleFavorite, onOpenRecipe, setSelectedRegion, setSelectedCategory }) {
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
      <CategoryCarousel
        title="Explore by Category"
        subtitle="Browse through local favorites categorized by meal type—from daily mains to refreshing summer drinks."
        categories={categories}
        onSelectCategory={handleCategoryClick}
        ariaLabel="Explore recipe categories"
      />

      {/* Featured Recipes Section */}
      <RecipeCarousel
        title="Featured Recipes"
        subtitle="Handpicked selection of the most celebrated and beloved dishes from Filipino kitchens."
        recipes={featuredRecipes}
        favorites={favorites}
        onToggleFavorite={onToggleFavorite}
        onOpenRecipe={onOpenRecipe}
        viewAllAction={() => {
          setRecipesSearch('');
          setActivePage('recipes');
        }}
        viewAllLabel="View All Recipes"
        ariaLabel="Featured recipe carousel"
      />

      {/* Explore by Region Section */}
      <RegionCarousel
        title="Explore by Region"
        subtitle="The Philippines is an archipelago of over 7,000 islands. Taste the diverse culinary cultures of Luzon, Visayas, and Mindanao."
        regions={regionCards}
        onSelectRegion={handleRegionClick}
        ariaLabel="Explore regional cuisines"
      />
    </div>
  );
}

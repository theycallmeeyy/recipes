import React from 'react';
import RecipeCard from '../components/RecipeCard';
import { BookOpen, Coffee, Soup, Dessert, Flame } from 'lucide-react';

export default function Categories({ recipes, activePage, setActivePage, selectedCategory, setSelectedCategory, favorites, onToggleFavorite }) {
  const categoriesList = [
    'Main Dishes',
    'Noodles & Rice',
    'Soups & Stews',
    'Snacks & Street Food',
    'Bread & Pastries',
    'Desserts',
    'Drinks'
  ];

  const categoryProfiles = {
    'Main Dishes': {
      icon: '🍛',
      desc: "The backbone of any Filipino dining table, typically served family-style alongside steamed white rice. These savory dishes feature marinades, vinegar slow-stews, or deep-roasted meats reflecting Austronesian, Chinese, and Spanish influences.",
      items: ["Chicken/Pork Adobo", "Kare-Kare", "Mechado", "Afritada", "Mechado", "Caldereta", "Bistek Tagalog", "Pinakbet Ilocano", "Bicol Express", "Laing", "Chicken Inasal"]
    },
    'Noodles & Rice': {
      icon: '🥢',
      desc: "Noodles (pancit) symbolize long life and are celebratory staples introduced by Chinese merchants. Rice (kanin) is the core carbohydrate of the nation, frequently eaten as garlic fried rice (sinangag) for breakfast.",
      items: ["Pancit Canton", "Pancit Bihon", "Pancit Palabok", "Pancit Malabon", "Pancit Habhab", "Pancit Batil Patung", "Arroz Caldo", "Sinangag (Garlic Rice)", "Java Rice", "Pastil"]
    },
    'Soups & Stews': {
      icon: '🥣',
      desc: "Warm broths designed to be poured over dry rice. Souring agents (like tamarind, kamias, or guava) and rich meat bones simmered for hours (like beef marrow shank) define these nourishing comfort foods.",
      items: ["Sinigang na Baboy", "Bulalo", "Nilagang Baka", "Chicken Tinola", "La Paz Batchoy", "Kansi", "Kinalas", "Tiyula Itum"]
    },
    'Snacks & Street Food': {
      icon: '🍢',
      desc: "Street food (tusok-tusok) and snacks (merienda) are highly popular. Vendors cook fresh banana skewers, local deep-fried spring rolls, or steam sweet rice cakes in bamboo cylinders along roadsides during late afternoons.",
      items: ["Lumpiang Shanghai", "Lumpiang Sariwa", "Turon", "Banana Cue", "Kwek-Kwek", "Fish Balls", "Taho", "Okoy", "Puto", "Kutsinta", "Zamboanga Satti"]
    },
    'Bread & Pastries': {
      icon: '🍞',
      desc: "Baking traditions introduced during Spanish and American occupations. Neighborhood 'panaderias' (bakeries) serve soft, sweet dough rolls coated in breadcrumbs, filled with sweet fillings, or baked in wood-fired ovens.",
      items: ["Pandesal", "Ensaymada", "Spanish Bread", "Pan de Coco", "Hopia", "Cheese Bread", "Pianono", "Kababayan"]
    },
    'Desserts': {
      icon: '🍧',
      desc: "A celebration of local ingredients: purple yam, coconut sport, glutinous rice, saba bananas, and sweetened palm fruits. Influenced by Spanish custard-baking and cold shaved-ice treats suited to the tropics.",
      items: ["Halo-Halo", "Leche Flan", "Ube Halaya", "Buko Pandan", "Mais con Yelo", "Bibingka", "Puto Bumbong", "Sapin-Sapin", "Cassava Cake", "Buko Pie"]
    },
    'Drinks': {
      icon: '🍹',
      desc: "Thirst-quenchers combining native citrus juices, cooling herbal broths (ginger), and sweet street drinks (palamig) made with brown sugar syrup, translucent jelly, and tapioca pearls.",
      items: ["Calamansi Juice", "Sago't Gulaman", "Salabat (Ginger Tea)", "Tsokolate (Local Hot Chocolate)", "Buko Juice", "Mango Shake", "Guyabano Juice"]
    }
  };

  const activeProfile = categoryProfiles[selectedCategory];
  const categoryRecipes = recipes.filter(r => r.category === selectedCategory);

  return (
    <div className="container section animate-fade-in">
      <div className="section-header text-center">
        <h1 className="section-title">Browse by Category</h1>
        <p className="section-subtitle" style={{ margin: '12px auto 0 auto' }}>
          Discover the rich assortment of recipes organized by courses and traditional meal groups.
        </p>
      </div>

      {/* Tabs */}
      <div className="regions-tabs">
        {categoriesList.map(cat => (
          <button
            key={cat}
            className={`region-tab-btn ${selectedCategory === cat ? 'active' : ''}`}
            onClick={() => setSelectedCategory(cat)}
            style={{ fontSize: '15px', padding: '10px 24px' }}
          >
            <span style={{ marginRight: '6px' }}>{categoryProfiles[cat]?.icon}</span>
            {cat}
          </button>
        ))}
      </div>

      {/* Profile Panel */}
      {activeProfile && (
        <div className="region-profile-card" style={{ gridTemplateColumns: '1fr', padding: '32px' }}>
          <div className="region-profile-content">
            <h2 className="flex" style={{ alignItems: 'center', gap: '10px', color: 'var(--primary)', fontSize: '28px' }}>
              <span>{selectedCategory}</span>
            </h2>
            <p className="region-profile-text" style={{ fontSize: '15px', margin: '12px 0 24px 0' }}>
              {activeProfile.desc}
            </p>
            
            <h3 style={{ fontSize: '14px', fontWeight: '700', textTransform: 'uppercase', color: 'var(--secondary)', marginBottom: '12px', letterSpacing: '0.5px' }}>
              Traditional Dishes in this Category
            </h3>
            <div className="region-profile-specialties">
              {activeProfile.items.map(item => (
                <span key={item} className="specialty-tag" style={{ backgroundColor: 'var(--bg-surface-alt)', border: '1px solid var(--border-color)' }}>
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Category Recipes Grid */}
      <div>
        <h3 className="recipe-section-title" style={{ marginBottom: '32px' }}>
          Available {selectedCategory}
        </h3>

        {categoryRecipes.length > 0 ? (
          <div className="recipes-grid">
            {categoryRecipes.map(recipe => (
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
            <Coffee size={48} className="empty-state-icon" />
            <h3>No Recipes Yet</h3>
            <p>We do not have any recipes in this category documented in our database yet. Check back soon for additions!</p>
          </div>
        )}
      </div>
    </div>
  );
}

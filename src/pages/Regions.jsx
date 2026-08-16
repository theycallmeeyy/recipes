import React from 'react';
import RecipeCard from '../components/RecipeCard';
import { Map, MapPin, Compass } from 'lucide-react';

export default function Regions({ recipes, activePage, setActivePage, selectedRegion, setSelectedRegion, favorites, onToggleFavorite }) {
  const regionsList = ['Luzon', 'Visayas', 'Mindanao'];

  // Regional profiles
  const profiles = {
    Luzon: {
      title: "Luzon Culinary Profile",
      description: "Luzon, the largest island group, boasts a massive diversity of flavors. The north is characterized by dry, salty, and bitter profiles (Ilocos), utilizing fermented fish paste. The central region (Pampanga) is the gourmet heartland, specializing in rich stews, sizzling pork, and sweet-savory balances. The southern peninsula (Bicol) is unique for its fiery use of bird's eye chilies and heavy reliance on rich coconut milk.",
      specialties: ["Ilocos Empanada", "Bagnet", "Pinakbet Ilocano", "Dinakdakan", "Bicol Express", "Laing", "Pinangat", "Pancit Batil Patung", "Bulalo", "Kare-Kare"],
      image: "https://images.unsplash.com/photo-1615870216519-2f9fa575fa5c?w=800&auto=format&fit=crop"
    },
    Visayas: {
      title: "Visayas Culinary Profile",
      description: "Visayan cuisine is characterized by its simplicity, letting fresh local ingredients shine. The region is famous for slow spit-roasting techniques, yielding world-famous crispy-skinned Lechon stuffed with lemongrass and spring onions. Sours in the Visayas rely heavily on local batuan fruit or calamansi. Grilling over charcoal (sugba) with achuete-tinged oil bastes, like Bacolod's Inasal, defines the local street food scene.",
      specialties: ["Cebu Lechon", "Chicken Inasal", "Kansi", "La Paz Batchoy", "Kadyos, Baboy, Langka (KBL)", "Chicken Binakol", "Humba", "Kinilaw"],
      image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=800&auto=format&fit=crop"
    },
    Mindanao: {
      title: "Mindanao Culinary Profile",
      description: "Mindanao’s food culture is richly colored by indigenous cultures and Islamic traditions. Unlike the rest of the country, pork is rarely consumed in Muslim Mindanao. Instead, beef, goat, and fresh seafood are cooked with aromatic spices, ginger, turmeric, lemongrass, and charred coconut paste (pamapa). Coconut milk is heavily integrated, creating spicy, deep, and earthy stews resembling Indonesian and Malaysian profiles.",
      specialties: ["Tiyula Itum (Black Stew)", "Pastil", "Zamboanga Satti", "Beef Kulma", "Piaparan", "Chicken Pianggang", "Sinuglaw", "Beef Rendang (Local adaptation)"],
      image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=800&auto=format&fit=crop"
    }
  };

  const activeProfile = profiles[selectedRegion];

  // Filter recipes for the active region
  const regionalRecipes = recipes.filter(r => r.region === selectedRegion);

  return (
    <div className="container section animate-fade-in">
      <div className="section-header text-center">
        <h1 className="section-title">Regional Cooking Traditions</h1>
        <p className="section-subtitle" style={{ margin: '12px auto 0 auto' }}>
          Explore the distinct ingredients, cooking methods, and flavor profiles of the three major island groups.
        </p>
      </div>

      {/* Tabs */}
      <div className="regions-tabs">
        {regionsList.map(region => (
          <button
            key={region}
            className={`region-tab-btn ${selectedRegion === region ? 'active' : ''}`}
            onClick={() => setSelectedRegion(region)}
          >
            {region}
          </button>
        ))}
      </div>

      {/* Profile Card */}
      {activeProfile && (
        <div className="region-profile-card">
          <div className="region-profile-content">
            <h2 className="flex" style={{ alignItems: 'center', gap: '8px' }}>
              <Compass size={24} />
              <span>{activeProfile.title}</span>
            </h2>
            <p className="region-profile-text">{activeProfile.description}</p>
            
            <h3 style={{ fontSize: '15px', fontWeight: '700', textTransform: 'uppercase', color: 'var(--secondary)', marginBottom: '12px', letterSpacing: '0.5px' }}>
              Famous Regional Specialties
            </h3>
            <div className="region-profile-specialties">
              {activeProfile.specialties.map(spec => (
                <span key={spec} className="specialty-tag">{spec}</span>
              ))}
            </div>
          </div>
          <div>
            <img src={activeProfile.image} alt={selectedRegion} className="region-profile-img" />
          </div>
        </div>
      )}

      {/* Regional Recipes Catalog */}
      <div>
        <h3 className="recipe-section-title" style={{ marginBottom: '32px' }}>
          Recipes from {selectedRegion} in our database
        </h3>

        {regionalRecipes.length > 0 ? (
          <div className="recipes-grid">
            {regionalRecipes.map(recipe => (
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
            <MapPin size={48} className="empty-state-icon" />
            <h3>No Database Recipes Yet</h3>
            <p>We do not have any recipes from this region documented in our database yet. Check back soon for additions!</p>
          </div>
        )}
      </div>
    </div>
  );
}

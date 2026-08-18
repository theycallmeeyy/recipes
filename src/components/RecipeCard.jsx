import React from 'react';
import { Heart, Clock, ChefHat } from 'lucide-react';

export default function RecipeCard({ recipe, isFavorite, onToggleFavorite, onClick }) {
  const { name, description, category, region, subRegion, cookTime, prepTime, difficulty, image } = recipe;
  
  const totalMinutes = prepTime + cookTime;
  const formattedTime = totalMinutes >= 60 
    ? `${Math.floor(totalMinutes / 60)}h ${totalMinutes % 60 > 0 ? `${totalMinutes % 60}m` : ''}`
    : `${totalMinutes}m`;

  const handleFavoriteClick = (e) => {
    e.stopPropagation();
    onToggleFavorite(recipe.id);
  };

  const handleCardClick = (e) => {
    if (onClick) {
      onClick(e);
    }
  };

  const handleCardKeyDown = (e) => {
    if (!onClick) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onClick(e);
    }
  };

  return (
    <div
      className="recipe-card"
      onClick={handleCardClick}
      onKeyDown={handleCardKeyDown}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      style={{ cursor: onClick ? 'pointer' : 'default' }}
    >
      <div className="recipe-card-image-wrapper">
        <img src={image} alt={name} className="recipe-card-img" loading="lazy" />
        <span className="recipe-card-badge">{category}</span>
        <button 
          className={`recipe-card-favorite-btn ${isFavorite ? 'is-favorite' : ''}`}
          onClick={handleFavoriteClick}
          aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
        >
          <Heart size={20} fill={isFavorite ? "#e03b3b" : "none"} strokeWidth={isFavorite ? 0 : 2} />
        </button>
      </div>

      <div className="recipe-card-content">
        <div className="recipe-card-region">
          {region} {subRegion ? `• ${subRegion}` : ''}
        </div>
        <h3 className="recipe-card-title">{name}</h3>
        <p className="recipe-card-desc">{description}</p>
        
        <div className="recipe-card-meta">
          <span className="recipe-card-meta-item">
            <Clock size={16} />
            <span>{formattedTime}</span>
          </span>
          <span className="recipe-card-meta-item">
            <ChefHat size={16} />
            <span>{difficulty}</span>
          </span>
        </div>
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import { Heart, Clock, Users, ChefHat, ArrowLeft, Check, Sparkles, BookOpen } from 'lucide-react';
import { GlossaryText } from '../components/GlossaryTooltip';

export default function RecipeDetail({ recipe, onBack, isFavorite, onToggleFavorite }) {
  const [currentServings, setCurrentServings] = useState(recipe.servings);
  const [checkedIngredients, setCheckedIngredients] = useState([]);
  const [checkedSteps, setCheckedSteps] = useState([]);

  const { name, description, category, region, subRegion, prepTime, cookTime, difficulty, ingredients, instructions, image, culturalBackground, variations, source } = recipe;

  const totalTime = prepTime + cookTime;

  const formatAmount = (amount) => {
    if (!amount) return '';
    // Format decimals nicely (max 2 decimal places)
    return Math.round(amount * 100) / 100;
  };

  const handleIngredientToggle = (index) => {
    setCheckedIngredients(prev =>
      prev.includes(index) ? prev.filter(i => i !== index) : [...prev, index]
    );
  };

  const handleStepToggle = (index) => {
    setCheckedSteps(prev =>
      prev.includes(index) ? prev.filter(s => s !== index) : [...prev, index]
    );
  };

  const adjustServings = (change) => {
    setCurrentServings(prev => {
      const newServings = prev + change;
      return newServings > 0 && newServings <= 24 ? newServings : prev;
    });
  };

  return (
    <div className="container section animate-fade-in">
      {/* Back Button */}
      <button 
        onClick={onBack} 
        className="flex" 
        style={{ alignItems: 'center', gap: '8px', color: 'var(--text-muted)', fontWeight: '600', marginBottom: '24px', background: 'none', border: 'none' }}
      >
        <ArrowLeft size={18} />
        <span>Back to Directory</span>
      </button>

      {/* Hero Banner */}
      <div className="recipe-detail-hero">
        <img src={image} alt={name} className="recipe-detail-hero-img" />
        <div className="recipe-detail-hero-overlay">
          <span className="recipe-detail-category-badge">{category}</span>
          <h1 className="recipe-detail-title">{name}</h1>
          <div className="recipe-detail-region-tag">
            <BookOpen size={16} />
            <span>Region: {region} {subRegion ? `• ${subRegion}` : 'Specialty'}</span>
          </div>
          
          <div className="recipe-detail-action-bar">
            <button 
              className={`action-btn ${isFavorite ? 'active' : ''}`}
              onClick={() => onToggleFavorite(recipe.id)}
            >
              <Heart size={18} fill={isFavorite ? "#ffffff" : "none"} />
              <span>{isFavorite ? 'Saved to Favorites' : 'Save to Favorites'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Quick Info Grid */}
      <div className="quick-info-grid">
        <div className="quick-info-card">
          <Clock className="quick-info-icon" />
          <div className="quick-info-label">Prep Time</div>
          <div className="quick-info-value">{prepTime} mins</div>
        </div>
        <div className="quick-info-card">
          <Clock className="quick-info-icon" style={{ color: 'var(--secondary)' }} />
          <div className="quick-info-label">Cook Time</div>
          <div className="quick-info-value">{cookTime} mins</div>
        </div>
        <div className="quick-info-card">
          <Users className="quick-info-icon" style={{ color: 'var(--accent-dark)' }} />
          <div className="quick-info-label">Base Servings</div>
          <div className="quick-info-value">{currentServings} pax</div>
        </div>
        <div className="quick-info-card">
          <ChefHat className="quick-info-icon" />
          <div className="quick-info-label">Difficulty</div>
          <div className="quick-info-value">{difficulty}</div>
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="recipe-content-layout">
        
        {/* Ingredients Column */}
        <div>
          <h2 className="recipe-section-title">Ingredients</h2>
          
          {/* Servings Scaler */}
          <div className="scaler-container">
            <div className="scaler-label">
              <Users size={18} />
              <span>Scale Servings</span>
            </div>
            <div className="scaler-controls">
              <button className="scaler-btn" onClick={() => adjustServings(-1)} disabled={currentServings <= 1}>-</button>
              <span className="scaler-value">{currentServings}</span>
              <button className="scaler-btn" onClick={() => adjustServings(1)} disabled={currentServings >= 24}>+</button>
            </div>
          </div>

          <div className="ingredients-list">
            {ingredients.map((ing, index) => {
              const scaledAmount = ing.amount ? (ing.amount * currentServings) / recipe.servings : null;
              const isChecked = checkedIngredients.includes(index);
              
              return (
                <div 
                  key={index} 
                  className={`ingredient-item ${isChecked ? 'checked' : ''}`}
                  onClick={() => handleIngredientToggle(index)}
                >
                  <div className="ingredient-checkbox">
                    {isChecked && <Check size={14} strokeWidth={3} />}
                  </div>
                  <div className="ingredient-text">
                    {scaledAmount && (
                      <span className="ingredient-measure">
                        {formatAmount(scaledAmount)} {ing.unit}{' '}
                      </span>
                    )}
                    <GlossaryText text={ing.name} />
                    {ing.substitute && (
                      <span className="ingredient-substitute">
                        *Alternative: {ing.substitute}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
          
          <div style={{ marginTop: '16px', fontSize: '13px', color: 'var(--text-muted)', fontStyle: 'italic' }}>
            *Note: Underlined ingredients represent traditional items. Hover or tap them to see definitions.
          </div>

          {/* Cultural Background Section */}
          <div className="about-dish-panel" style={{ marginTop: '48px' }}>
            <h3 className="about-variations-title" style={{ color: 'var(--primary)', borderBottom: '1px solid var(--border-color)', paddingBottom: '8px', marginBottom: '16px', fontSize: '18px' }}>
              About This Dish
            </h3>
            <p className="about-dish-text">{culturalBackground}</p>

            {variations && variations.length > 0 && (
              <>
                <h4 className="about-variations-title">Common Variations</h4>
                <ul className="about-variations-list">
                  {variations.map((v, i) => (
                    <li key={i}>{v}</li>
                  ))}
                </ul>
              </>
            )}

            <span className="recipe-source-badge">
              <strong>Source Reference:</strong> {source}
            </span>
          </div>
        </div>

        {/* Instructions Column */}
        <div>
          <h2 className="recipe-section-title">Cooking Instructions</h2>
          
          <div className="instructions-list">
            {instructions.map((step, index) => {
              const isChecked = checkedSteps.includes(index);
              
              return (
                <div 
                  key={index} 
                  className={`instruction-step ${isChecked ? 'checked' : ''}`}
                  onClick={() => handleStepToggle(index)}
                >
                  <div className="step-number">
                    {index + 1}
                  </div>
                  <div className="step-content">
                    <div className="step-title">Step {index + 1}</div>
                    <p className="step-text">
                      <GlossaryText text={step} />
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}

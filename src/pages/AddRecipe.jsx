import React, { useState } from 'react';
import { Plus, Trash2, Save, AlertCircle, Camera, Link, X } from 'lucide-react';
import { buildRecipeId } from '../data/recipeService';

export default function AddRecipe({ onAddRecipe, currentUser }) {
  // Main form states
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Main Dishes');
  const [region, setRegion] = useState('Luzon');
  const [subRegion, setSubRegion] = useState('');
  const [prepTime, setPrepTime] = useState('15');
  const [cookTime, setCookTime] = useState('30');
  const [servings, setServings] = useState('4');
  const [difficulty, setDifficulty] = useState('Easy');
  const [imageUrl, setImageUrl] = useState('');
  const [imageSource, setImageSource] = useState('upload'); // 'upload' or 'url'
  
  // Ingredients list states
  const [ingredients, setIngredients] = useState([
    { name: '', amount: '', unit: 'g', substitute: '' }
  ]);
  
  // Instructions list states
  const [instructions, setInstructions] = useState(['']);
  
  // Validation errors
  const [errorMessage, setErrorMessage] = useState('');

  // Handle local image file uploads (camera or gallery picker)
  const handleImageFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Limit base64 size to prevent localStorage memory quota failures (approx. 1.5MB)
    if (file.size > 1500000) {
      setErrorMessage("The chosen image is too large. Please select or take a photo under 1.5MB to ensure it saves correctly offline.");
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setImageUrl(reader.result);
    };
    reader.readAsDataURL(file);
  };

  // Ingredient dynamic list helpers
  const handleIngredientChange = (index, field, value) => {
    setIngredients(prev => {
      const updated = [...prev];
      updated[index] = { ...updated[index], [field]: value };
      return updated;
    });
  };

  const addIngredientRow = () => {
    setIngredients(prev => [...prev, { name: '', amount: '', unit: 'g', substitute: '' }]);
  };

  const removeIngredientRow = (index) => {
    if (ingredients.length > 1) {
      setIngredients(prev => prev.filter((_, i) => i !== index));
    }
  };

  // Instruction steps dynamic list helpers
  const handleInstructionChange = (index, value) => {
    setInstructions(prev => {
      const updated = [...prev];
      updated[index] = value;
      return updated;
    });
  };

  const addInstructionStep = () => {
    setInstructions(prev => [...prev, '']);
  };

  const removeInstructionStep = (index) => {
    if (instructions.length > 1) {
      setInstructions(prev => prev.filter((_, i) => i !== index));
    }
  };

  // Form submission handler
  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMessage('');

    // Validations
    if (!name.trim()) {
      setErrorMessage('Recipe Name is required.');
      return;
    }
    if (!description.trim()) {
      setErrorMessage('Please provide a short description.');
      return;
    }

    // Filter and validate ingredients
    const validIngredients = ingredients.filter(ing => ing.name.trim() !== '');
    if (validIngredients.length === 0) {
      setErrorMessage('Please add at least one ingredient.');
      return;
    }

    // Filter and validate instructions
    const validInstructions = instructions.filter(step => step.trim() !== '');
    if (validInstructions.length === 0) {
      setErrorMessage('Please add at least one instruction step.');
      return;
    }

    // Build the recipe object with deterministic identifiers so recipe IDs stay stable.
    const slug = name
      .trim()
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '') || 'custom-recipe';

    const parsedIngredients = validIngredients.map(ing => ({
      name: ing.name.trim(),
      amount: ing.amount ? parseFloat(ing.amount) : null,
      unit: ing.unit,
      substitute: ing.substitute.trim() || undefined
    }));

    const newRecipe = {
      id: buildRecipeId({
        name: name.trim(),
        slug,
        category,
        region,
        subRegion: subRegion.trim() || undefined
      }),
      name: name.trim(),
      slug,
      description: description.trim(),
      category,
      region,
      subRegion: subRegion.trim() || undefined,
      prepTime: parseInt(prepTime) || 0,
      cookTime: parseInt(cookTime) || 0,
      totalTime: (parseInt(prepTime) || 0) + (parseInt(cookTime) || 0),
      servings: parseInt(servings) || 4,
      difficulty,
      ingredients: parsedIngredients,
      instructions: validInstructions.map(step => step.trim()),
      image: imageUrl.trim() || "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=800&auto=format&fit=crop", // premium table fallback
      tags: [category.split(' ')[0], region, difficulty],
      culturalBackground: "This recipe was added by a home chef. Household recipes vary, representing the rich personalization and flexibility of traditional Filipino dining.",
      variations: ["No variations recorded yet for this custom recipe."],
      source: "User-submitted Culinary Record",
      createdBy: currentUser ? currentUser.email : 'guest'
    };

    // Callback to save and redirect
    onAddRecipe(newRecipe);
  };

  const categories = ['Main Dishes', 'Noodles & Rice', 'Soups & Stews', 'Snacks & Street Food', 'Bread & Pastries', 'Desserts', 'Drinks'];
  const regions = ['Luzon', 'Visayas', 'Mindanao', 'Nationwide'];
  const difficulties = ['Easy', 'Medium', 'Hard'];
  const units = ['g', 'kg', 'cup', 'tbsp', 'tsp', 'piece', 'pieces', 'cloves', 'slice', 'slices', 'bunch', 'bunches', 'pack', 'packs', 'to taste'];

  return (
    <div className="container section animate-fade-in" style={{ maxWidth: '800px' }}>
      <div className="section-header text-center">
        <h1 className="section-title">Share Your Recipe</h1>
        <p className="section-subtitle" style={{ margin: '12px auto 0 auto' }}>
          Contribute your household's specialty or regional adaptation. All custom recipes are saved directly in your browser.
        </p>
      </div>

      <div className="about-dish-panel" style={{ padding: '32px' }}>
        {errorMessage && (
          <div className="flex" style={{ gap: '8px', padding: '12px 16px', backgroundColor: '#fdf2f2', border: '1px solid #f8b4b4', color: '#9b1c1c', borderRadius: '8px', marginBottom: '24px', alignItems: 'center', fontSize: '14px', fontWeight: '500' }}>
            <AlertCircle size={18} />
            <span>{errorMessage}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          {/* Section 1: Basic Info */}
          <div>
            <h3 style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '8px', marginBottom: '16px', color: 'var(--primary)' }}>
              1. Basic Information
            </h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <label style={{ display: 'block', fontWeight: '700', fontSize: '14px', marginBottom: '6px' }}>Recipe Name <span style={{ color: 'var(--secondary)' }}>*</span></label>
                <input 
                  type="text" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., Grandmas Pork Adobo sa Gata"
                  style={{ width: '100%', padding: '12px', border: '1px solid var(--border-color)', borderRadius: '8px', fontSize: '14px', backgroundColor: 'var(--bg-main)' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontWeight: '700', fontSize: '14px', marginBottom: '6px' }}>Short Description <span style={{ color: 'var(--secondary)' }}>*</span></label>
                <textarea 
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Explain what makes this version unique (e.g. cooked with coconut milk and extra chili keys)."
                  rows="3"
                  style={{ width: '100%', padding: '12px', border: '1px solid var(--border-color)', borderRadius: '8px', fontSize: '14px', backgroundColor: 'var(--bg-main)', resize: 'vertical' }}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div>
                  <label style={{ display: 'block', fontWeight: '700', fontSize: '14px', marginBottom: '6px' }}>Category</label>
                  <select 
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    style={{ width: '100%', padding: '12px', border: '1px solid var(--border-color)', borderRadius: '8px', fontSize: '14px', backgroundColor: 'var(--bg-main)', cursor: 'pointer' }}
                  >
                    {categories.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', fontWeight: '700', fontSize: '14px', marginBottom: '6px' }}>Region</label>
                  <select 
                    value={region}
                    onChange={(e) => setRegion(e.target.value)}
                    style={{ width: '100%', padding: '12px', border: '1px solid var(--border-color)', borderRadius: '8px', fontSize: '14px', backgroundColor: 'var(--bg-main)', cursor: 'pointer' }}
                  >
                    {regions.map(r => <option key={r} value={r}>{r}</option>)}
                  </select>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div>
                  <label style={{ display: 'block', fontWeight: '700', fontSize: '14px', marginBottom: '6px' }}>Sub-Region / Town (Optional)</label>
                  <input 
                    type="text" 
                    value={subRegion}
                    onChange={(e) => setSubRegion(e.target.value)}
                    placeholder="e.g., Batangas, Cebu City"
                    style={{ width: '100%', padding: '12px', border: '1px solid var(--border-color)', borderRadius: '8px', fontSize: '14px', backgroundColor: 'var(--bg-main)' }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontWeight: '700', fontSize: '14px', marginBottom: '6px' }}>Recipe Image</label>
                  
                  {/* Source Toggle */}
                  <div style={{ display: 'flex', gap: '8px', marginBottom: '10px' }}>
                    <button 
                      type="button" 
                      onClick={() => { setImageSource('upload'); setImageUrl(''); }}
                      className={`filter-chip-btn ${imageSource === 'upload' ? 'active' : ''}`}
                      style={{ padding: '6px 14px', fontSize: '12px' }}
                    >
                      <Camera size={13} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
                      <span>Take Photo / Gallery</span>
                    </button>
                    <button 
                      type="button" 
                      onClick={() => { setImageSource('url'); setImageUrl(''); }}
                      className={`filter-chip-btn ${imageSource === 'url' ? 'active' : ''}`}
                      style={{ padding: '6px 14px', fontSize: '12px' }}
                    >
                      <Link size={13} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
                      <span>Image Link</span>
                    </button>
                  </div>

                  {/* Toggleable inputs */}
                  {imageSource === 'upload' ? (
                    <div>
                      {imageUrl && imageUrl.startsWith('data:image/') ? (
                        /* Live preview wrapper */
                        <div style={{ position: 'relative', width: '100%', height: '160px', borderRadius: '8px', overflow: 'hidden', border: '1px solid var(--border-color)' }}>
                          <img src={imageUrl} alt="Recipe Thumbnail Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                          <button
                            type="button"
                            onClick={() => setImageUrl('')}
                            style={{ position: 'absolute', top: '8px', right: '8px', width: '28px', height: '28px', borderRadius: '50%', backgroundColor: 'rgba(36,29,26,0.8)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', border: 'none', cursor: 'pointer' }}
                            title="Remove Photo"
                          >
                            <X size={14} />
                          </button>
                        </div>
                      ) : (
                        /* Styled file chooser input */
                        <div>
                          <input 
                            type="file" 
                            id="recipe-image-upload" 
                            accept="image/*"
                            onChange={handleImageFileChange}
                            style={{ display: 'none' }}
                          />
                          <label 
                            htmlFor="recipe-image-upload"
                            className="flex action-btn"
                            style={{ cursor: 'pointer', width: '100%', padding: '14px', border: '2px dashed var(--border-color)', borderRadius: '8px', justifyContent: 'center', alignItems: 'center', gap: '8px', backgroundColor: 'var(--bg-main)', color: 'var(--text-muted)', fontSize: '14px', fontWeight: '600' }}
                          >
                            <Camera size={18} />
                            <span>Capture Photo / Choose From Gallery</span>
                          </label>
                        </div>
                      )}
                    </div>
                  ) : (
                    <input 
                      type="text" 
                      value={imageUrl}
                      onChange={(e) => setImageUrl(e.target.value)}
                      placeholder="e.g., http://example.com/photo.jpg"
                      style={{ width: '100%', padding: '12px', border: '1px solid var(--border-color)', borderRadius: '8px', fontSize: '14px', backgroundColor: 'var(--bg-main)' }}
                    />
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Section 2: Timings */}
          <div>
            <h3 style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '8px', marginBottom: '16px', color: 'var(--primary)' }}>
              2. Recipe Specifications
            </h3>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }}>
              <div>
                <label style={{ display: 'block', fontWeight: '700', fontSize: '12px', marginBottom: '6px' }}>Prep Time (min)</label>
                <input 
                  type="number" 
                  value={prepTime}
                  onChange={(e) => setPrepTime(e.target.value)}
                  min="0"
                  style={{ width: '100%', padding: '12px', border: '1px solid var(--border-color)', borderRadius: '8px', fontSize: '14px', backgroundColor: 'var(--bg-main)' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontWeight: '700', fontSize: '12px', marginBottom: '6px' }}>Cook Time (min)</label>
                <input 
                  type="number" 
                  value={cookTime}
                  onChange={(e) => setCookTime(e.target.value)}
                  min="0"
                  style={{ width: '100%', padding: '12px', border: '1px solid var(--border-color)', borderRadius: '8px', fontSize: '14px', backgroundColor: 'var(--bg-main)' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontWeight: '700', fontSize: '12px', marginBottom: '6px' }}>Servings (pax)</label>
                <input 
                  type="number" 
                  value={servings}
                  onChange={(e) => setServings(e.target.value)}
                  min="1"
                  style={{ width: '100%', padding: '12px', border: '1px solid var(--border-color)', borderRadius: '8px', fontSize: '14px', backgroundColor: 'var(--bg-main)' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontWeight: '700', fontSize: '12px', marginBottom: '6px' }}>Difficulty</label>
                <select 
                  value={difficulty}
                  onChange={(e) => setDifficulty(e.target.value)}
                  style={{ width: '100%', padding: '12px', border: '1px solid var(--border-color)', borderRadius: '8px', fontSize: '14px', backgroundColor: 'var(--bg-main)', cursor: 'pointer' }}
                >
                  {difficulties.map(d => <option key={d} value={d}>{d}</option>)}
                </select>
              </div>
            </div>
          </div>

          {/* Section 3: Ingredients */}
          <div>
            <h3 style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '8px', marginBottom: '16px', color: 'var(--primary)' }}>
              3. Ingredients <span style={{ color: 'var(--secondary)', fontSize: '14px' }}>*</span>
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '16px' }}>
              {ingredients.map((ing, idx) => (
                <div key={idx} style={{ display: 'grid', gridTemplateColumns: '80px 100px 1fr 1fr auto', gap: '12px', alignItems: 'center' }}>
                  
                  {/* Amount */}
                  <input 
                    type="number" 
                    step="any"
                    value={ing.amount}
                    onChange={(e) => handleIngredientChange(idx, 'amount', e.target.value)}
                    placeholder="Amt"
                    style={{ width: '100%', padding: '10px', border: '1px solid var(--border-color)', borderRadius: '6px', fontSize: '13px', backgroundColor: 'var(--bg-main)' }}
                  />

                  {/* Unit */}
                  <select
                    value={ing.unit}
                    onChange={(e) => handleIngredientChange(idx, 'unit', e.target.value)}
                    style={{ width: '100%', padding: '10px', border: '1px solid var(--border-color)', borderRadius: '6px', fontSize: '13px', backgroundColor: 'var(--bg-main)', cursor: 'pointer' }}
                  >
                    {units.map(u => <option key={u} value={u}>{u}</option>)}
                  </select>

                  {/* Name */}
                  <input 
                    type="text" 
                    value={ing.name}
                    onChange={(e) => handleIngredientChange(idx, 'name', e.target.value)}
                    placeholder="Ingredient name (e.g. calamansi)"
                    style={{ width: '100%', padding: '10px', border: '1px solid var(--border-color)', borderRadius: '6px', fontSize: '13px', backgroundColor: 'var(--bg-main)' }}
                  />

                  {/* Substitute */}
                  <input 
                    type="text" 
                    value={ing.substitute}
                    onChange={(e) => handleIngredientChange(idx, 'substitute', e.target.value)}
                    placeholder="Substitute (optional)"
                    style={{ width: '100%', padding: '10px', border: '1px solid var(--border-color)', borderRadius: '6px', fontSize: '13px', backgroundColor: 'var(--bg-main)' }}
                  />

                  {/* Trash */}
                  <button 
                    type="button" 
                    onClick={() => removeIngredientRow(idx)}
                    disabled={ingredients.length <= 1}
                    style={{ color: ingredients.length <= 1 ? 'var(--border-color)' : 'var(--secondary)', background: 'none', border: 'none', cursor: ingredients.length <= 1 ? 'default' : 'pointer' }}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>

            <button 
              type="button" 
              onClick={addIngredientRow}
              className="flex"
              style={{ alignItems: 'center', gap: '6px', color: 'var(--primary)', fontWeight: '700', fontSize: '13px' }}
            >
              <Plus size={14} />
              <span>Add Ingredient Line</span>
            </button>
          </div>

          {/* Section 4: Instructions */}
          <div>
            <h3 style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '8px', marginBottom: '16px', color: 'var(--primary)' }}>
              4. Cooking Steps <span style={{ color: 'var(--secondary)', fontSize: '14px' }}>*</span>
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '16px' }}>
              {instructions.map((step, idx) => (
                <div key={idx} style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                  <span style={{ display: 'flex', width: '28px', height: '28px', borderRadius: '50%', backgroundColor: 'var(--bg-surface-alt)', border: '1px solid var(--border-color)', alignItems: 'center', justifyContent: 'center', fontSize: '12px', fontWeight: '800', color: 'var(--text-muted)', flexShrink: 0, marginTop: '8px' }}>
                    {idx + 1}
                  </span>
                  
                  <textarea 
                    value={step}
                    onChange={(e) => handleInstructionChange(idx, e.target.value)}
                    placeholder={`e.g., Sauté the garlic, onion, and ginger in a pan...`}
                    rows="2"
                    style={{ flexGrow: 1, padding: '10px', border: '1px solid var(--border-color)', borderRadius: '6px', fontSize: '13px', backgroundColor: 'var(--bg-main)', resize: 'vertical' }}
                  />

                  <button 
                    type="button" 
                    onClick={() => removeInstructionStep(idx)}
                    disabled={instructions.length <= 1}
                    style={{ color: instructions.length <= 1 ? 'var(--border-color)' : 'var(--secondary)', background: 'none', border: 'none', marginTop: '12px', cursor: instructions.length <= 1 ? 'default' : 'pointer' }}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>

            <button 
              type="button" 
              onClick={addInstructionStep}
              className="flex"
              style={{ alignItems: 'center', gap: '6px', color: 'var(--primary)', fontWeight: '700', fontSize: '13px' }}
            >
              <Plus size={14} />
              <span>Add Step Line</span>
            </button>
          </div>

          {/* Submit Button */}
          <button 
            type="submit" 
            className="flex" 
            style={{ width: '100%', padding: '14px', backgroundColor: 'var(--primary)', color: 'white', fontWeight: '700', borderRadius: '8px', fontSize: '16px', alignItems: 'center', justifyContent: 'center', gap: '8px', marginTop: '16px', transition: 'var(--transition-fast)' }}
          >
            <Save size={18} />
            <span>Save and view recipe</span>
          </button>

        </form>
      </div>
    </div>
  );
}

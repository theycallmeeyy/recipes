import React, { useState } from 'react';
import { Plus, Trash2, Save, AlertCircle, Camera, Link, X } from 'lucide-react';
import { isSensitiveImageCandidate } from '../utils/moderation';

export default function AddRecipe({ onAddRecipe, currentUser }) {
  const MAX_UPLOAD_FILE_SIZE = 100 * 1024 * 1024;
  const ALLOWED_UPLOAD_TYPES = ['image/png', 'image/jpeg', 'image/jpg', 'application/pdf'];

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
  const [uploadedImageFile, setUploadedImageFile] = useState(null);
  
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
    const file = e.target.files?.[0];
    if (!file) return;

    const fileExt = file.name.split('.').pop()?.toLowerCase();
    const isAllowedFileType = ALLOWED_UPLOAD_TYPES.includes(file.type) || ['png', 'jpg', 'jpeg', 'pdf'].includes(fileExt || '');

    if (!isAllowedFileType) {
      setErrorMessage('The chosen file type is not supported. Please upload a PNG, JPG, JPEG, or PDF.');
      return;
    }

    if (file.size > MAX_UPLOAD_FILE_SIZE) {
      setErrorMessage('The chosen file is too large. Please select a PNG, JPG, JPEG, or PDF under 100MB.');
      return;
    }

    setUploadedImageFile(file);

    if (file.type === 'application/pdf' || fileExt === 'pdf') {
      setImageUrl('');
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === 'string') {
        setImageUrl(reader.result);
      }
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

    if (!name.trim()) {
      setErrorMessage('Recipe Name is required.');
      return;
    }
    if (!description.trim()) {
      setErrorMessage('Please provide a short description.');
      return;
    }

    const normalizedImage = imageUrl.trim();
    if (normalizedImage && isSensitiveImageCandidate(normalizedImage)) {
      setErrorMessage('This image appears to contain sensitive or adult content and cannot be uploaded to the public recipe catalog.');
      return;
    }

    const validIngredients = ingredients.filter(ing => ing.name.trim() !== '');
    if (validIngredients.length === 0) {
      setErrorMessage('Please add at least one ingredient.');
      return;
    }

    const validInstructions = instructions.filter(step => step.trim() !== '');
    if (validInstructions.length === 0) {
      setErrorMessage('Please add at least one instruction step.');
      return;
    }

    const id = `custom-${Date.now()}`;
    const slug = name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');

    const parsedIngredients = validIngredients.map(ing => ({
      name: ing.name.trim(),
      amount: ing.amount ? parseFloat(ing.amount) : null,
      unit: ing.unit,
      substitute: ing.substitute.trim() || undefined
    }));

    const newRecipe = {
      id,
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
      image: normalizedImage || 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=800&auto=format&fit=crop',
      tags: [category.split(' ')[0], region, difficulty],
      culturalBackground: 'This recipe was added by a home chef. Household recipes vary, representing the rich personalization and flexibility of traditional Filipino dining.',
      variations: ['No variations recorded yet for this custom recipe.'],
      source: 'User-submitted Culinary Record',
      createdBy: currentUser ? currentUser.email : 'guest',
      authorId: currentUser?.id || 'guest'
    };

    onAddRecipe(newRecipe, uploadedImageFile);
  };

  const categories = ['Main Dishes', 'Noodles & Rice', 'Soups & Stews', 'Snacks & Street Food', 'Bread & Pastries', 'Desserts', 'Drinks'];
  const regions = ['Luzon', 'Visayas', 'Mindanao', 'Nationwide'];
  const difficulties = ['Easy', 'Medium', 'Hard'];
  const units = ['g', 'kg', 'cup', 'tbsp', 'tsp', 'piece', 'pieces', 'cloves', 'slice', 'slices', 'bunch', 'bunches', 'pack', 'packs', 'to taste'];

  return (
    <div className="container section animate-fade-in recipe-form-shell">
      <div className="section-header text-center">
        <h1 className="section-title">Share Your Recipe</h1>
        <p className="section-subtitle" style={{ margin: '12px auto 0 auto' }}>
          Contribute your household's specialty or regional adaptation. All custom recipes are saved directly in your browser.
        </p>
      </div>

      <div className="about-dish-panel recipe-form-panel">
        {errorMessage && (
          <div className="flex" style={{ gap: '8px', padding: '12px 16px', backgroundColor: '#fdf2f2', border: '1px solid #f8b4b4', color: '#9b1c1c', borderRadius: '8px', marginBottom: '24px', alignItems: 'center', fontSize: '14px', fontWeight: '500' }}>
            <AlertCircle size={18} />
            <span>{errorMessage}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          {/* Section 1: Basic Info */}
          <div className="recipe-form-section">
            <h3 className="recipe-form-section-title">
              1. Basic Information
            </h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <label style={{ display: 'block', fontWeight: '700', fontSize: '14px', marginBottom: '6px' }}>Recipe Name <span style={{ color: 'var(--secondary)' }}>*</span></label>
                <input 
                  type="text" 
                  className="recipe-form-control"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., Grandmas Pork Adobo sa Gata"
                />
              </div>

              <div>
                <label style={{ display: 'block', fontWeight: '700', fontSize: '14px', marginBottom: '6px' }}>Short Description <span style={{ color: 'var(--secondary)' }}>*</span></label>
                <textarea 
                  className="recipe-form-control recipe-form-textarea"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Explain what makes this version unique (e.g. cooked with coconut milk and extra chili keys)."
                  rows="3"
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '16px' }}>
                <div>
                  <label style={{ display: 'block', fontWeight: '700', fontSize: '14px', marginBottom: '6px' }}>Category</label>
                  <select 
                    className="recipe-form-control"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                  >
                    {categories.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', fontWeight: '700', fontSize: '14px', marginBottom: '6px' }}>Region</label>
                  <select 
                    className="recipe-form-control"
                    value={region}
                    onChange={(e) => setRegion(e.target.value)}
                  >
                    {regions.map(r => <option key={r} value={r}>{r}</option>)}
                  </select>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '16px' }}>
                <div>
                  <label style={{ display: 'block', fontWeight: '700', fontSize: '14px', marginBottom: '6px' }}>Sub-Region / Town (Optional)</label>
                  <input 
                    type="text" 
                    className="recipe-form-control"
                    value={subRegion}
                    onChange={(e) => setSubRegion(e.target.value)}
                    placeholder="e.g., Batangas, Cebu City"
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontWeight: '700', fontSize: '14px', marginBottom: '6px' }}>Recipe Image</label>
                  
                  <div className="recipe-form-image-toggle">
                    <button 
                      type="button" 
                      onClick={() => {
                        setImageSource('upload');
                        setUploadedImageFile(null);
                        if (!imageUrl.startsWith('data:image/')) setImageUrl('');
                      }}
                      className={`filter-chip-btn recipe-form-toggle-btn ${imageSource === 'upload' ? 'active' : ''}`}
                    >
                      <Camera size={13} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
                      <span>Take Photo / Gallery</span>
                    </button>
                    <button 
                      type="button" 
                      onClick={() => {
                        setImageSource('url');
                        setUploadedImageFile(null);
                        setImageUrl('');
                      }}
                      className={`filter-chip-btn recipe-form-toggle-btn ${imageSource === 'url' ? 'active' : ''}`}
                    >
                      <Link size={13} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
                      <span>Image Link</span>
                    </button>
                  </div>

                  {imageSource === 'upload' ? (
                    <div>
                      {imageUrl && imageUrl.startsWith('data:image/') ? (
                        <div className="recipe-form-image-preview">
                          <img src={imageUrl} alt="Recipe Thumbnail Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                          <button
                            type="button"
                            onClick={() => {
                              setImageUrl('');
                              setUploadedImageFile(null);
                            }}
                            style={{ position: 'absolute', top: '8px', right: '8px', width: '30px', height: '30px', borderRadius: '50%', backgroundColor: 'rgba(36,29,26,0.8)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', border: 'none', cursor: 'pointer' }}
                            title="Remove Photo"
                          >
                            <X size={14} />
                          </button>
                        </div>
                      ) : uploadedImageFile && (uploadedImageFile.type === 'application/pdf' || (uploadedImageFile.name && uploadedImageFile.name.toLowerCase().endsWith('.pdf'))) ? (
                        <div className="recipe-form-image-preview" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', background: 'linear-gradient(135deg, #f5f5f0, #eef2f7)' }}>
                          <div style={{ fontSize: '32px', marginBottom: '8px' }}>📄</div>
                          <div style={{ fontWeight: '700', color: 'var(--text-primary)' }}>{uploadedImageFile.name}</div>
                          <button
                            type="button"
                            onClick={() => {
                              setImageUrl('');
                              setUploadedImageFile(null);
                            }}
                            style={{ position: 'absolute', top: '8px', right: '8px', width: '30px', height: '30px', borderRadius: '50%', backgroundColor: 'rgba(36,29,26,0.8)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', border: 'none', cursor: 'pointer' }}
                            title="Remove File"
                          >
                            <X size={14} />
                          </button>
                        </div>
                      ) : (
                        <div>
                          <input 
                            type="file" 
                            id="recipe-image-upload" 
                            accept=".png,.jpg,.jpeg,.pdf,image/png,image/jpeg,image/jpg,application/pdf"
                            onChange={handleImageFileChange}
                            style={{ display: 'none' }}
                          />
                          <label 
                            htmlFor="recipe-image-upload"
                            className="flex action-btn recipe-form-upload-box"
                          >
                            <Camera size={18} />
                            <span>Upload PNG, JPG, JPEG, or PDF</span>
                          </label>
                        </div>
                      )}
                    </div>
                  ) : (
                    <input 
                      type="text" 
                      className="recipe-form-control"
                      value={imageUrl}
                      onChange={(e) => setImageUrl(e.target.value)}
                      placeholder="e.g., https://example.com/photo.jpg"
                    />
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Section 2: Timings */}
          <div className="recipe-form-section">
            <h3 className="recipe-form-section-title">
              2. Recipe Specifications
            </h3>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: '16px' }}>
              <div>
                <label style={{ display: 'block', fontWeight: '700', fontSize: '12px', marginBottom: '6px' }}>Prep Time (min)</label>
                <input 
                  type="number" 
                  className="recipe-form-control"
                  value={prepTime}
                  onChange={(e) => setPrepTime(e.target.value)}
                  min="0"
                />
              </div>

              <div>
                <label style={{ display: 'block', fontWeight: '700', fontSize: '12px', marginBottom: '6px' }}>Cook Time (min)</label>
                <input 
                  type="number" 
                  className="recipe-form-control"
                  value={cookTime}
                  onChange={(e) => setCookTime(e.target.value)}
                  min="0"
                />
              </div>

              <div>
                <label style={{ display: 'block', fontWeight: '700', fontSize: '12px', marginBottom: '6px' }}>Servings (pax)</label>
                <input 
                  type="number" 
                  className="recipe-form-control"
                  value={servings}
                  onChange={(e) => setServings(e.target.value)}
                  min="1"
                />
              </div>

              <div>
                <label style={{ display: 'block', fontWeight: '700', fontSize: '12px', marginBottom: '6px' }}>Difficulty</label>
                <select 
                  className="recipe-form-control"
                  value={difficulty}
                  onChange={(e) => setDifficulty(e.target.value)}
                >
                  {difficulties.map(d => <option key={d} value={d}>{d}</option>)}
                </select>
              </div>
            </div>
          </div>

          {/* Section 3: Ingredients */}
          <div className="recipe-form-section">
            <h3 className="recipe-form-section-title">
              3. Ingredients <span style={{ color: 'var(--secondary)', fontSize: '14px' }}>*</span>
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '16px' }}>
              {ingredients.map((ing, idx) => (
                <div key={idx} style={{ display: 'grid', gridTemplateColumns: '80px 100px 1fr 1fr auto', gap: '12px', alignItems: 'center' }}>
                  
                  {/* Amount */}
                  <input 
                    type="number" 
                    step="any"
                    className="recipe-form-control recipe-form-compact"
                    value={ing.amount}
                    onChange={(e) => handleIngredientChange(idx, 'amount', e.target.value)}
                    placeholder="Amt"
                  />

                  {/* Unit */}
                  <select
                    className="recipe-form-control recipe-form-compact"
                    value={ing.unit}
                    onChange={(e) => handleIngredientChange(idx, 'unit', e.target.value)}
                  >
                    {units.map(u => <option key={u} value={u}>{u}</option>)}
                  </select>

                  {/* Name */}
                  <input 
                    type="text" 
                    className="recipe-form-control recipe-form-compact"
                    value={ing.name}
                    onChange={(e) => handleIngredientChange(idx, 'name', e.target.value)}
                    placeholder="Ingredient name (e.g. calamansi)"
                  />

                  {/* Substitute */}
                  <input 
                    type="text" 
                    className="recipe-form-control recipe-form-compact"
                    value={ing.substitute}
                    onChange={(e) => handleIngredientChange(idx, 'substitute', e.target.value)}
                    placeholder="Substitute (optional)"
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
          <div className="recipe-form-section">
            <h3 className="recipe-form-section-title">
              4. Cooking Steps <span style={{ color: 'var(--secondary)', fontSize: '14px' }}>*</span>
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '16px' }}>
              {instructions.map((step, idx) => (
                <div key={idx} style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                  <span style={{ display: 'flex', width: '28px', height: '28px', borderRadius: '50%', backgroundColor: 'var(--bg-surface-alt)', border: '1px solid var(--border-color)', alignItems: 'center', justifyContent: 'center', fontSize: '12px', fontWeight: '800', color: 'var(--text-muted)', flexShrink: 0, marginTop: '8px' }}>
                    {idx + 1}
                  </span>
                  
                  <textarea 
                    className="recipe-form-control recipe-form-textarea recipe-form-instruction-textarea"
                    value={step}
                    onChange={(e) => handleInstructionChange(idx, e.target.value)}
                    placeholder={`e.g., Sauté the garlic, onion, and ginger in a pan...`}
                    rows="2"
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
            className="flex recipe-form-submit-button" 
          >
            <Save size={18} />
            <span>Save & View Recipe</span>
          </button>

        </form>
      </div>
    </div>
  );
}

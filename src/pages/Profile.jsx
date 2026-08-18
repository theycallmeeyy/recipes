import React, { useState, useEffect } from 'react';
import { User, LogIn, UserPlus, Heart, BookOpen, LogOut, ShieldCheck, AlertCircle, Trash2, Shield, Loader, Eye, EyeOff } from 'lucide-react';
import RecipeCard from '../components/RecipeCard';
import { signUpWithEmail, signInWithEmail } from '../lib/supabase';

export default function Profile({
  recipes,
  favorites,
  onToggleFavorite,
  currentUser,
  onSetUser,
  onLogout,
  setActivePage,
  onDeleteCustomRecipe,
  ingredientLibrary = [],
  onDeleteIngredient
}) {
  const [authMode, setAuthMode] = useState('login'); // 'login' or 'signup'
  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [pendingRecipeDelete, setPendingRecipeDelete] = useState(null);
  const [pendingIngredientDelete, setPendingIngredientDelete] = useState(null);
  
  // Active tab on Profile Dashboard
  const [activeTab, setActiveTab] = useState('recipes'); // 'recipes' or 'favorites'

  // Filter recipes created by this user - now using author_id from Supabase
  const myRecipes = currentUser 
    ? recipes.filter(r => r.authorId === currentUser.id && r.sourceType === 'user')
    : [];

  // Filter recipes favorited by this user
  const myFavoriteRecipes = recipes.filter(r => favorites.includes(r.id));

  // Reset error when switching auth modes
  useEffect(() => {
    setErrorMessage('');
    setDisplayName('');
    setEmail('');
    setPassword('');
    setShowPassword(false);
  }, [authMode]);

  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');
    setIsLoading(true);

    try {
      if (!email.trim() || !password.trim()) {
        setErrorMessage('Please fill in all required fields.');
        return;
      }

      if (authMode === 'signup') {
        if (!displayName.trim()) {
          setErrorMessage('Display name is required.');
          return;
        }

        // Sign up with Supabase
        const { user, session, error } = await signUpWithEmail(email.trim(), password, displayName.trim());
        
        if (error) {
          setErrorMessage(error.message || 'Sign up failed. Please try again.');
          return;
        }

        if (user) {
          // User created successfully, now set the user in App state
          onSetUser(user);
          setActivePage('profile');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      } else {
        // Sign in with Supabase
        const { user, session, error } = await signInWithEmail(email.trim(), password);
        
        if (error) {
          setErrorMessage(error.message || 'Invalid email or password.');
          return;
        }

        if (user) {
          onSetUser(user);
          setActivePage('profile');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }
    } catch (error) {
      console.error('Auth error:', error);
      setErrorMessage(error.message || 'An error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const getAvatarLetter = () => {
    if (!currentUser) return '';
    const name = currentUser.user_metadata?.display_name
      || currentUser.user_metadata?.full_name
      || currentUser.email
      || 'Chef';
    return String(name).charAt(0).toUpperCase();
  };

  const handleRecipeDeleteConfirm = () => {
    if (pendingRecipeDelete && onDeleteCustomRecipe) {
      onDeleteCustomRecipe(pendingRecipeDelete.id);
    }
    setPendingRecipeDelete(null);
  };

  const handleIngredientDeleteConfirm = () => {
    if (pendingIngredientDelete && onDeleteIngredient) {
      onDeleteIngredient(pendingIngredientDelete);
    }
    setPendingIngredientDelete(null);
  };

  return (
    <div className="container section animate-fade-in">
      {(pendingRecipeDelete || pendingIngredientDelete) && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(15, 20, 24, 0.72)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '20px' }}>
          <div style={{ width: '100%', maxWidth: '420px', background: '#fff', borderRadius: '16px', padding: '24px', boxShadow: '0 24px 60px rgba(0,0,0,0.25)' }}>
            <h3 style={{ margin: '0 0 10px', color: 'var(--primary)' }}>
              Confirm removal
            </h3>
            <p style={{ margin: '0 0 20px', color: 'var(--text-muted)', lineHeight: 1.6 }}>
              {pendingRecipeDelete
                ? `Are you sure you want to remove "${pendingRecipeDelete.name}"? This action cannot be undone.`
                : `Remove "${pendingIngredientDelete}" from the ingredient library? It will no longer appear in recipe filters.`}
            </p>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
              <button type="button" className="filters-clear-btn" onClick={() => { setPendingRecipeDelete(null); setPendingIngredientDelete(null); }}>
                Cancel
              </button>
              <button type="button" className="action-btn" onClick={pendingRecipeDelete ? handleRecipeDeleteConfirm : handleIngredientDeleteConfirm} style={{ background: '#a33b3b', borderColor: '#a33b3b', color: '#fff' }}>
                Remove
              </button>
            </div>
          </div>
        </div>
      )}
      
      {/* If LOGGED OUT: Auth Forms */}
      {!currentUser ? (
        <div className="auth-container">
          <div className="auth-card">
            
            {/* Tab selectors */}
            <div className="auth-tabs">
              <button 
                className={`auth-tab-btn ${authMode === 'login' ? 'active' : ''}`}
                onClick={() => setAuthMode('login')}
              >
                Log In
              </button>
              <button 
                className={`auth-tab-btn ${authMode === 'signup' ? 'active' : ''}`}
                onClick={() => setAuthMode('signup')}
              >
                Sign Up
              </button>
            </div>

            {/* Error alerts */}
            {errorMessage && (
              <div className="flex" style={{ gap: '8px', padding: '10px 14px', backgroundColor: '#fdf2f2', border: '1px solid #f8b4b4', color: '#9b1c1c', borderRadius: '6px', marginBottom: '20px', alignItems: 'center', fontSize: '13px', fontWeight: '500' }}>
                <AlertCircle size={16} />
                <span>{errorMessage}</span>
              </div>
            )}

            {/* Forms */}
            <form onSubmit={handleAuthSubmit} className="auth-form">
              {authMode === 'signup' && (
                <div className="form-group">
                  <label className="form-label">Display Name</label>
                  <input 
                    type="text" 
                    className="form-input"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    placeholder="e.g., Aaron Cano"
                    disabled={isLoading}
                  />
                </div>
              )}

              <div className="form-group">
                <label className="form-label">Email Address</label>
                <input 
                  type="email" 
                  className="form-input"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  disabled={isLoading}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Password</label>
                <div style={{ position: 'relative' }}>
                  <input 
                    type={showPassword ? 'text' : 'password'}
                    className="form-input"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    disabled={isLoading}
                    style={{ paddingRight: '44px' }}
                  />
                  <button
                    type="button"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    onClick={() => setShowPassword((prev) => !prev)}
                    style={{
                      position: 'absolute',
                      right: '12px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      border: 'none',
                      background: 'transparent',
                      color: 'var(--text-muted)',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      padding: 0,
                    }}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <button type="submit" className="auth-submit-btn flex" style={{ alignItems: 'center', justifyContent: 'center', gap: '8px' }} disabled={isLoading}>
                {isLoading ? (
                  <>
                    <Loader size={18} style={{ animation: 'spin 1s linear infinite' }} />
                    <span>{authMode === 'login' ? 'Signing in...' : 'Creating account...'}</span>
                  </>
                ) : (
                  <>
                    {authMode === 'login' ? <LogIn size={18} /> : <UserPlus size={18} />}
                    <span>{authMode === 'login' ? 'Access Account' : 'Register Account'}</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      ) : (
        /* If LOGGED IN: Profile Dashboard */
        <div>
          
          {/* Dashboard Summary Card */}
          <div className="profile-dashboard">
            <div className="profile-user-summary">
              <div className="profile-avatar">
                {getAvatarLetter()}
              </div>
              <div className="profile-details">
                <h2>{currentUser.user_metadata?.display_name || currentUser.email?.split('@')[0]}</h2>
                <p>{currentUser.email}</p>
                <p style={{ marginTop: '4px', fontSize: '13px' }} className="flex">
                  <ShieldCheck size={14} style={{ color: 'var(--primary)', marginRight: '4px' }} />
                  <span>Member since {new Date(currentUser.created_at).toLocaleDateString('en-US', { year: 'numeric', month: 'long' })}</span>
                </p>
              </div>
            </div>
            
            <button className="logout-btn flex" onClick={onLogout} style={{ alignItems: 'center', gap: '8px' }}>
              <LogOut size={16} />
              <span>Log Out</span>
            </button>
          </div>

          {/* Tab Navigation */}
          <div className="profile-tabs-nav">
            <button 
              className={`profile-tab-link ${activeTab === 'recipes' ? 'active' : ''}`}
              onClick={() => setActiveTab('recipes')}
            >
              <BookOpen size={16} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
              My Recipes ({myRecipes.length})
            </button>
            <button 
              className={`profile-tab-link ${activeTab === 'favorites' ? 'active' : ''}`}
              onClick={() => setActiveTab('favorites')}
            >
              <Heart size={16} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
              My Favorites ({myFavoriteRecipes.length})
            </button>
          </div>

          {/* Tab Contents: My Recipes */}
          {activeTab === 'recipes' && (
            <div>
              {myRecipes.length > 0 ? (
                <div className="recipes-grid animate-fade-in">
                  {myRecipes.map(recipe => (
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
                <div className="empty-state animate-fade-in">
                  <BookOpen size={48} className="empty-state-icon" />
                  <h3>No Custom Recipes Added</h3>
                  <p>You haven't contributed any recipes under this account yet. Click the button below to add your first recipe!</p>
                  <button className="empty-state-btn" onClick={() => setActivePage('add-recipe')}>Add A Recipe</button>
                </div>
              )}
            </div>
          )}

          {/* Tab Contents: My Favorites */}
          {activeTab === 'favorites' && (
            <div>
              {myFavoriteRecipes.length > 0 ? (
                <div className="recipes-grid animate-fade-in">
                  {myFavoriteRecipes.map(recipe => (
                    <RecipeCard 
                      key={recipe.id}
                      recipe={recipe}
                      isFavorite={true}
                      onToggleFavorite={onToggleFavorite}
                      onClick={() => onOpenRecipe(recipe.id)}
                    />
                  ))}
                </div>
              ) : (
                <div className="empty-state animate-fade-in">
                  <Heart size={48} className="empty-state-icon" style={{ color: 'var(--secondary)' }} />
                  <h3>No Favorites Saved</h3>
                  <p>You haven't bookmarked any recipes under this account yet. Browse the catalog to add recipes to your favorites!</p>
                  <button className="empty-state-btn" onClick={() => setActivePage('recipes')}>Browse Catalog</button>
                </div>
              )}
            </div>
          )}

        </div>
      )}
    </div>
  );
}

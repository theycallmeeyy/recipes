import React, { useState, useEffect } from 'react';
import { User, LogIn, UserPlus, Heart, BookOpen, LogOut, ShieldCheck, AlertCircle, Trash2, Shield } from 'lucide-react';
import RecipeCard from '../components/RecipeCard';

export default function Profile({
  recipes,
  favorites,
  onToggleFavorite,
  currentUser,
  onLogin,
  onLogout,
  setActivePage,
  onDeleteCustomRecipe,
  ingredientLibrary = [],
  onDeleteIngredient
}) {
  const [authMode, setAuthMode] = useState('login'); // 'login' or 'signup'
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [pendingRecipeDelete, setPendingRecipeDelete] = useState(null);
  const [pendingIngredientDelete, setPendingIngredientDelete] = useState(null);
  
  // Active tab on Profile Dashboard
  const [activeTab, setActiveTab] = useState('recipes'); // 'recipes' or 'favorites'

  // Filter recipes created by this user
  const myRecipes = recipes.filter(r => 
    r.id.startsWith('custom-') && 
    currentUser && 
    r.createdBy === currentUser.email
  );

  // Filter recipes favorited by this user
  const myFavoriteRecipes = recipes.filter(r => favorites.includes(r.id));
  const isAdmin = currentUser?.role === 'admin' || currentUser?.email?.toLowerCase() === 'admin@lasapilipinas.com';

  // Reset error when switching auth modes
  useEffect(() => {
    setErrorMessage('');
    setUsername('');
    setEmail('');
    setPassword('');
  }, [authMode]);

  const handleAuthSubmit = (e) => {
    e.preventDefault();
    setErrorMessage('');

    if (!email.trim() || !password.trim()) {
      setErrorMessage('Please fill in all credentials.');
      return;
    }

    // Load registered users database
    let registeredUsers = [];
    try {
      const savedUsers = localStorage.getItem('filipino_users');
      if (savedUsers) {
        registeredUsers = JSON.parse(savedUsers);
      }
    } catch (err) {
      console.error(err);
    }

    if (authMode === 'signup') {
      if (!username.trim()) {
        setErrorMessage('Username is required.');
        return;
      }
      
      const userExists = registeredUsers.some(u => u.email.toLowerCase() === email.toLowerCase().trim());
      if (userExists) {
        setErrorMessage('An account with this email already exists.');
        return;
      }

      // Register new user locally
      const newUser = {
        username: username.trim(),
        email: email.toLowerCase().trim(),
        password: password, // For simplicity of mock, storing plain text in localStorage
        memberSince: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long' })
      };

      const updatedUsers = [...registeredUsers, newUser];
      localStorage.setItem('filipino_users', JSON.stringify(updatedUsers));

      // Trigger login callback
      onLogin(newUser);
    } else {
      // Login check
      const user = registeredUsers.find(
        u => u.email.toLowerCase() === email.toLowerCase().trim() && u.password === password
      );

      if (!user) {
        setErrorMessage('Invalid email or password.');
        return;
      }

      // Trigger login callback
      onLogin(user);
    }
  };

  const getAvatarLetter = () => {
    if (!currentUser) return '';
    const name = currentUser.username || currentUser.email;
    return name.charAt(0).toUpperCase();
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
                ? `Are you sure you want to remove "${pendingRecipeDelete.name}" from the public recipe catalog? This action cannot be undone.`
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
                  <label className="form-label">Username</label>
                  <input 
                    type="text" 
                    className="form-input"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="e.g., AaronCano"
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
                />
              </div>

              <div className="form-group">
                <label className="form-label">Password</label>
                <input 
                  type="password" 
                  className="form-input"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                />
              </div>

              <button type="submit" className="auth-submit-btn flex" style={{ alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                {authMode === 'login' ? <LogIn size={18} /> : <UserPlus size={18} />}
                <span>{authMode === 'login' ? 'Access Account' : 'Register Account'}</span>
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
                <h2>{currentUser.username}</h2>
                <p>{currentUser.email}</p>
                <p style={{ marginTop: '4px', fontSize: '13px' }} className="flex">
                  <ShieldCheck size={14} style={{ color: 'var(--primary)', marginRight: '4px' }} />
                  <span>{isAdmin ? 'Administrator access' : `Member since ${currentUser.memberSince}`}</span>
                </p>
              </div>
            </div>
            
            <button className="logout-btn flex" onClick={onLogout} style={{ alignItems: 'center', gap: '8px' }}>
              <LogOut size={16} />
              <span>Log Out</span>
            </button>
          </div>

          {isAdmin && (
            <div className="about-dish-panel" style={{ padding: '28px', marginBottom: '20px', background: 'linear-gradient(135deg, rgba(146, 53, 35, 0.08), rgba(255,255,255,0.02))', border: '1px solid rgba(146, 53, 35, 0.2)' }}>
              <div className="flex" style={{ alignItems: 'center', gap: '8px', marginBottom: '18px' }}>
                <Shield size={18} style={{ color: 'var(--primary)' }} />
                <h3 style={{ margin: 0, color: 'var(--primary)' }}>Admin Controls</h3>
              </div>

              <div style={{ display: 'grid', gap: '20px' }}>
                <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border-color)', borderRadius: '12px', padding: '16px' }}>
                  <h4 style={{ margin: '0 0 12px' }}>Review submitted recipes</h4>
                  <div style={{ display: 'grid', gap: '10px' }}>
                    {recipes.filter(recipe => recipe.id.startsWith('custom-')).length > 0 ? (
                      recipes.filter(recipe => recipe.id.startsWith('custom-')).map(recipe => (
                        <div key={recipe.id} style={{ display: 'flex', justifyContent: 'space-between', gap: '12px', alignItems: 'center', background: 'var(--bg-main)', border: '1px solid var(--border-color)', padding: '10px 12px', borderRadius: '8px' }}>
                          <div>
                            <strong>{recipe.name}</strong>
                            <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{recipe.createdBy || 'guest'}</div>
                          </div>
                          <button type="button" className="action-btn" onClick={() => setPendingRecipeDelete(recipe)} style={{ background: '#a33b3b', borderColor: '#a33b3b', color: '#fff' }}>
                            <Trash2 size={14} /> Remove
                          </button>
                        </div>
                      ))
                    ) : (
                      <p style={{ margin: 0, color: 'var(--text-muted)' }}>No custom recipes pending review.</p>
                    )}
                  </div>
                </div>

                <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border-color)', borderRadius: '12px', padding: '16px' }}>
                  <h4 style={{ margin: '0 0 12px' }}>Ingredient library</h4>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {ingredientLibrary.length > 0 ? (
                      ingredientLibrary.map(item => (
                        <span key={item} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: 'var(--bg-main)', border: '1px solid var(--border-color)', borderRadius: '999px', padding: '6px 10px', fontSize: '12px' }}>
                          {item}
                          <button type="button" onClick={() => setPendingIngredientDelete(item)} aria-label={`Remove ${item}`} style={{ border: 'none', background: 'transparent', color: 'var(--secondary)', cursor: 'pointer', padding: 0 }}>
                            <Trash2 size={12} />
                          </button>
                        </span>
                      ))
                    ) : (
                      <p style={{ margin: 0, color: 'var(--text-muted)' }}>No saved ingredient entries yet.</p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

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
                      onClick={() => {
                        setActivePage(`recipe-detail-${recipe.id}`);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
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
                      onClick={() => {
                        setActivePage(`recipe-detail-${recipe.id}`);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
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

import React from 'react';
import { ShieldCheck, Trash2, PlusCircle, Users, BookOpen, LogOut } from 'lucide-react';

export default function AdminDashboard({ recipes, currentUser, onDeleteRecipe, onLogOut, setActivePage }) {
  const adminMetrics = [
    { label: 'Recipes', value: recipes.length, icon: <BookOpen size={18} /> },
    { label: 'Admins', value: 1, icon: <ShieldCheck size={18} /> },
    { label: 'Users', value: 1, icon: <Users size={18} /> }
  ];

  const handleAddRecipeShortcut = () => {
    setActivePage('add-recipe');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="container section animate-fade-in">
      <div className="profile-dashboard">
        <div className="profile-user-summary">
          <div className="profile-avatar" style={{ background: 'linear-gradient(135deg, var(--primary), var(--secondary))' }}>
            {currentUser?.username?.charAt(0).toUpperCase() || 'A'}
          </div>
          <div className="profile-details">
            <h2>{currentUser?.username || 'Administrator'}</h2>
            <p>{currentUser?.email || 'admin@lasa-ph.test'}</p>
            <p style={{ marginTop: '4px', fontSize: '13px' }} className="flex">
              <ShieldCheck size={14} style={{ color: 'var(--primary)', marginRight: '4px' }} />
              <span>Admin role / content manager</span>
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          <button className="action-btn" onClick={handleAddRecipeShortcut} style={{ backgroundColor: 'var(--primary)', borderColor: 'var(--primary)', color: 'white' }}>
            <PlusCircle size={16} />
            <span>Add Recipe</span>
          </button>
          <button className="logout-btn flex" onClick={onLogOut} style={{ alignItems: 'center', gap: '8px' }}>
            <LogOut size={16} />
            <span>Log Out</span>
          </button>
        </div>
      </div>

      <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '16px', margin: '24px 0' }}>
        {adminMetrics.map((item) => (
          <div key={item.label} className="about-dish-panel" style={{ padding: '20px' }}>
            <div className="flex" style={{ alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
              <span style={{ color: 'var(--text-muted)' }}>{item.label}</span>
              <span style={{ color: 'var(--primary)' }}>{item.icon}</span>
            </div>
            <div style={{ fontSize: '28px', fontWeight: '800', color: 'var(--primary)' }}>{item.value}</div>
          </div>
        ))}
      </div>

      <div className="about-dish-panel" style={{ padding: '24px' }}>
        <div className="section-header" style={{ marginBottom: '20px' }}>
          <h2 className="section-title">Recipe Management</h2>
          <p className="section-subtitle" style={{ marginTop: '8px' }}>
            Review published recipes and remove entries that should not be shown to the public.
          </p>
        </div>

        <div style={{ display: 'grid', gap: '16px' }}>
          {recipes.map((recipe) => (
            <div key={recipe.id} className="flex" style={{ justifyContent: 'space-between', alignItems: 'center', gap: '16px', padding: '16px', border: '1px solid var(--border-color)', borderRadius: '12px', backgroundColor: 'var(--bg-main)' }}>
              <div>
                <div style={{ fontWeight: '800', color: 'var(--primary)' }}>{recipe.name}</div>
                <div style={{ color: 'var(--text-muted)', fontSize: '14px' }}>{recipe.category} • {recipe.region}</div>
              </div>
              <button
                className="action-btn"
                onClick={() => onDeleteRecipe(recipe.id)}
                style={{ backgroundColor: '#fff3f3', borderColor: '#f3c3c3', color: '#a12a2a' }}
              >
                <Trash2 size={16} />
                <span>Delete</span>
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

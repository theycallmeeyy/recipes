import React, { useState } from 'react';
import { 
  Menu, X, Heart, Compass, User, Home, 
  BookOpen, Map, LayoutGrid, PlusCircle, 
  Info, Mail, Instagram, Send 
} from 'lucide-react';

export default function Navbar({ activePage, setActivePage, favoriteCount, currentUser }) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home', icon: <Home size={18} /> },
    { id: 'recipes', label: 'Recipes', icon: <BookOpen size={18} /> },
    { id: 'regions', label: 'Regions', icon: <Map size={18} /> },
    { id: 'categories', label: 'Categories', icon: <LayoutGrid size={18} /> },
    { id: 'favorites', label: 'Favorites', icon: <Heart size={18} />, badgeCount: favoriteCount },
    { id: 'add-recipe', label: 'Add Recipe', icon: <PlusCircle size={18} /> },
    { id: 'about', label: 'About', icon: <Info size={18} /> }
  ];

  const handleNavClick = (pageId) => {
    setActivePage(pageId);
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const getAvatarLetter = () => {
    if (!currentUser) return 'G';
    const name = currentUser.user_metadata?.display_name
      || currentUser.user_metadata?.full_name
      || currentUser.email
      || 'Chef';
    return String(name).charAt(0).toUpperCase();
  };

  return (
    <>
      {/* Sticky Top Navbar */}
      <nav className="navbar">
        <div className="container navbar-container">
          {/* Left: Drawer Trigger */}
          <button 
            className="nav-toggle" 
            style={{ display: 'block', marginRight: 'auto' }} 
            onClick={() => setIsOpen(true)}
            aria-label="Open navigation menu"
          >
            <Menu size={24} />
          </button>

          {/* Center: Brand */}
          <a href="#" className="nav-brand" style={{ margin: '0 auto' }} onClick={(e) => { e.preventDefault(); handleNavClick('home'); }}>
            <div className="nav-logo-icon">
              <Compass size={20} />
            </div>
            Luto mo,<span> Luto ko!</span>
          </a>

          {/* Right: Quick shortcuts */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginLeft: 'auto' }}>
            <button 
              onClick={() => handleNavClick('favorites')} 
              style={{ position: 'relative', display: 'flex', alignItems: 'center', color: activePage === 'favorites' ? 'var(--primary)' : 'var(--text-muted)' }}
              aria-label="View favorites"
            >
              <Heart size={22} fill={activePage === 'favorites' ? 'var(--primary)' : 'none'} />
              {favoriteCount > 0 && (
                <span className="nav-fav-count" style={{ position: 'absolute', top: '-8px', right: '-8px', margin: 0, fontSize: '10px', padding: '2px 6px' }}>
                  {favoriteCount}
                </span>
              )}
            </button>
            <button 
              onClick={() => handleNavClick('profile')}
              style={{ display: 'flex', alignItems: 'center', color: activePage === 'profile' ? 'var(--primary)' : 'var(--text-muted)' }}
              aria-label="View profile"
            >
              <User size={22} />
            </button>
          </div>
        </div>
      </nav>

      {/* Spacer to avoid layout shifts */}
      <div className="navbar-spacer"></div>

      {/* Drawer Backdrop Overlay */}
      <div 
        className={`drawer-backdrop ${isOpen ? 'open' : ''}`} 
        onClick={() => setIsOpen(false)}
      ></div>

      {/* Left-Side Sliding Navigation Drawer */}
      <aside className={`left-drawer ${isOpen ? 'open' : ''}`}>
        {/* Drawer Header */}
        <div className="drawer-header">
          <a href="#" className="nav-brand" onClick={(e) => { e.preventDefault(); handleNavClick('home'); }}>
            <div className="nav-logo-icon" style={{ width: '30px', height: '30px' }}>
              <Compass size={16} />
            </div>
            Luto mo,<span> Luto ko!</span>
          </a>
          <button className="drawer-close-btn" onClick={() => setIsOpen(false)} aria-label="Close menu">
            <X size={20} />
          </button>
        </div>

        {/* Drawer Profile Snippet */}
        <div className="drawer-profile-snippet">
          <div className={`drawer-profile-avatar ${currentUser ? '' : 'guest'}`}>
            {getAvatarLetter()}
          </div>
          <div className="drawer-profile-info">
            {currentUser ? (
              <>
                <div className="drawer-profile-name">
                  {currentUser.user_metadata?.display_name
                    || currentUser.user_metadata?.full_name
                    || currentUser.email?.split('@')[0]
                    || 'Home Chef'}
                </div>
                <div className="drawer-profile-status">Home Chef</div>
                <div className="drawer-profile-btn" onClick={() => handleNavClick('profile')}>View Profile</div>
              </>
            ) : (
              <>
                <div className="drawer-profile-name">Guest Kitchen</div>
                <div className="drawer-profile-status">Offline Session</div>
                <div className="drawer-profile-btn" onClick={() => handleNavClick('profile')}>Log In / Register</div>
              </>
            )}
          </div>
        </div>

        {/* Drawer Navigation Links */}
        <ul className="drawer-nav-list">
          {navItems.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={`drawer-nav-item ${activePage === item.id || (item.id === 'recipes' && activePage.startsWith('recipe-detail-')) ? 'active' : ''}`}
                onClick={(e) => { e.preventDefault(); handleNavClick(item.id); }}
              >
                <span className="drawer-nav-icon">{item.icon}</span>
                <span style={{ flex: 1 }}>{item.label}</span>
                {item.badgeCount !== undefined && item.badgeCount > 0 && (
                  <span className="nav-fav-count" style={{ marginLeft: 'auto' }}>{item.badgeCount}</span>
                )}
              </a>
            </li>
          ))}
        </ul>

        {/* Drawer Footer with Personal Contact Details */}
        <div className="drawer-footer">
          <div>Built by Aaron Cano</div>
          <div className="drawer-footer-contact">
            <a href="mailto:canoaaron24@gmail.com" title="Email Aaron" className="drawer-footer-icon">
              <Mail size={18} />
            </a>
            <a href="https://www.instagram.com/ron_kws?igsh=aXB2dnZncGFlc3N6" target="_blank" rel="noopener noreferrer" title="Instagram" className="drawer-footer-icon">
              <Instagram size={18} />
            </a>
            <a href="https://t.me/Sachi_ron" target="_blank" rel="noopener noreferrer" title="Telegram" className="drawer-footer-icon">
              <Send size={18} style={{ transform: 'rotate(-30deg) translateY(1px)' }} />
            </a>
          </div>
        </div>
      </aside>
    </>
  );
}

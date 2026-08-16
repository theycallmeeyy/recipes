import React from 'react';
import { Compass, Mail, Globe, MapPin, Instagram, Send } from 'lucide-react';

export default function Footer({ setActivePage }) {
  const handleNavClick = (pageId) => {
    setActivePage(pageId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <div className="footer-brand" onClick={() => handleNavClick('home')} style={{ cursor: 'pointer' }}>
            Lasa<span>Pilipinas</span>
          </div>
          <p className="footer-desc">
            Celebrating the culinary heritage and rich agricultural diversity of the Philippine islands. Discover recipes, regional traditions, and flavor stories from across the archipelago.
          </p>
          <div style={{ display: 'flex', gap: '16px', marginTop: '16px', color: 'rgba(255,255,255,0.5)' }}>
            <MapPin size={18} />
            <span style={{ fontSize: '13px' }}>Manila, Philippines</span>
          </div>
        </div>

        <div>
          <h4 className="footer-heading">Explore</h4>
          <ul className="footer-links">
            <li><a href="#recipes" onClick={(e) => { e.preventDefault(); handleNavClick('recipes'); }}>All Recipes</a></li>
            <li><a href="#regions" onClick={(e) => { e.preventDefault(); handleNavClick('regions'); }}>By Region</a></li>
            <li><a href="#categories" onClick={(e) => { e.preventDefault(); handleNavClick('categories'); }}>By Category</a></li>
            <li><a href="#favorites" onClick={(e) => { e.preventDefault(); handleNavClick('favorites'); }}>My Favorites</a></li>
          </ul>
        </div>

        <div>
          <h4 className="footer-heading">Cultural Sources</h4>
          <ul className="footer-links">
            <li>
              <a href="https://ncca.gov.ph" target="_blank" rel="noopener noreferrer">
                NCCA Portal
              </a>
            </li>
            <li>
              <a href="https://nhcp.gov.ph" target="_blank" rel="noopener noreferrer">
                NHCP History
              </a>
            </li>
            <li>
              <a href="https://nationalmuseum.gov.ph" target="_blank" rel="noopener noreferrer">
                National Museum
              </a>
            </li>
            <li><a href="#about" onClick={(e) => { e.preventDefault(); handleNavClick('about'); }}>About Culinary Heritage</a></li>
          </ul>
        </div>

        <div>
          <h4 className="footer-heading">Contact & Info</h4>
          <p style={{ fontSize: '13px', lineHeight: '1.6', marginBottom: '12px' }}>
            Built as a student-friendly educational repository for Philippine Culinary Arts.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '13px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Mail size={16} style={{ color: 'var(--accent)' }} />
              <a href="mailto:canoaaron24@gmail.com" style={{ color: 'inherit' }}>canoaaron24@gmail.com</a>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Instagram size={16} style={{ color: 'var(--accent)' }} />
              <a href="https://www.instagram.com/ron_kws?igsh=aXB2dnZncGFlc3N6" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit' }}>@ron_kws</a>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Send size={16} style={{ color: 'var(--accent)', transform: 'rotate(-30deg) translateY(1px)' }} />
              <a href="https://t.me/Sachi_ron" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit' }}>Sachi_ron</a>
            </div>
          </div>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>&copy; {new Date().getFullYear()} Lasa ng Pilipinas. All rights reserved. Sourced from official historical commissions.</p>
      </div>
    </footer>
  );
}

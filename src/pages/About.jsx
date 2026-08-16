import React from 'react';
import { Landmark, ArrowUpRight, GraduationCap, Scale, ShieldCheck } from 'lucide-react';

export default function About() {
  const sources = [
    {
      name: "National Commission for Culture and the Arts (NCCA)",
      url: "https://ncca.gov.ph",
      desc: "The official government agency responsible for preserving, promoting, and developing Philippine culture and arts, including culinary heritage registry."
    },
    {
      name: "National Historical Commission of the Philippines (NHCP)",
      url: "https://nhcp.gov.ph",
      desc: "Responsible for recording and preserving historical milestones, which includes tracking agricultural developments and trade routes affecting early diet."
    },
    {
      name: "National Museum of the Philippines",
      url: "https://www.nationalmuseum.gov.ph",
      desc: "Houses historical culinary exhibits outlining pre-colonial food preservation, early pottery (palayok), and archaeological records of local trade."
    },
    {
      name: "Department of Agriculture - Bureau of Plant Industry (BPI)",
      url: "http://bpi.da.gov.ph",
      desc: "Provides botanical histories and profiles for endemic crop species like Calamansi, Saba Bananas, and local root crop variants (Ube)."
    }
  ];

  return (
    <div className="container section animate-fade-in">
      <div className="about-grid">
        
        {/* Left column: Narrative */}
        <div className="about-text-content">
          <span className="hero-tagline" style={{ marginBottom: '16px' }}>CULTURAL CUSTODIANSHIP</span>
          <h2>Our Culinary Heritage</h2>
          <p>
            This website celebrates the diversity of Filipino cuisine by bringing together dishes from different regions and communities across the Philippines.
          </p>
          <p>
            Filipino cuisine is not monolithic. It is an evolving, rich culinary tapestry that varies greatly by household, region, local geography, availability of seasonal ingredients, and cultural influences. From the sour tamarind-based broths of Luzon, to the charcoal-grilled specialties of the Visayas, and the aromatic burnt coconut spice pastes of Mindanao, every dish carries a distinct regional identity.
          </p>
          <p>
            Our cuisine is shaped by waves of historical interaction:
          </p>
          
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '16px', margin: '24px 0' }}>
            <li className="flex" style={{ gap: '12px' }}>
              <div style={{ color: 'var(--primary)', marginTop: '4px' }}><ShieldCheck size={18} /></div>
              <div>
                <strong>Pre-Colonial Austronesian Roots:</strong> Boiling, steaming, and roasting local livestock, fish, and agricultural products. Souring with endemic fruits (sampalok, kamias) and salt preservation (bagoong) served as key methods in the humid climate.
              </div>
            </li>
            <li className="flex" style={{ gap: '12px' }}>
              <div style={{ color: 'var(--primary)', marginTop: '4px' }}><ShieldCheck size={18} /></div>
              <div>
                <strong>Chinese Trade Contacts (since 9th Century):</strong> Brought soy sauce (toyo), tofu, and stir-fry techniques, which evolved into pancit (noodles) and lumpia (spring rolls).
              </div>
            </li>
            <li className="flex" style={{ gap: '12px' }}>
              <div style={{ color: 'var(--primary)', marginTop: '4px' }}><ShieldCheck size={18} /></div>
              <div>
                <strong>Spanish Colonial Period (1565–1898):</strong> Introduced tomatoes, garlic, onions, and slow-cooking stews (adobar techniques, caldereta, mechado), alongside baking methods and dairy-based custards like Leche Flan.
              </div>
            </li>
            <li className="flex" style={{ gap: '12px' }}>
              <div style={{ color: 'var(--primary)', marginTop: '4px' }}><ShieldCheck size={18} /></div>
              <div>
                <strong>American Influence & Global Trade:</strong> Introduced modern baking powders, refrigeration, and condensed/evaporated milks, which became staples in Halo-Halo, local pastries, and bakery breads.
              </div>
            </li>
          </ul>

          {/* Sourced Reference List */}
          <div className="about-sources-section">
            <h3 className="about-sources-title">Verified Historical & Government Sources</h3>
            <div className="about-sources-list">
              {sources.map((src, index) => (
                <div key={index} className="source-item">
                  <Landmark className="source-icon" size={16} />
                  <div>
                    <a href={src.url} target="_blank" rel="noopener noreferrer" className="source-link flex" style={{ alignItems: 'center', gap: '4px' }}>
                      <span>{src.name}</span>
                      <ArrowUpRight size={12} />
                    </a>
                    <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: '4px' }}>{src.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right column: Image & Badge */}
        <div className="about-image-layout">
          <div className="about-badge">
            <div className="about-badge-title">100% Sourced</div>
            <div className="about-badge-text">Preserving Authenticity</div>
          </div>
          <img 
            src="https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=800&auto=format&fit=crop" 
            alt="Traditional Filipino food ingredients and preparation" 
            className="about-img" 
          />
        </div>

      </div>
    </div>
  );
}

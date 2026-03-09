import React from 'react';

const categories = [
  { name: 'D2C Brands', icon: '🛍️', color: '#ec4899' },
  { name: 'Consumer Startups', icon: '📱', color: '#6366f1' },
  { name: 'SaaS & Tech', icon: '💻', color: '#8b5cf6' },
  { name: 'Manufacturing', icon: '🏭', color: '#f59e0b' },
  { name: 'MSMEs', icon: '🏪', color: '#10b981' },
  { name: 'Bharat Focus', icon: '🇮🇳', color: '#3b82f6' },
];

const WhoCanApply = () => {
  return (
    <section className="section who-can-apply" id="categories">
      <div className="container">
        <div className="section-header text-center">
          <h2 className="section-title">
            Who Can <span className="text-gradient">Apply?</span>
          </h2>
          <p className="section-subtitle">We are looking for real businesses with solid fundamentals solving real problems.</p>
        </div>
        
        <div className="categories-grid">
          {categories.map((cat, index) => (
            <div className="category-card glass-panel" key={index}>
              <div className="category-icon" style={{ backgroundColor: cat.color + '20', color: cat.color }}>
                <span className="emoji-icon">{cat.icon}</span>
              </div>
              <h3 className="category-name">{cat.name}</h3>
              <div className="hover-arrow">→</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhoCanApply;

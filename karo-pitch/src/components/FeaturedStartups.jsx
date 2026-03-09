import React from 'react';

const startups = [
  {
    name: 'Bharat Crafters',
    category: 'D2C Retail',
    description: 'Empowering local artisans by providing a scalable D2C platform to sell authentic handicrafts globally.',
    raised: 'Looking to raise ₹2Cr'
  },
  {
    name: 'AgriSense AI',
    category: 'SaaS / AgTech',
    description: 'AI-driven soil and crop health monitoring system for farmers in rural India to improve yields by 30%.',
    raised: 'Looking to raise ₹1.5Cr'
  },
  {
    name: 'QuickServe MSME',
    category: 'Fintech',
    description: 'A dedicated working capital neo-bank solution crafted explicitly for manufacturing MSMEs in tier-3 cities.',
    raised: 'Looking to raise ₹5Cr'
  }
];

const FeaturedStartups = () => {
  return (
    <section className="section featured-startups" id="startups">
      <div className="container">
        <div className="section-header text-center">
          <h2 className="section-title">
            Featured <span className="text-gradient">Success Stories.</span>
          </h2>
          <p className="section-subtitle">Discover some of the promising startups pitching on our platform.</p>
        </div>
        
        <div className="startups-grid">
          {startups.map((startup, idx) => (
            <div className="startup-card glass-panel" key={idx}>
               <div className="startup-header">
                 <div className="startup-avatar">{startup.name.charAt(0)}</div>
                 <div>
                   <h3 className="startup-name">{startup.name}</h3>
                   <span className="startup-category">{startup.category}</span>
                 </div>
               </div>
               <p className="startup-desc">{startup.description}</p>
               <div className="startup-footer">
                 <span className="startup-ask">{startup.raised}</span>
               </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedStartups;

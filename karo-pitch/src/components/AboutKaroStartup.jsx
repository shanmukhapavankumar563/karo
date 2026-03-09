import React from 'react';

const AboutKaroStartup = () => {
  return (
    <section className="section about-karo-section" id="karo-startup">
      <div className="container">
        <div className="about-karo-grid glass-panel">
          <div className="karo-branding">
            <h3 className="section-subtitle text-gradient">Backed By</h3>
            <h2 className="karo-logo-lg">Karo<span className="text-gradient">Startup</span></h2>
          </div>
          
          <div className="karo-details">
            <p>
              Over the past 5 years, <strong>KaroStartup</strong> has built one of India's largest startup storytelling platforms, sharing thousands of founder journeys and inspiring entrepreneurs across the country.
            </p>
            <p className="mt-4">
              With <strong>Karo Pitch</strong>, we are taking our mission a step further—moving from storytelling to <em>story-building</em>. We are creating a structured ecosystem to give visibility, mentorship, and funding opportunities to the true backbone of India's economy: founders from Bharat.
            </p>
            <div className="social-proof mt-6">
              <a href="https://karostartup.com" target="_blank" rel="noreferrer" className="text-gradient font-bold underline-hover">Explore KaroStartup.com →</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutKaroStartup;

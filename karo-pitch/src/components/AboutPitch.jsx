import React from 'react';

const AboutPitch = () => {
  return (
    <section className="section about-section" id="about">
      <div className="container">
        <div className="about-grid">
          <div className="about-content">
            <h2 className="section-title">
              Bridging the gap for <br />
              <span className="text-gradient">Bharat Founders.</span>
            </h2>
            <p className="about-text">
              Thousands of founders are building amazing, scalable businesses but lack the network and access to critical investors. <strong>Karo Pitch</strong> was designed to change that.
            </p>
            <p className="about-text">
              We connect ambitious founders with active investors through curated pitch events and a continuous discovery platform. Whether you are building a D2C brand in a Tier-2 city or a SaaS product for SMEs, this is your stage.
            </p>
            
            <ul className="feature-list">
              <li>
                <div className="feature-icon">✓</div>
                <div>
                  <strong>Curated Pitch Events</strong>
                  <p>Present in closed-room sessions with active investors.</p>
                </div>
              </li>
              <li>
                <div className="feature-icon">✓</div>
                <div>
                  <strong>Mentorship & Visibility</strong>
                  <p>Gain insights from industry experts and founders.</p>
                </div>
              </li>
              <li>
                <div className="feature-icon">✓</div>
                <div>
                  <strong>Focused on Real Businesses</strong>
                  <p>Targeting categories like D2C, Manufacturing, and MSMEs.</p>
                </div>
              </li>
            </ul>
          </div>
          
          <div className="about-image-container">
             <div className="glass-panel image-wrapper">
               <div className="placeholder-image about-placeholder">
                 <div className="logo-watermark">Karo Pitch</div>
               </div>
               <div className="stats-badge bottom-right">
                 <span className="text-gradient">Mission</span>
                 <p>Empower 100,000+ Bharat Entrepreneurs</p>
               </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutPitch;

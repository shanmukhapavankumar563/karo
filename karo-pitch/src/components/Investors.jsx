import React from 'react';

const Investors = () => {
  return (
    <section className="section investors-section" id="investors">
      <div className="container">
        <div className="investors-flex">
          <div className="investors-text">
            <h2 className="section-title">
              Meet Investors Looking <br/> for the <span className="text-gradient">Next Big Startup.</span>
            </h2>
            <p className="about-text">
              Karo Pitch brings together India's top venture capitalists, angel networks, and family offices who are actively looking to invest in early-stage startups from Tier-2 and Tier-3 cities.
            </p>
            <div className="investor-stats">
              <div className="istat">
                <span className="text-gradient stat-num">150+</span>
                <span className="stat-label">Active Angels</span>
              </div>
              <div className="istat">
                <span className="text-gradient stat-num">50+</span>
                <span className="stat-label">VC Firms</span>
              </div>
            </div>
          </div>
          
          <div className="investors-logos glass-panel">
            <div className="logo-grid-placeholder">
              {/* Dummy logos representing VCs */}
              <div className="dummy-logo">Logo 1</div>
              <div className="dummy-logo">Logo 2</div>
              <div className="dummy-logo">Logo 3</div>
              <div className="dummy-logo">Logo 4</div>
              <div className="dummy-logo">Logo 5</div>
              <div className="dummy-logo">Logo 6</div>
            </div>
            <p className="text-center logotext opacity-gradient">And many more participating...</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Investors;

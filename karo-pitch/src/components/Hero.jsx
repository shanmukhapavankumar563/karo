import React from 'react';
import { ArrowRight, PlayCircle } from 'lucide-react';

const Hero = () => {
  return (
    <section className="hero-section" id="hero">
      <div className="hero-bg-glow"></div>
      <div className="container hero-container">
        <div className="hero-content animate-fade-in-up">
          <div className="badge glass-panel">
            <span className="badge-dot"></span> New from KaroStartup
          </div>
          <h1 className="hero-title">
            Pitch Your Startup to <br />
            <span className="text-gradient">India's Top Investors.</span>
          </h1>
          <p className="hero-subtitle delay-100 animate-fade-in-up">
            A dedicated platform where early-stage founders from across India—especially Tier-2, Tier-3 cities and Bharat—can pitch their businesses directly to investors and raise funding.
          </p>
          <div className="hero-cta-group delay-200 animate-fade-in-up">
            <a href="#apply" className="btn btn-primary btn-lg">
              Apply to Pitch <ArrowRight size={20} className="ml-2" />
            </a>
            <a href="#startups" className="btn btn-outline btn-lg">
              <PlayCircle size={20} className="mr-2" /> Explore Startups
            </a>
          </div>
          
          <div className="hero-stats delay-300 animate-fade-in-up">
            <div className="stat-item">
              <h4>500+</h4>
              <p>Investors</p>
            </div>
            <div className="stat-item">
              <h4>10k+</h4>
              <p>Founders Community</p>
            </div>
            <div className="stat-item">
              <h4>$50M+</h4>
              <p>Funding Facilitated</p>
            </div>
          </div>
        </div>
        
        <div className="hero-visual delay-200 animate-fade-in-up">
          <div className="glass-panel visual-card main-card">
            <div className="card-header">
              <div className="window-controls">
                <span className="control control-red"></span>
                <span className="control control-yellow"></span>
                <span className="control control-green"></span>
              </div>
              <span className="card-title">Live Pitch Deck</span>
            </div>
            <div className="card-body">
              <div className="skeleton title-skeleton"></div>
              <div className="skeleton text-skeleton"></div>
              <div className="skeleton text-skeleton short"></div>
              <div className="graph-placeholder">
                <div className="bar bar-1"></div>
                <div className="bar bar-2"></div>
                <div className="bar bar-3"></div>
                <div className="bar bar-4"></div>
              </div>
            </div>
          </div>
          
          <div className="glass-panel visual-card floating-card card-1">
            <div className="investor-avatar"></div>
            <div>
              <p className="investor-name">Aisha Sharma</p>
              <p className="investor-role">Venture Capitalist</p>
              <span className="status-tag">Interested</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

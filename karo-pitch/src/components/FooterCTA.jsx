import React from 'react';
import { ArrowRight, Handshake } from 'lucide-react';

const FooterCTA = () => {
  return (
    <footer className="footer-section" id="apply">
      <div className="container">
        <div className="cta-box glass-panel text-center">
          <h2 className="section-title">Ready to Pitch Your <span className="text-gradient">Startup?</span></h2>
          <p className="cta-subtitle">Join the next wave of Bharat entrepreneurs raising capital and scaling their business.</p>
          
          <div className="cta-buttons">
            <button className="btn btn-primary btn-lg">
              Apply Now <ArrowRight size={20} className="ml-2" />
            </button>
            <button className="btn btn-outline btn-lg">
              <Handshake size={20} className="mr-2" /> Partner With Us
            </button>
          </div>
        </div>
        
        <div className="footer-bottom">
          <div className="footer-brand">
            <span className="logo-text">Karo Pitch</span>
            <p className="footer-tagline">Empowering Bharat Founders.</p>
          </div>
          
          <div className="footer-links">
            <a href="mailto:business@karostartup.com">business@karostartup.com</a>
            <a href="tel:9315194393">+91 93151 94393</a>
          </div>
          
          <div className="footer-socials">
            <a href="https://www.instagram.com/karo_startup_/" target="_blank" rel="noreferrer">Instagram</a>
            <a href="https://www.linkedin.com/company/karo-startup/" target="_blank" rel="noreferrer">LinkedIn</a>
            <a href="https://x.com/karo_startup" target="_blank" rel="noreferrer">X (Twitter)</a>
            <a href="https://www.youtube.com/@karostartup/videos" target="_blank" rel="noreferrer">YouTube</a>
          </div>
        </div>
        <div className="footer-copyright text-center mt-6 text-sm text-secondary">
          © {new Date().getFullYear()} KaroStartup. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default FooterCTA;

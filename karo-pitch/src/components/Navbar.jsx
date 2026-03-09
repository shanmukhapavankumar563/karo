import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container nav-container">
        <a href="/" className="logo">
          <span className="text-gradient">Karo Pitch</span>
        </a>
        
        <div className="nav-links desktop-only">
          <a href="#about" className="nav-link">About</a>
          <a href="#how-it-works" className="nav-link">How it Works</a>
          <a href="#categories" className="nav-link">Categories</a>
          <a href="#investors" className="nav-link">Investors</a>
          <a href="#apply" className="btn btn-primary nav-btn">Apply Now</a>
        </div>

        <button 
          className="mobile-menu-btn mobile-only"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="mobile-menu glass-panel">
          <a href="#about" className="mobile-link" onClick={() => setMobileMenuOpen(false)}>About</a>
          <a href="#how-it-works" className="mobile-link" onClick={() => setMobileMenuOpen(false)}>How it Works</a>
          <a href="#categories" className="mobile-link" onClick={() => setMobileMenuOpen(false)}>Categories</a>
          <a href="#investors" className="mobile-link" onClick={() => setMobileMenuOpen(false)}>Investors</a>
          <a href="#apply" className="btn btn-primary mobile-btn" onClick={() => setMobileMenuOpen(false)}>Apply Now</a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;


import React, { useState, useEffect } from 'react';
import './Navbar.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        <div className="nav-logo">
          <span onClick={() => scrollToSection('hero')}>Abhishek Singh</span>
        </div>
        
        <ul className={`nav-menu ${isMobileMenuOpen ? 'active' : ''}`}>
          <li className="nav-item">
            <span className="nav-link" onClick={() => scrollToSection('hero')}>Home</span>
          </li>
          <li className="nav-item">
            <span className="nav-link" onClick={() => scrollToSection('about')}>About</span>
          </li>
          <li className="nav-item">
            <span className="nav-link" onClick={() => scrollToSection('projects')}>Projects</span>
          </li>
          <li className="nav-item">
            <span className="nav-link" onClick={() => scrollToSection('experience')}>Experience</span>
          </li>
          <li className="nav-item">
            <span className="nav-link" onClick={() => scrollToSection('certifications')}>Certifications</span>
          </li>
          <li className="nav-item">
            <span className="nav-link" onClick={() => scrollToSection('education')}>Education</span>
          </li>
          <li className="nav-item">
            <span className="nav-link" onClick={() => scrollToSection('contact')}>Contact</span>
          </li>
        </ul>

        <div 
          className={`nav-toggle ${isMobileMenuOpen ? 'active' : ''}`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

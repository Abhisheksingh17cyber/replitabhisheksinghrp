
import React from 'react';
import './Hero.css';

const Hero = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              Hi, I'm <span className="highlight">Abhishek Singh</span>
            </h1>
            <h2 className="hero-subtitle">Web Developer</h2>
            <div className="hero-quote">
              <p>"Strive not to be a success, but rather to be of value."</p>
              <span>- Albert Einstein</span>
            </div>
            <p className="hero-description">
              Passionate web developer dedicated to creating innovative solutions and delivering value through clean, efficient code. I strive to build applications that make a meaningful impact.
            </p>
            <div className="hero-buttons">
              <button 
                className="btn btn-primary"
                onClick={() => scrollToSection('projects')}
              >
                View Projects
              </button>
              <button 
                className="btn btn-secondary"
                onClick={() => scrollToSection('contact')}
              >
                Contact Me
              </button>
            </div>
            <div className="hero-contact-info">
              <div className="contact-item">
                <i className="fas fa-envelope"></i>
                <a href="mailto:abhiisingh240@gmail.com">abhiisingh240@gmail.com</a>
              </div>
              <div className="contact-item">
                <i className="fas fa-phone"></i>
                <a href="tel:+919580335854">+91 9580335854</a>
              </div>
            </div>
          </div>
          <div className="hero-image">
            <div className="image-placeholder">
              <i className="fas fa-user-circle"></i>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

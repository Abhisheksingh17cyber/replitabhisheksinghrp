
import React from 'react';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Home', id: 'hero' },
    { name: 'About', id: 'about' },
    { name: 'Projects', id: 'projects' },
    { name: 'Experience', id: 'experience' },
    { name: 'Certifications', id: 'certifications' },
    { name: 'Education', id: 'education' },
    { name: 'Contact', id: 'contact' }
  ];

  const socialLinks = [
    {
      name: 'GitHub',
      icon: 'fab fa-github',
      url: '#' // Placeholder - replace with actual URL
    },
    {
      name: 'LinkedIn',
      icon: 'fab fa-linkedin',
      url: '#' // Placeholder - replace with actual URL
    },
    {
      name: 'Stack Overflow',
      icon: 'fab fa-stack-overflow',
      url: '#' // Placeholder - replace with actual URL
    },
    {
      name: 'Instagram',
      icon: 'fab fa-instagram',
      url: '#' // Placeholder - replace with actual URL
    }
  ];

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <div className="footer-logo">
              <h3>Abhishek Singh</h3>
              <p>Web Developer</p>
            </div>
            <div className="footer-description">
              <p>
                "Strive not to be a success, but rather to be of value."
              </p>
              <span>- Albert Einstein</span>
            </div>
            <div className="footer-contact">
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

          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul className="footer-links">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <span 
                    onClick={() => scrollToSection(link.id)}
                    className="footer-link"
                  >
                    {link.name}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-section">
            <h4>Connect With Me</h4>
            <div className="footer-social">
              {socialLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.url}
                  className="social-icon"
                  target="_blank"
                  rel="noopener noreferrer"
                  title={link.name}
                >
                  <i className={link.icon}></i>
                </a>
              ))}
            </div>
            <div className="footer-note">
              <p>
                <i className="fas fa-info-circle"></i>
                Social links are placeholders. Replace with actual URLs.
              </p>
            </div>
          </div>

          <div className="footer-section">
            <h4>Portfolio Note</h4>
            <div className="portfolio-info">
              <p>
                This portfolio is built with React.js and showcases modern web development practices. 
                It's a living document that will be updated with new projects and achievements.
              </p>
              <div className="tech-stack">
                <span className="tech-tag">React</span>
                <span className="tech-tag">CSS3</span>
                <span className="tech-tag">JavaScript</span>
                <span className="tech-tag">HTML5</span>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <div className="copyright">
              <p>&copy; {currentYear} Abhishek Singh. All rights reserved.</p>
            </div>
            <div className="footer-bottom-links">
              <span onClick={scrollToTop} className="back-to-top">
                <i className="fas fa-arrow-up"></i>
                Back to Top
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

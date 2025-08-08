
import React, { useState } from 'react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Note: This is front-end only. Backend integration needed for functionality.
    alert('Thank you for your message! Please note: This form needs backend integration to actually send emails. For now, please contact me directly via email or phone.');
    console.log('Form submission:', formData);
  };

  const socialLinks = [
    {
      name: 'GitHub',
      icon: 'fab fa-github',
      url: '#', // Placeholder - replace with actual URL
      color: '#333'
    },
    {
      name: 'LinkedIn',
      icon: 'fab fa-linkedin',
      url: '#', // Placeholder - replace with actual URL
      color: '#0077b5'
    },
    {
      name: 'Stack Overflow',
      icon: 'fab fa-stack-overflow',
      url: '#', // Placeholder - replace with actual URL
      color: '#f48024'
    },
    {
      name: 'Instagram',
      icon: 'fab fa-instagram',
      url: '#', // Placeholder - replace with actual URL
      color: '#e4405f'
    }
  ];

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <h2 className="section-title">Get In Touch</h2>
        
        <div className="contact-content">
          <div className="contact-info">
            <div className="contact-intro">
              <h3>Let's Connect!</h3>
              <p>
                I'm always open to discussing new opportunities, interesting projects, 
                or just having a conversation about web development. Feel free to reach 
                out if you'd like to work together or have any questions.
              </p>
            </div>
            
            <div className="contact-details">
              <div className="contact-item">
                <div className="contact-icon">
                  <i className="fas fa-envelope"></i>
                </div>
                <div className="contact-text">
                  <h4>Email</h4>
                  <a href="mailto:abhiisingh240@gmail.com">abhiisingh240@gmail.com</a>
                </div>
              </div>
              
              <div className="contact-item">
                <div className="contact-icon">
                  <i className="fas fa-phone"></i>
                </div>
                <div className="contact-text">
                  <h4>Phone</h4>
                  <a href="tel:+919580335854">+91 9580335854</a>
                </div>
              </div>
              
              <div className="contact-item">
                <div className="contact-icon">
                  <i className="fas fa-map-marker-alt"></i>
                </div>
                <div className="contact-text">
                  <h4>Location</h4>
                  <span>India</span>
                </div>
              </div>
            </div>
            
            <div className="social-links">
              <h4>Follow Me</h4>
              <div className="social-icons">
                {socialLinks.map((link, index) => (
                  <a
                    key={index}
                    href={link.url}
                    className="social-link"
                    style={{ '--social-color': link.color }}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={link.name}
                  >
                    <i className={link.icon}></i>
                  </a>
                ))}
              </div>
              <p className="social-note">
                <i className="fas fa-info-circle"></i>
                Social media links are placeholders. Replace with actual URLs.
              </p>
            </div>
          </div>
          
          <div className="contact-form-container">
            <form className="contact-form" onSubmit={handleSubmit}>
              <h3>Send Message</h3>
              
              <div className="form-group">
                <label htmlFor="name">Your Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Enter your full name"
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="email">Your Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="Enter your email address"
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="message">Your Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="6"
                  placeholder="Tell me about your project or just say hello!"
                ></textarea>
              </div>
              
              <button type="submit" className="btn btn-primary">
                <i className="fas fa-paper-plane"></i>
                Send Message
              </button>
              
              <div className="form-note">
                <i className="fas fa-exclamation-triangle"></i>
                <span>
                  Note: This contact form requires backend integration to function. 
                  Please use email or phone for direct contact.
                </span>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

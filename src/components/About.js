
import React from 'react';
import './About.css';

const About = () => {
  const skills = [
    'JavaScript (ES6+)',
    'HTML5',
    'CSS3',
    'React.js',
    'Python',
    'Java',
    'Git/GitHub',
    'Responsive Design',
    'RESTful APIs'
  ];

  const languages = ['Hindi', 'English'];

  return (
    <section id="about" className="section about">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        
        <div className="about-content">
          <div className="about-text">
            <div className="about-description">
              <p>
                I am a passionate web developer committed to working hard and developing leadership qualities 
                while creating meaningful digital solutions. My journey in technology is driven by a desire 
                to be of value rather than just successful, approaching every project with dedication and 
                innovative thinking.
              </p>
              <p>
                With a strong foundation in computer science and hands-on experience in web development 
                technologies, I strive to deliver clean, efficient code that solves real-world problems. 
                I believe in continuous learning and staying updated with the latest industry trends and 
                best practices.
              </p>
            </div>

            <div className="skills-section">
              <h3>Technical Skills</h3>
              <div className="skills-grid">
                {skills.map((skill, index) => (
                  <div key={index} className="skill-item">
                    {skill}
                  </div>
                ))}
              </div>
            </div>

            <div className="languages-section">
              <h3>Languages</h3>
              <div className="languages-grid">
                {languages.map((language, index) => (
                  <div key={index} className="language-item">
                    <i className="fas fa-language"></i>
                    {language}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="about-stats">
            <div className="stat-card">
              <div className="stat-icon">
                <i className="fas fa-code"></i>
              </div>
              <div className="stat-content">
                <h3>Web Development</h3>
                <p>Passionate about creating modern, responsive web applications</p>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon">
                <i className="fas fa-lightbulb"></i>
              </div>
              <div className="stat-content">
                <h3>Problem Solving</h3>
                <p>Dedicated to finding innovative solutions to complex challenges</p>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon">
                <i className="fas fa-users"></i>
              </div>
              <div className="stat-content">
                <h3>Leadership</h3>
                <p>Developing leadership qualities through hands-on experience</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

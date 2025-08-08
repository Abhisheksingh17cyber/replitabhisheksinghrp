
import React from 'react';
import './Projects.css';

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: 'TechXplore Project Exhibition',
      description: 'A project exhibited at TechXplore - A Project Exhibition hosted by School of Engineering, BBD University. This project showcases innovative solutions and technical expertise.',
      technologies: ['React', 'JavaScript', 'CSS3', 'HTML5'],
      features: [
        'Interactive user interface',
        'Responsive design',
        'Modern web technologies',
        'Innovative solutions'
      ],
      liveDemo: '#', // Placeholder - replace with actual URL
      github: '#', // Placeholder - replace with actual URL
      image: 'project-placeholder'
    },
    {
      id: 2,
      title: 'Portfolio Website',
      description: 'A modern, responsive portfolio website built with React.js to showcase projects, skills, and professional experience.',
      technologies: ['React', 'CSS3', 'JavaScript', 'HTML5'],
      features: [
        'Responsive design',
        'Smooth scrolling navigation',
        'Modern UI/UX',
        'Contact form integration'
      ],
      liveDemo: '#', // Placeholder - replace with actual URL
      github: '#', // Placeholder - replace with actual URL
      image: 'project-placeholder'
    },
    {
      id: 3,
      title: 'Web Application Project',
      description: 'A comprehensive web application demonstrating full-stack development skills and modern web technologies.',
      technologies: ['React', 'Node.js', 'Python', 'Git'],
      features: [
        'Full-stack architecture',
        'Database integration',
        'API development',
        'User authentication'
      ],
      liveDemo: '#', // Placeholder - replace with actual URL
      github: '#', // Placeholder - replace with actual URL
      image: 'project-placeholder'
    }
  ];

  return (
    <section id="projects" className="section projects">
      <div className="container">
        <h2 className="section-title">Projects</h2>
        
        <div className="projects-grid">
          {projects.map(project => (
            <div key={project.id} className="project-card">
              <div className="project-image">
                <div className="image-placeholder">
                  <i className="fas fa-laptop-code"></i>
                  <span>Project Screenshot</span>
                </div>
              </div>
              
              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                
                <div className="project-technologies">
                  {project.technologies.map((tech, index) => (
                    <span key={index} className="tech-tag">{tech}</span>
                  ))}
                </div>
                
                <div className="project-features">
                  <h4>Key Features:</h4>
                  <ul>
                    {project.features.map((feature, index) => (
                      <li key={index}>{feature}</li>
                    ))}
                  </ul>
                </div>
                
                <div className="project-links">
                  <a 
                    href={project.liveDemo} 
                    className="btn btn-primary"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <i className="fas fa-external-link-alt"></i>
                    Live Demo
                  </a>
                  <a 
                    href={project.github} 
                    className="btn btn-secondary"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <i className="fab fa-github"></i>
                    GitHub
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="projects-note">
          <div className="note-card">
            <i className="fas fa-info-circle"></i>
            <div>
              <h4>Portfolio Note</h4>
              <p>
                This portfolio is a living document. More projects will be added as they are completed. 
                Each project demonstrates different aspects of web development skills and problem-solving abilities.
                Please replace placeholder links with actual project URLs and add screenshots for better visual appeal.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;

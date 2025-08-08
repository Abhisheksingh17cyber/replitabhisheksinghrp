
import React from 'react';
import './Education.css';

const Education = () => {
  const education = [
    {
      id: 1,
      degree: 'Bachelor of Technology',
      field: 'Computer Science Engineering',
      university: 'Babu Banarasi Das University',
      graduationYear: 'Expected 2025', // Placeholder - replace with actual year
      location: 'Lucknow, India',
      description: 'Comprehensive study of computer science fundamentals, programming languages, software engineering, and modern web technologies.',
      coursework: [
        'Data Structures and Algorithms',
        'Object-Oriented Programming',
        'Database Management Systems',
        'Software Engineering',
        'Web Development',
        'Computer Networks',
        'Operating Systems',
        'Software Project Management'
      ],
      achievements: [
        'Participated in TechXplore Project Exhibition',
        'Active involvement in technical projects',
        'Strong academic performance in core subjects'
      ]
    }
  ];

  return (
    <section id="education" className="section education">
      <div className="container">
        <h2 className="section-title">Education</h2>
        
        <div className="education-timeline">
          {education.map(edu => (
            <div key={edu.id} className="education-item">
              <div className="education-marker">
                <div className="marker-icon">
                  <i className="fas fa-graduation-cap"></i>
                </div>
              </div>
              
              <div className="education-content">
                <div className="education-header">
                  <div className="education-main">
                    <h3 className="education-degree">{edu.degree}</h3>
                    <h4 className="education-field">{edu.field}</h4>
                    <h5 className="education-university">{edu.university}</h5>
                  </div>
                  <div className="education-meta">
                    <span className="education-year">{edu.graduationYear}</span>
                    <span className="education-location">{edu.location}</span>
                  </div>
                </div>
                
                <p className="education-description">{edu.description}</p>
                
                <div className="education-details">
                  <div className="coursework-section">
                    <h5>Relevant Coursework:</h5>
                    <div className="coursework-grid">
                      {edu.coursework.map((course, index) => (
                        <span key={index} className="course-tag">{course}</span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="achievements-section">
                    <h5>Key Achievements:</h5>
                    <ul className="achievements-list">
                      {edu.achievements.map((achievement, index) => (
                        <li key={index}>{achievement}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="education-note">
          <div className="note-card">
            <i className="fas fa-info-circle"></i>
            <div>
              <h4>Academic Journey</h4>
              <p>
                My education in Computer Science Engineering at Babu Banarasi Das University 
                has provided a strong foundation in both theoretical concepts and practical 
                applications. The curriculum emphasizes hands-on learning, project-based 
                assignments, and industry-relevant skills that directly contribute to my 
                development as a web developer.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;

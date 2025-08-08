
import React from 'react';
import './Experience.css';

const Experience = () => {
  const experiences = [
    {
      id: 1,
      title: 'Intern',
      company: 'WE HOPE WE CARE FOUNDATION',
      duration: 'May 2024 - August 2024 (3 months)',
      type: 'Internship',
      description: 'Successfully completed a 3-month internship focusing on on-field drives and awareness campaigns. This experience helped develop strong communication, project coordination, and community engagement skills.',
      responsibilities: [
        'Participated in on-field drives and awareness campaigns',
        'Developed communication and interpersonal skills',
        'Gained experience in project coordination and management',
        'Worked collaboratively in team environments',
        'Applied problem-solving skills in real-world scenarios'
      ],
      skills: ['Communication', 'Project Management', 'Team Collaboration', 'Problem Solving', 'Community Engagement']
    }
  ];

  return (
    <section id="experience" className="section experience">
      <div className="container">
        <h2 className="section-title">Experience</h2>
        
        <div className="experience-timeline">
          {experiences.map(experience => (
            <div key={experience.id} className="experience-item">
              <div className="experience-marker">
                <div className="marker-dot"></div>
                <div className="marker-line"></div>
              </div>
              
              <div className="experience-content">
                <div className="experience-header">
                  <div className="experience-title-group">
                    <h3 className="experience-title">{experience.title}</h3>
                    <h4 className="experience-company">{experience.company}</h4>
                  </div>
                  <div className="experience-meta">
                    <span className="experience-duration">{experience.duration}</span>
                    <span className="experience-type">{experience.type}</span>
                  </div>
                </div>
                
                <p className="experience-description">{experience.description}</p>
                
                <div className="experience-responsibilities">
                  <h5>Key Responsibilities & Achievements:</h5>
                  <ul>
                    {experience.responsibilities.map((responsibility, index) => (
                      <li key={index}>{responsibility}</li>
                    ))}
                  </ul>
                </div>
                
                <div className="experience-skills">
                  <h5>Skills Developed:</h5>
                  <div className="skills-tags">
                    {experience.skills.map((skill, index) => (
                      <span key={index} className="skill-tag">{skill}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="experience-note">
          <div className="note-card">
            <i className="fas fa-briefcase"></i>
            <div>
              <h4>Growing Experience</h4>
              <p>
                This section will continue to grow as I gain more professional experience. 
                Each role contributes to my development as a web developer and professional. 
                The skills gained from diverse experiences, including non-technical roles, 
                are valuable in creating well-rounded solutions and effective team collaboration.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;

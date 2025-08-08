
import React from 'react';
import './Certifications.css';

const Certifications = () => {
  const certifications = [
    {
      id: 1,
      name: 'WE HOPE WE CARE FOUNDATION (Internship)',
      issuer: 'WE HOPE WE CARE FOUNDATION',
      date: 'May 2024 - August 2024 (3 months)',
      type: 'Internship Certificate',
      description: 'Successfully completed a 3-month internship program focusing on on-field drives and awareness campaigns.',
      icon: 'fas fa-certificate'
    },
    {
      id: 2,
      name: 'CERTIFICATE OF PARTICIPATION - TechXplore - A Project Exhibition',
      issuer: 'School of Engineering, BBD University',
      date: 'August 22, 2024',
      type: 'Participation Certificate',
      description: 'Participated in TechXplore project exhibition, showcasing innovative technical solutions and projects.',
      icon: 'fas fa-trophy'
    },
    {
      id: 3,
      name: 'Semrush SEO Crash Course with Brian Dean',
      issuer: 'Semrush Academy',
      date: 'Completed',
      type: 'Online Course',
      description: 'Comprehensive course covering SEO fundamentals, keyword research, and optimization strategies.',
      icon: 'fas fa-search'
    },
    {
      id: 4,
      name: 'Content-Led SEO with Brian Dean',
      issuer: 'Semrush Academy',
      date: 'Completed',
      type: 'Online Course',
      description: 'Advanced course focused on content strategy for SEO and creating high-ranking content.',
      icon: 'fas fa-edit'
    },
    {
      id: 5,
      name: 'AI-Powered Shopping Ads Certification',
      issuer: 'Google',
      date: 'Completed',
      type: 'Professional Certification',
      description: 'Certification in Google AI-powered shopping ads, covering advanced advertising strategies and optimization.',
      icon: 'fab fa-google'
    }
  ];

  return (
    <section id="certifications" className="section certifications">
      <div className="container">
        <h2 className="section-title">Certifications</h2>
        
        <div className="certifications-grid">
          {certifications.map(cert => (
            <div key={cert.id} className="certification-card">
              <div className="cert-icon">
                <i className={cert.icon}></i>
              </div>
              
              <div className="cert-content">
                <div className="cert-header">
                  <h3 className="cert-name">{cert.name}</h3>
                  <span className="cert-type">{cert.type}</span>
                </div>
                
                <div className="cert-details">
                  <div className="cert-issuer">
                    <i className="fas fa-building"></i>
                    <span>{cert.issuer}</span>
                  </div>
                  
                  <div className="cert-date">
                    <i className="fas fa-calendar-alt"></i>
                    <span>{cert.date}</span>
                  </div>
                </div>
                
                <p className="cert-description">{cert.description}</p>
                
                <div className="cert-verification">
                  <span className="verification-badge">
                    <i className="fas fa-check-circle"></i>
                    Verified
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="certifications-summary">
          <div className="summary-stats">
            <div className="stat-item">
              <div className="stat-number">{certifications.length}</div>
              <div className="stat-label">Total Certifications</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">3</div>
              <div className="stat-label">Online Courses</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">1</div>
              <div className="stat-label">Google Certification</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">1</div>
              <div className="stat-label">Project Exhibition</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certifications;

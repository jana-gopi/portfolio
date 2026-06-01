import React from 'react';
import './About.css';

export default function About() {
  return (
    <section id="about" className="about-section">
      <h2 className="section-title">About Me</h2>
      
      <div className="grid-2 about-container">
        <div className="about-bio glass-panel">
          <h3 className="bio-subtitle">Strategic Leadership & Technical Depth</h3>
          <p className="bio-text">
            I am a senior data & science executive with over 19 years of hands-on experience architecting intelligence networks, cloud infrastructures, and high-performance teams. Currently leading data science and analytics portfolios at Amazon, I specialize in translating complex technological architectures into quantifiable commercial results.
          </p>
          <p className="bio-text">
            My career spans major industries including technology, e-commerce, banking, and retail. I thrive on leading cross-functional teams through ambiguous problems—whether creating anti-abuse systems, safeguarding IP rights, or scaling generative AI systems.
          </p>
          
          <div className="about-details">
            <div className="detail-item">
              <span className="detail-label">Location:</span>
              <span className="detail-val">Redmond, WA, USA</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Email:</span>
              <span className="detail-val"><a href="mailto:jana.gopi@gmail.com">jana.gopi@gmail.com</a></span>
            </div>
            <div className="detail-item">
              <span className="detail-label">LinkedIn:</span>
              <span className="detail-val"><a href="https://www.linkedin.com/in/jana-gopi" target="_blank" rel="noopener noreferrer">in/jana-gopi</a></span>
            </div>
          </div>
        </div>

        <div className="about-stats-grid">
          <div className="stat-card glass-panel">
            <span className="stat-num text-gradient">19+</span>
            <span className="stat-title">Years Experience</span>
            <span className="stat-desc">Leadership across tech, retail & finance.</span>
          </div>
          
          <div className="stat-card glass-panel">
            <span className="stat-num text-gradient">$800K</span>
            <span className="stat-title">Direct Cloud Savings</span>
            <span className="stat-desc">Through investment system consolidations.</span>
          </div>

          <div className="stat-card glass-panel">
            <span className="stat-num text-gradient">600+</span>
            <span className="stat-title">Credit Unions Integrated</span>
            <span className="stat-desc">In unified real-time transaction nodes.</span>
          </div>

          <div className="stat-card glass-panel">
            <span className="stat-num text-gradient">5+</span>
            <span className="stat-title">Major Amazon Brands</span>
            <span className="stat-desc">Project Zero, Ring, Alexa, Amazon Day.</span>
          </div>
        </div>
      </div>
    </section>
  );
}

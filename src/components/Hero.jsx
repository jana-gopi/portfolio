import React from 'react';
import './Hero.css';

export default function Hero() {
  return (
    <section id="hero" className="hero-section">
      {/* Dynamic Glowing background nodes */}
      <div className="glow-sphere sphere-1"></div>
      <div className="glow-sphere sphere-2"></div>
      
      <div className="hero-content">
        <div className="hero-badge animate-fade">
          <span className="badge-dot"></span>
          Available for Advisory & Leadership
        </div>
        
        <h1 className="hero-title animate-slide-up">
          Hi, I'm <span className="text-gradient">Jana Gopi</span>
        </h1>
        
        <h2 className="hero-subtitle animate-slide-up delay-1">
          Data & Science Leader at <span className="amazon-text">Amazon</span>
        </h2>
        
        <p className="hero-description animate-slide-up delay-2">
          Delivering large-scale data, AI, and science solutions for the tech, retail, and banking industries. Expert in building high-performing global teams, deploying LLM architectures, and translating complex data into strategic business impact.
        </p>

        <div className="hero-tags animate-fade delay-3">
          <span className="hero-tag">AI/LLMs</span>
          <span className="hero-tag">Data Science</span>
          <span className="hero-tag">Cloud Architecture</span>
          <span className="hero-tag">Team Leadership</span>
        </div>
        
        <div className="hero-ctas animate-slide-up delay-3">
          <a href="#contact" className="btn btn-primary" id="hero-cta-contact">
            Get in touch
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="btn-icon">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </a>
          <a href="./Profile.pdf" target="_blank" rel="noopener noreferrer" className="btn btn-secondary" id="hero-cta-cv">
            View PDF Resume
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="btn-icon">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}

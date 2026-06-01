import React, { useState } from 'react';
import './Projects.css';

export default function Projects() {
  const categories = ['All', 'Amazon Products', 'Integrations & Analytics'];
  
  const projects = [
    {
      title: 'Project Zero',
      category: 'Amazon Products',
      company: 'Amazon',
      description: 'Integrity systems and AI-first abuse prevention engines protecting IP rights and ensuring marketplace trust at scale.',
      tags: ['AI Integrity', 'IP Protection', 'Machine Learning', 'Scale'],
      metric: 'High-Volume Trust'
    },
    {
      title: 'Amazon Day',
      category: 'Amazon Products',
      company: 'Amazon',
      description: 'Coordinated shipment bundling services that reduce packaging waste and optimize multi-item delivery schedules.',
      tags: ['GTM Logistics', 'Experimentation', 'Optimization', 'UX Metrics'],
      metric: 'Carbon Footprint Reduction'
    },
    {
      title: 'Ring & Alexa Smart Home GTM',
      category: 'Amazon Products',
      company: 'Amazon',
      description: 'Strategic market entry and data engines supporting smart home integrations, device telemetry, and product positioning.',
      tags: ['GTM Analytics', 'Marketing Data', 'Devices', 'Strategic Vision'],
      metric: 'Global Launch Campaign'
    },
    {
      title: 'Investment System Integration',
      category: 'Integrations & Analytics',
      company: 'Cognizant',
      description: 'Unified three legacy investment terminals (Bloomberg, FactSet) into a single consolidated cloud platform.',
      tags: ['Cloud Migration', 'Data Modeling', 'Bloomberg', 'FactSet'],
      metric: '$800K Annual Savings'
    },
    {
      title: 'Credit Union Cloud Processing',
      category: 'Integrations & Analytics',
      company: 'Cognizant',
      description: 'Developed serverless transaction ingestion engine connecting over 600 independent credit union databases in near-real-time.',
      tags: ['Serverless', 'ETL pipelines', 'High-throughput', 'Oracle/FICO'],
      metric: '600+ Financial Nodes'
    },
    {
      title: 'P&L Reporting & UX Analytics',
      category: 'Integrations & Analytics',
      company: 'Cognizant',
      description: 'Created custom client-side analytics trackers and executive reporting engines to monitor transaction telemetry and UX health.',
      tags: ['UX Telemetry', 'Dashboarding', 'Analytics', 'P&L Views'],
      metric: '+2000 bps CSAT Gain'
    }
  ];

  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects = activeCategory === 'All'
    ? projects
    : projects.filter(p => p.category === activeCategory);

  return (
    <section id="projects" className="projects-section">
      <h2 className="section-title">Key Projects & Portfolios</h2>
      
      {/* Category Tabs */}
      <div className="filter-container">
        {categories.map(cat => (
          <button 
            key={cat} 
            className={`filter-btn ${activeCategory === cat ? 'active' : ''}`}
            onClick={() => setActiveCategory(cat)}
            id={`filter-btn-${cat.toLowerCase().replace(/\s+/g, '-')}`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid of Projects */}
      <div className="projects-grid grid-3">
        {filteredProjects.map((proj, idx) => (
          <div key={proj.title} className="project-card glass-panel" id={`proj-card-${idx}`}>
            <div className="project-card-header">
              <span className="proj-company-badge">{proj.company}</span>
              <span className="proj-metric-badge">{proj.metric}</span>
            </div>
            
            <h3 className="project-card-title">{proj.title}</h3>
            
            <p className="project-card-desc">{proj.description}</p>
            
            <div className="project-card-footer">
              <div className="project-card-tags">
                {proj.tags.map(tag => (
                  <span key={tag} className="proj-card-tag">{tag}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

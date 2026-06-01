import React, { useState } from 'react';
import './Experience.css';

export default function Experience() {
  const experiences = [
    {
      id: 'amazon',
      role: 'Data and Analytics Leader',
      company: 'Amazon',
      period: 'June 2018 - Present (8 years)',
      location: 'Redmond, WA (Greater Seattle Area)',
      tags: ['Data Science', 'AI/LLM Systems', 'Integrity Networks', 'Abuse Prevention', 'GTM Analysis'],
      bullets: [
        'Strategic Technical Leader and Data Scientist architecting large-scale integrity networks, complex data pipelines, and AI-first solutions.',
        'Expert in abuse prevention, intellectual property protection, GTM marketing analytics, and cloud experimentation.',
        'Partnered with cross-functional teams to build high-volume product trust architectures and operational frameworks.',
        'Led key customer-facing launches for high-profile portfolios including Project Zero, Amazon Day, Amazon Pantry, Ring Doorbells, and Alexa Smart Home products GTM.'
      ]
    },
    {
      id: 'cog-mgr',
      role: 'Data Engineering and Analytics Program Manager',
      company: 'Cognizant',
      period: 'July 2015 - May 2018 (2 years 11 months)',
      location: 'Seattle, WA',
      tags: ['Program Management', 'Bloomberg/FactSet Migration', 'Data Modeling', 'FICO Risk Schemas'],
      bullets: [
        'Orchestrated the migration and consolidation of three concurrent legacy investment platforms (Bloomberg, FactSet) into a singular, high-performance data plane, delivering $800K in annual savings.',
        'Accelerated critical financial consolidation cycles by 6 weeks by introducing optimized modern data models and automated verification pipelines.',
        'Architected plug-and-play risk evaluation schemas using Oracle and FICO, improving enterprise P&L visibility and raising executive satisfaction by 50%.'
      ]
    },
    {
      id: 'cog-lead',
      role: 'Data Engineering and Analytics Lead',
      company: 'Cognizant',
      period: 'November 2011 - June 2015 (3 years 8 months)',
      location: 'Chennai, India',
      tags: ['Serverless Architectures', 'Financial Integration', 'Real-time Processing', 'Hybrid Cloud'],
      bullets: [
        'Designed and deployed a highly available hybrid processing engine to integrate, ingest, and process financial metrics from 600+ independent credit unions.',
        'Constructed serverless cloud components to handle high-frequency transactions, generating near-real-time analytical reports for millions of users.'
      ]
    },
    {
      id: 'cog-dev',
      role: 'Senior Business Intelligence Developer',
      company: 'Cognizant',
      period: 'December 2006 - October 2011 (4 years 11 months)',
      location: 'Chennai, India',
      tags: ['BI Systems', 'P&L Reporting', 'Web Analytics', 'UX Telemetry'],
      bullets: [
        'Architected core structural reporting frameworks for executive P&L views, boosting operational customer satisfaction by 2000 bps post-deployment.',
        'Designed and implemented the company’s first browser telemetry and webpage analytics tool to track user experience and conversion indicators.'
      ]
    }
  ];

  const [expandedId, setExpandedId] = useState('amazon');

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section id="experience" className="experience-section">
      <h2 className="section-title">Professional Experience</h2>
      
      <div className="timeline">
        {experiences.map((exp, idx) => {
          const isExpanded = expandedId === exp.id;
          return (
            <div 
              key={exp.id} 
              className={`timeline-item ${isExpanded ? 'active' : ''}`}
            >
              {/* Connector Dot */}
              <div className="timeline-dot-wrapper">
                <div className="timeline-dot"></div>
                {idx !== experiences.length - 1 && <div className="timeline-line"></div>}
              </div>

              {/* Card Body */}
              <div 
                className="timeline-card glass-panel"
                onClick={() => toggleExpand(exp.id)}
                id={`exp-card-${exp.id}`}
              >
                <div className="timeline-header">
                  <div className="header-meta">
                    <span className="exp-period">{exp.period}</span>
                    <span className="exp-location">{exp.location}</span>
                  </div>
                  <div className="header-title-row">
                    <h3 className="exp-role">{exp.role}</h3>
                    <span className="exp-company">{exp.company}</span>
                  </div>
                </div>

                <div className="exp-tags">
                  {exp.tags.map(tag => (
                    <span key={tag} className="exp-tag">{tag}</span>
                  ))}
                </div>

                {/* Collapsible Content */}
                <div className={`exp-details ${isExpanded ? 'expanded' : ''}`}>
                  <ul className="bullets-list">
                    {exp.bullets.map((bullet, i) => (
                      <li key={i} className="bullet-item">{bullet}</li>
                    ))}
                  </ul>
                </div>

                <div className="expand-indicator">
                  <span>{isExpanded ? 'Collapse Details' : 'Expand Details'}</span>
                  <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    fill="none" 
                    viewBox="0 0 24 24" 
                    strokeWidth={2.5} 
                    stroke="currentColor" 
                    className={`chevron-icon ${isExpanded ? 'rotate' : ''}`}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                  </svg>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

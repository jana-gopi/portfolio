import React from 'react';
import './Skills.css';

export default function Skills() {
  const skillCategories = [
    {
      title: 'Core Leadership Domains',
      icon: '🧠',
      skills: ['Data Science Leadership', 'Global Team Nurturing', 'Data Governance', 'GTM Strategy', 'Cross-Functional Collaboration', 'Stakeholder Management']
    },
    {
      title: 'Science & Data Engineering',
      icon: '⚙️',
      skills: ['Large Language Models (LLMs)', 'Data Modeling', 'ETL Pipelines', 'Integrity Systems', 'Cloud Computing', 'A/B Testing & Experimentation']
    },
    {
      title: 'Tools & Technologies',
      icon: '💻',
      skills: ['Python', 'R Programming', 'Oracle SQL', 'FICO Modeler', 'Snowflake', 'Tableau Visualization']
    }
  ];

  return (
    <section id="skills" className="skills-section">
      <h2 className="section-title">Core Competencies</h2>
      
      <div className="skills-container grid-3">
        {skillCategories.map(cat => (
          <div key={cat.title} className="skills-card glass-panel">
            <div className="skills-card-header">
              <span className="skills-card-icon">{cat.icon}</span>
              <h3 className="skills-card-title">{cat.title}</h3>
            </div>
            
            <div className="skills-list">
              {cat.skills.map(skill => (
                <div key={skill} className="skills-item">
                  <span className="skills-dot"></span>
                  <span className="skills-name">{skill}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

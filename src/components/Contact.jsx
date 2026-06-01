import React, { useState } from 'react';
import './Contact.css';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus('Please fill in all required fields.');
      return;
    }
    // Simulate submission
    setStatus('Thank you! Your message has been sent successfully.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <section id="contact" className="contact-section">
      <h2 className="section-title">Get In Touch</h2>
      
      <div className="grid-2 contact-wrapper">
        <div className="contact-info-panel">
          <h3 className="contact-heading">Let's Connect</h3>
          <p className="contact-description">
            I am always open to discussing data strategy, advisory requests, leadership roles, or local community partnerships.
          </p>

          <div className="contact-cards">
            <div className="info-card glass-panel">
              <span className="info-icon">📧</span>
              <div className="info-details">
                <span className="info-title">Email</span>
                <a href="mailto:jana.gopi@gmail.com" className="info-value">jana.gopi@gmail.com</a>
              </div>
            </div>

            <div className="info-card glass-panel">
              <span className="info-icon">📍</span>
              <div className="info-details">
                <span className="info-title">Location</span>
                <span className="info-value">Redmond, WA, USA</span>
              </div>
            </div>
          </div>

          <div className="volunteer-panel glass-panel">
            <h4 className="volunteer-title">Advisory & Volunteering</h4>
            
            <div className="vol-item">
              <span className="vol-badge">Community</span>
              <div>
                <h5 className="vol-name">Facilities Advisory Committee</h5>
                <p className="vol-org">Lake Washington School District</p>
                <p className="vol-desc">Advising the board on facilities planning and infrastructure renewal.</p>
              </div>
            </div>

            <div className="vol-item">
              <span className="vol-badge">Education</span>
              <div>
                <h5 className="vol-name">Course Instructor</h5>
                <p className="vol-org">Redmond Tamil School</p>
                <p className="vol-desc">Teaching language and heritage courses to local youth.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="contact-form-panel glass-panel">
          <h3 className="contact-heading">Send a Message</h3>
          <form onSubmit={handleSubmit} className="contact-form">
            <div className="form-group">
              <label htmlFor="form-name">Name *</label>
              <input 
                type="text" 
                id="form-name" 
                name="name" 
                value={formData.name}
                onChange={handleChange} 
                required 
                placeholder="Your Name"
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="form-email">Email *</label>
              <input 
                type="email" 
                id="form-email" 
                name="email" 
                value={formData.email}
                onChange={handleChange} 
                required 
                placeholder="your.email@example.com"
              />
            </div>

            <div className="form-group">
              <label htmlFor="form-subject">Subject</label>
              <input 
                type="text" 
                id="form-subject" 
                name="subject" 
                value={formData.subject}
                onChange={handleChange} 
                placeholder="How can I help you?"
              />
            </div>

            <div className="form-group">
              <label htmlFor="form-message">Message *</label>
              <textarea 
                id="form-message" 
                name="message" 
                rows="5" 
                value={formData.message}
                onChange={handleChange} 
                required 
                placeholder="Your message details..."
              />
            </div>

            <button type="submit" className="btn btn-primary form-submit-btn" id="contact-form-submit">
              Send Message
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="btn-icon">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
              </svg>
            </button>
            
            {status && (
              <p className={`form-status ${status.includes('successfully') ? 'success' : 'error'}`}>
                {status}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

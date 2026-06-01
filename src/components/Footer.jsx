import React from 'react';
import './Footer.css';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer glass-panel">
      <div className="footer-container">
        <div className="footer-left">
          <p className="copyright">
            © {new Date().getFullYear()} Jana Gopi. All rights reserved.
          </p>
          <p className="footer-tagline">Data & Analytics Leadership at Scale</p>
        </div>

        <div className="footer-right">
          <div className="social-links">
            <a href="mailto:jana.gopi@gmail.com" aria-label="Email Jana" className="social-icon-btn">
              📧
            </a>
            <a href="https://www.linkedin.com/in/jana-gopi" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn Profile" className="social-icon-btn">
              in
            </a>
          </div>

          <button onClick={scrollToTop} className="back-to-top-btn" aria-label="Scroll to top" id="footer-back-to-top">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="top-arrow-icon">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 15.75l7.5-7.5 7.5 7.5" />
            </svg>
          </button>
        </div>
      </div>
    </footer>
  );
}

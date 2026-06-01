import React, { useState, useEffect } from 'react';
import './Header.css';

export default function Header() {
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(prev => !prev);
  };

  return (
    <header className={`header glass-panel ${isScrolled ? 'scrolled' : ''}`}>
      <div className="header-container">
        <a href="#hero" className="logo" id="header-logo-link">
          <span className="logo-bracket">&lt;</span>
          <span className="logo-text">JG</span>
          <span className="logo-bracket">/&gt;</span>
        </a>

        {/* Desktop Nav */}
        <nav className="desktop-nav">
          <a href="#about" className="nav-link" id="nav-link-about">About</a>
          <a href="#experience" className="nav-link" id="nav-link-experience">Experience</a>
          <a href="#projects" className="nav-link" id="nav-link-projects">Projects</a>
          <a href="#skills" className="nav-link" id="nav-link-skills">Skills</a>
          <a href="#contact" className="nav-link" id="nav-link-contact">Contact</a>
        </nav>

        <div className="header-actions">
          {/* Theme Toggle Button */}
          <button 
            onClick={toggleTheme} 
            className="theme-toggle" 
            aria-label="Toggle light/dark theme"
            id="theme-toggle-btn"
          >
            {theme === 'dark' ? (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="theme-icon">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.223l-1.591 1.591M5.25 12H3m4.223-4.773L5.632 5.632M12 7.5a4.5 4.5 0 100 9 4.5 4.5 0 000-9z" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="theme-icon">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z" />
              </svg>
            )}
          </button>

          {/* Hamburger Menu Icon */}
          <button 
            className={`hamburger-menu ${isMobileMenuOpen ? 'active' : ''}`} 
            onClick={toggleMobileMenu}
            aria-label="Toggle mobile menu"
            id="mobile-menu-toggle-btn"
          >
            <span className="bar"></span>
            <span className="bar"></span>
            <span className="bar"></span>
          </button>
        </div>
      </div>

      {/* Mobile Nav Overlay */}
      <div className={`mobile-nav glass-panel ${isMobileMenuOpen ? 'open' : ''}`}>
        <nav className="mobile-nav-links">
          <a href="#about" onClick={toggleMobileMenu} className="mobile-nav-link" id="mob-link-about">About</a>
          <a href="#experience" onClick={toggleMobileMenu} className="mobile-nav-link" id="mob-link-experience">Experience</a>
          <a href="#projects" onClick={toggleMobileMenu} className="mobile-nav-link" id="mob-link-projects">Projects</a>
          <a href="#skills" onClick={toggleMobileMenu} className="mobile-nav-link" id="mob-link-skills">Skills</a>
          <a href="#contact" onClick={toggleMobileMenu} className="mobile-nav-link" id="mob-link-contact">Contact</a>
        </nav>
      </div>
    </header>
  );
}

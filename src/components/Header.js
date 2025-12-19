import React from 'react';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M3 21V9L12 2L21 9V21H14V14H10V21H3Z" fill="#2563EB" stroke="#2563EB" strokeWidth="2"/>
          </svg>
          <span className="logo-text">Real Trust</span>
        </div>
        <nav className="nav">
          <a href="#home" className="nav-link">HOME</a>
          <a href="#services" className="nav-link">SERVICES</a>
          <a href="#projects" className="nav-link">ABOUT PROJECTS</a>
          <a href="#testimonials" className="nav-link">TESTIMONIALS</a>
        </nav>
        <button className="contact-btn">CONTACT</button>
      </div>
    </header>
  );
};

export default Header;


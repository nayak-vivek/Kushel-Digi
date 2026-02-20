import React from 'react';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="container">
        <nav className="nav">
          <div className="logo-wrapper">
            <div className="logo-icon">KD</div>
            <div className="logo-text">
              <div className="logo-title">Kushel Digi</div>
              <div className="logo-subtitle">Solutions</div>
            </div>
          </div>
          <ul className="nav-menu">
            <li><a href="#about">ABOUT US</a></li>
            <li><a href="#services">SERVICES</a></li>
            <li><a href="#portfolio">OUR PORTFOLIO</a></li>
            <li><a href="#testimonials">TESTIMONIALS</a></li>
            <li><a href="#contact">CONTACT US</a></li>
          </ul>
          <a href="tel:9045301702" className="header-cta">
            CALL NOW : 9045301702
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Header;

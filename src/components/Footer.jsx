import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="footer-logo-wrapper">
              <div className="footer-logo-icon">KD</div>
              <div className="footer-logo-text">
                <div className="footer-logo-title">Kushel Digi</div>
                <div className="footer-logo-subtitle">Solutions</div>
              </div>
            </div>
            
            <div className="footer-contact-info">
              <div className="footer-contact-item">
                <div className="footer-contact-icon">
                  <i className="fas fa-map-marker-alt"></i>
                </div>
                <span>G-9,First Floor, Sector 63, Noida</span>
              </div>
              <div className="footer-contact-item">
                <div className="footer-contact-icon">
                  <i className="fas fa-envelope"></i>
                </div>
                <span>Shubham@Kusheldigi.Com</span>
              </div>
              <div className="footer-contact-item">
                <div className="footer-contact-icon">
                  <i className="fas fa-phone-alt"></i>
                </div>
                <span>9045301702</span>
              </div>
            </div>
          </div>
          
          <div className="footer-column">
            <h4>Quick Links</h4>
            <ul className="footer-links">
              <li><a href="#about">About Us</a></li>
              <li><a href="#insights">Insights</a></li>
              <li><a href="#blog">Blog</a></li>
            </ul>
          </div>
          
          <div className="footer-column">
            <h4>Services</h4>
            <ul className="footer-links">
              <li><a href="#ui-ux">UI/UX Design</a></li>
              <li><a href="#web-dev">Web Development</a></li>
              <li><a href="#ecommerce">E-commerce</a></li>
            </ul>
          </div>
          
          <div className="footer-column">
            <h4>Legal</h4>
            <ul className="footer-links">
              <li><a href="#privacy">Privacy Policy</a></li>
              <li><a href="#sitemap">Sitemap</a></li>
            </ul>
          </div>
        </div>
        
        <div className="footer-bottom">
          <div className="footer-copyright">
            © 2023 Kusheldigi. All rights reserved.
          </div>
          
          <div className="footer-legal">
            <a href="#about">About Us</a>
            <span style={{ color: 'rgba(255, 255, 255, 0.3)' }}>|</span>
            <a href="#insights">Insights</a>
            <span style={{ color: 'rgba(255, 255, 255, 0.3)' }}>|</span>
            <a href="#blog">Blog</a>
            <span style={{ color: 'rgba(255, 255, 255, 0.3)' }}>|</span>
            <a href="#privacy">Privacy Policy</a>
            <span style={{ color: 'rgba(255, 255, 255, 0.3)' }}>|</span>
            <a href="#sitemap">Sitemap</a>
          </div>
          
          <div className="footer-social">
            <span className="footer-social-label">Follow Us On</span>
            <div className="social-links">
              <a href="#dribbble" className="social-link" aria-label="Dribbble">
                <i className="fab fa-dribbble"></i>
              </a>
              <a href="#facebook" className="social-link" aria-label="Facebook">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="#instagram" className="social-link" aria-label="Instagram">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="#linkedin" className="social-link" aria-label="LinkedIn">
                <i className="fab fa-linkedin-in"></i>
              </a>
              <a href="#pinterest" className="social-link" aria-label="Pinterest">
                <i className="fab fa-pinterest-p"></i>
              </a>
              <a href="#medium" className="social-link" aria-label="Medium">
                <i className="fab fa-medium-m"></i>
              </a>
              <a href="#twitter" className="social-link" aria-label="Twitter">
                <i className="fab fa-twitter"></i>
              </a>
              <a href="#youtube" className="social-link" aria-label="YouTube">
                <i className="fab fa-youtube"></i>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

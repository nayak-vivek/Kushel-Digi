import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-grid">
          <div className="hero-content">
            <p className="hero-subtitle">Welcome to Kushel Digi</p>
            <h1 className="hero-title">
              Revolutionising your business<br />through Technology.
            </h1>
            <p className="hero-description">
              Hire a top global talent to grow your business !
            </p>
            <div className="hero-buttons">
              <button className="btn-dark">QUICK ENQUIRY</button>
              <button className="btn-blue">
                <i className="fas fa-phone-alt"></i> 9045301702
              </button>
            </div>
            <div className="hero-services">
              <div className="service-item">
                <i className="fas fa-palette"></i>
                UI/UX DESIGN
              </div>
              <div className="service-item">
                <i className="fas fa-code"></i>
                WEBSITE & APP DEVELOPMENT
              </div>
              <div className="service-item">
                <i className="fas fa-shopping-cart"></i>
                E-COMMERCE DEVELOPMENT
              </div>
            </div>
          </div>
          <div className="hero-form-wrapper">
            <div className="hero-form">
              <h3>Hire A Top Global Talent To Grow Your Business !</h3>
              <p className="form-subtitle">Get Free Quote</p>
              <form>
                <div className="form-row">
                  <input type="text" placeholder="Your Name*" required />
                  <input type="tel" placeholder="Phone Number*" required />
                </div>
                <div className="form-row">
                  <input type="email" placeholder="Email Address" />
                  <select required>
                    <option value="">Services</option>
                    <option value="ui-ux">UI/UX Design</option>
                    <option value="web-dev">Website Development</option>
                    <option value="app-dev">App Development</option>
                    <option value="ecommerce">E-commerce</option>
                  </select>
                </div>
                <p className="form-section-title">Additional Details</p>
                <div className="form-row">
                  <input type="text" placeholder="Select Budget" />
                  <input type="text" placeholder="Best Start Date" />
                </div>
                <button type="submit" className="btn-submit">
                  Send a Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

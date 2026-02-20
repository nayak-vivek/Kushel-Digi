import React from 'react';
import './About.css';

const About = () => {
  return (
    <section id="about" className="section about">
      <div className="container about-container">
        
        <div className="about-content">
          <div className="about-left">
            <p className="about-label">About us</p>
            <h2 className="about-title">
              Hire Top Website<br />Designers & Developers
            </h2>
            <p className="about-description">
              If you're looking to hire expert website designers and developers, you've come to the right place to construct a website that stands out in aesthetics and functionality. We have the ability to offer a wide range of services. As we have a comprehensive understanding of website design and exposure across sectors all over the world, we also build websites that provide customers with the best first impression on digital platforms. Here's what we look for when hiring web designers to revitalize your company's online presence.
            </p>
            <div className="about-cta">
              <button className="btn-enquiry">
                <i className="fas fa-envelope"></i> Quick enquiry
              </button>
            </div>
          </div>
          
          <div className="about-features">
            <div className="feature-box">
              <div className="feature-icon">
                <i className="fas fa-paint-brush"></i>
              </div>
              <h3>Great UI / UX</h3>
              <p>Our designs have great UI which results in great UX as well.</p>
            </div>
            <div className="feature-box">
              <div className="feature-icon">
                <i className="fas fa-search"></i>
              </div>
              <h3>SEO Friendly</h3>
              <p>Our websites are built with features to help your website rank higher.</p>
            </div>
            <div className="feature-box">
              <div className="feature-icon">
                <i className="fas fa-code"></i>
              </div>
              <h3>Clean Coding</h3>
              <p>Coding is kept clean and optimised as per industry standard.</p>
            </div>
            <div className="feature-box">
              <div className="feature-icon">
                <i className="fas fa-mobile-alt"></i>
              </div>
              <h3>Responsive Design</h3>
              <p>Our Designs are device friendly across all platforms and screen sizes.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

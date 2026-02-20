import React, { useState } from 'react';
import './Contact.css';

const Contact = () => {
  const [activeTab, setActiveTab] = useState('address');

  return (
    <section id="contact" className="section contact">
      <div className="consultation-banner">
        <div className="container">
          <h2>Get Free Consultation</h2>
          <p>Book An Appoinment With Our Team Through Google Meet / Zoom Call</p>
          <button className="btn-schedule">
            Schedule a meeting <i className="fas fa-arrow-right"></i>
          </button>
        </div>
      </div>
      
      <div className="contact-content">
        <div className="container">
          <div className="contact-grid">
            <div className="contact-form-section">
              <h2>Contact Us</h2>
              <p className="contact-subtitle">
                Please Complete The Below Form. We Will Get In Touch With You
              </p>
              
              <form className="contact-form">
                <div className="form-row">
                  <input type="text" placeholder="Name*" required />
                  <input type="tel" placeholder="Phone Number*" required />
                </div>
                <div className="form-row">
                  <input type="email" placeholder="Email Address*" required />
                  <input type="text" placeholder="Location" />
                </div>
                <input type="text" placeholder="Business Name" />
                <textarea placeholder="Message" rows="5"></textarea>
                
                <div className="recaptcha-wrapper">
                  <div className="recaptcha-box">
                    <input type="checkbox" id="recaptcha" />
                    <label htmlFor="recaptcha">I'm not a robot</label>
                    <div className="recaptcha-logo">
                      <i className="fas fa-shield-alt"></i>
                    </div>
                  </div>
                </div>
                
                <button type="submit" className="btn-submit">
                  Submit <i className="fas fa-arrow-right"></i>
                </button>
              </form>
            </div>
            
            <div className="contact-info-section">
              <div className="info-tabs">
                <button 
                  className={`tab ${activeTab === 'address' ? 'active' : ''}`}
                  onClick={() => setActiveTab('address')}
                >
                  Address
                </button>
                <button 
                  className={`tab ${activeTab === 'maps' ? 'active' : ''}`}
                  onClick={() => setActiveTab('maps')}
                >
                  Google Maps
                </button>
              </div>
              
              <div className="info-content">
                {activeTab === 'address' && (
                  <div className="info-list">
                    <div className="info-item">
                      <div className="info-icon">
                        <i className="fas fa-map-marker-alt"></i>
                      </div>
                      <div className="info-text">
                        <h4>OUR LOCATION</h4>
                        <p>G-9,First Floor, Sector 63, Noida</p>
                      </div>
                    </div>
                    
                    <div className="info-item">
                      <div className="info-icon">
                        <i className="fas fa-envelope"></i>
                      </div>
                      <div className="info-text">
                        <h4>SEND US MAIL</h4>
                        <p>Info@Kusheldigi.Com</p>
                      </div>
                    </div>
                    
                    <div className="info-item">
                      <div className="info-icon">
                        <i className="fas fa-phone-alt"></i>
                      </div>
                      <div className="info-text">
                        <h4>CALL US</h4>
                        <p>+91 9045301702</p>
                      </div>
                    </div>
                  </div>
                )}
                
                {activeTab === 'maps' && (
                  <div className="map-placeholder">
                    <i className="fas fa-map-marked-alt"></i>
                    <p>Google Maps Integration</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

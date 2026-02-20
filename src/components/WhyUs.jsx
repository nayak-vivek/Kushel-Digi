import React from 'react';
import './WhyUs.css';
import p4 from '../images/p4.jpeg';

const WhyUs = () => {
  const reasons = [
    '99.9% Uptime with web acceleration. Caching and compression enabled High-Traffic Websites & Apps development service to scale up sales and support hundreds of thousands of users in a fast, reliable manner.',
    'Clear terms and conditions, Robust data security to protect your customers\' information. Providing Complete Ownership and Control your project. No Fake Commitment, Delivery on time',
    'Free Website Audit, Quick Review, 24x7 tech support. Easy to use complete Website Application end-to-end Analytics With Accelerated Mobile Pages (AMP)',
    'Use of Latest technologies like React Web Development, Vue JS Web Development, NodeJS Web Developers for web development & Website design service in India.',
    'Website UX Ui Design, Wireframing, Prototyping in figma before actually developing the webpages to make sure we\'re heading towards the right direction.'
  ];

  return (
    <section className="section why-us">
      <div className="container">
        <div className="why-us-content">
          <div className="why-us-left">
            <h2 className="why-us-title">WE ARE KNOW FOR</h2>
            
            <div className="why-us-list">
              {reasons.map((reason, index) => (
                <div key={index} className="why-us-item">
                  <div className="check-icon">
                    <i className="fas fa-check-circle"></i>
                  </div>
                  <p>{reason}</p>
                </div>
              ))}
            </div>
            
            <button className="btn-call-now">
              CALL NOW <i className="fas fa-arrow-right"></i>
            </button>
          </div>
          
          <div className="why-us-right">
            <div className="person-image">
              <div className="person-circle">
                <img src={p4} alt="Team member" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyUs;

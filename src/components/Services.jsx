import React from 'react';
import './Services.css';

const Services = () => {
  const services = [
    {
      title: 'UI/UX Design',
      description: 'An ordinary solution can dominate the Industry with significant design which is why, We at Kushel Digi make sure to provide you with innovative and user-friendly designs. User interface and User Experience design is an integral part of any digital marketing strategy and online enterprise.',
      icon: 'fas fa-palette'
    },
    {
      title: 'e-commerce development',
      description: 'The growth of any business requires the use of e-commerce as a channel and instrument. Everything is now easy to reach and merely a click away. E-commerce solutions have made the relationship between the client and the consumer more effective and user-friendly.',
      icon: 'fas fa-shopping-cart'
    },
    {
      title: 'webSITE & APP development',
      description: 'Our team of experts strives to develop the ideal website in accordance with your needs and expectations. Having a website for your business increases your credibility and awareness among the audiences. We have an excellent team dedicated to design and develop a SEO-friendly and E-commerce website.',
      icon: 'fas fa-laptop-code'
    }
  ];

  return (
    <section id="services" className="section services">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Our Services</h2>
          <p className="section-subtitle">We are expert in</p>
        </div>
        
        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card">
              <div className="service-image">
                <i className={service.icon}></i>
              </div>
              <div className="service-content">
                <h3 className="service-title">{service.title}</h3>
                <p className="service-description">{service.description}</p>
                <a href="#learn-more" className="service-link">
                  learn more <i className="fas fa-arrow-right"></i>
                </a>
              </div>
            </div>
          ))}
        </div>
        
        <div style={{ textAlign: 'center', marginTop: '60px' }}>
          <button className="btn-dark" style={{ padding: '16px 48px', fontSize: '1rem', background: '#2C3E50', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'inline-flex', alignItems: 'center', gap: '10px' }}>
            Get Started <i className="fas fa-arrow-right"></i>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Services;

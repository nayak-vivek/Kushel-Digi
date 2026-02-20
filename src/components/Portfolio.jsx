import React, { useState } from 'react';
import './Portfolio.css';
import plan from '../images/plan.jpg';
import security from '../images/security.jpg';
import tech from '../images/tech.jpg';
import manvr from '../images/manvr.avif';

const Portfolio = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const projects = [
    {
      title: 'www.2ndAmendment.com',
      description: 'Lorem Ipsum is simply dummy',
      image: plan
    },
    {
      title: 'www.kickeez.com',
      description: 'Lorem Ipsum is simply dummy',
      image: security
    },
    {
      title: 'www.example3.com',
      description: 'Lorem Ipsum is simply dummy',
      image: tech
    },
    {
      title: 'www.example4.com',
      description: 'Lorem Ipsum is simply dummy',
      image: manvr
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 2 >= projects.length ? 0 : prev + 2));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 2 < 0 ? Math.max(0, projects.length - 2) : prev - 2));
  };

  const goToSlide = (index) => {
    setCurrentSlide(index * 2);
  };

  return (
    <section id="portfolio" className="section portfolio">
      <div className="portfolio-bg-text">OUR PORTFOLIO</div>
      <div className="container">
        <div className="portfolio-header">
          <h2 className="section-title">OUR PORTFOLIO</h2>
          <p className="section-subtitle">
            We design project designed with passion on time,<br />
            within budget of full value
          </p>
        </div>
        
        <div className="portfolio-carousel">
          <button className="carousel-arrow carousel-arrow-left" onClick={prevSlide}>
            <i className="fas fa-chevron-left"></i>
          </button>
          
          <div className="portfolio-slider">
            <div className="portfolio-grid" style={{ transform: `translateX(-${currentSlide * 50}%)` }}>
              {projects.map((project, index) => (
                <div key={index} className="portfolio-card">
                  <div className="portfolio-image-wrapper">
                    <div className="portfolio-image">
                      <img src={project.image} alt={project.title} />
                    </div>
                    <button className="portfolio-link-btn">
                      <i className="fas fa-arrow-right"></i>
                    </button>
                  </div>
                  <div className="portfolio-content">
                    <h3 className="portfolio-title">{project.title}</h3>
                    <p className="portfolio-description">{project.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <button className="carousel-arrow carousel-arrow-right" onClick={nextSlide}>
            <i className="fas fa-chevron-right"></i>
          </button>
        </div>
        
        <div className="carousel-dots">
          {[...Array(Math.ceil(projects.length / 2))].map((_, index) => (
            <button
              key={index}
              className={`dot ${currentSlide / 2 === index ? 'active' : ''}`}
              onClick={() => goToSlide(index)}
            ></button>
          ))}
        </div>
        
        <div className="portfolio-cta">
          <button className="btn-blue">
            Let's Get Together <i className="fas fa-arrow-right"></i>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;

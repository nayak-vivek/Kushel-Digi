import React, { useState } from 'react';
import './Testimonials.css';
import p1 from '../images/p1.avif';
import p2 from '../images/p2.jpg';
import p3 from '../images/p3.jpg';

const Testimonials = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const testimonials = [
    {
      name: 'Harriet Mitchell',
      role: 'Director of inbrew',
      text: 'Lorem ipsum is simply dummy text of the printing & Typesetting industry. lorem ipsum has been the industry\'s standard dummy text ever since the 1500s, an unknown printer took a gallery.',
      avatar: p1,
      hasVideo: true
    },
    {
      name: 'John Anderson',
      role: 'CEO of TechCorp',
      text: 'Lorem ipsum is simply dummy text of the printing & Typesetting industry. lorem ipsum has been the industry\'s standard dummy text ever since the 1500s, an unknown printer took a gallery.',
      avatar: p2,
      hasVideo: true
    },
    {
      name: 'Sarah Williams',
      role: 'Marketing Director',
      text: 'Lorem ipsum is simply dummy text of the printing & Typesetting industry. lorem ipsum has been the industry\'s standard dummy text ever since the 1500s, an unknown printer took a gallery.',
      avatar: p3,
      hasVideo: true
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  return (
    <section id="testimonials" className="section testimonials">
      <div className="container">
        <div className="testimonials-header">
          <p className="testimonials-label">TESTIMONIALS</p>
          <h2 className="section-title">OUR HAPPY CLIENT SAY</h2>
        </div>
        
        <div className="testimonials-content">
          <div className="testimonial-left">
            <div className="testimonial-avatar">
              <div className="avatar-circle">
                <img src={testimonials[currentSlide].avatar} alt={testimonials[currentSlide].name} />
              </div>
              <div className="avatar-nav">
                <button className="avatar-nav-btn" onClick={prevSlide}>
                  <i className="fas fa-chevron-left"></i>
                </button>
                <button className="avatar-nav-btn active" onClick={nextSlide}>
                  <i className="fas fa-chevron-right"></i>
                </button>
              </div>
            </div>
            
            <div className="testimonial-text">
              <p>{testimonials[currentSlide].text}</p>
            </div>
            
            <div className="testimonial-author">
              <h3>{testimonials[currentSlide].name}</h3>
              <p>{testimonials[currentSlide].role}</p>
            </div>
            
            <div className="testimonial-dots">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  className={`dot ${currentSlide === index ? 'active' : ''}`}
                  onClick={() => goToSlide(index)}
                ></button>
              ))}
            </div>
          </div>
          
          <div className="testimonial-right">
            <div className="video-wrapper">
              <div className="video-placeholder">
                <img src={testimonials[currentSlide].avatar} alt={testimonials[currentSlide].name} />
                <div className="video-overlay">
                  <button className="play-button">
                    <i className="fas fa-play"></i>
                  </button>
                </div>
              </div>
              <div className="video-dots">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    className={`dot ${currentSlide === index ? 'active' : ''}`}
                    onClick={() => goToSlide(index)}
                  ></button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

import React, { useRef } from 'react';
import './Platforms.css';

const Platforms = () => {
  const scrollRef = useRef(null);

  const platforms = [
    { name: 'React', icon: 'fab fa-react', color: '#61DAFB' },
    { name: 'Flutter', icon: 'fas fa-mobile-alt', color: '#02569B' },
    { name: 'Kotlin', icon: 'fab fa-android', color: '#7F52FF' },
    { name: 'WordPress', icon: 'fab fa-wordpress', color: '#21759B' },
    { name: 'PHP', icon: 'fab fa-php', color: '#777BB4' },
    { name: 'Laravel', icon: 'fab fa-laravel', color: '#FF2D20' },
    { name: 'Android', icon: 'fab fa-android', color: '#3DDC84' },
    { name: 'Shopify', icon: 'fab fa-shopify', color: '#96BF48' },
    { name: 'Apple', icon: 'fab fa-apple', color: '#000000' }
  ];

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = 300;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="section platforms">
      <div className="container">
        <h2 className="section-title">WE USE THIS PLATFORM</h2>
        
        <div className="platforms-wrapper">
          <button className="scroll-arrow scroll-arrow-left" onClick={() => scroll('left')}>
            <i className="fas fa-chevron-left"></i>
          </button>
          
          <div className="platforms-scroll" ref={scrollRef}>
            <div className="platforms-grid">
              {platforms.map((platform, index) => (
                <div key={index} className="platform-item">
                  <i className={platform.icon} style={{ color: platform.color }}></i>
                </div>
              ))}
            </div>
          </div>
          
          <button className="scroll-arrow scroll-arrow-right" onClick={() => scroll('right')}>
            <i className="fas fa-chevron-right"></i>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Platforms;

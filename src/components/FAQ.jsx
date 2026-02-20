import React, { useState } from 'react';
import './FAQ.css';

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const faqs = [
    {
      question: 'How much does a website consultant cost?',
      answer: 'The cost varies based on project scope and requirements. Contact us for a detailed quote.'
    },
    {
      question: 'How much should I pay for website design?',
      answer: 'Website design costs depend on complexity, features, and customization needs.'
    },
    {
      question: 'How much does a small website cost?',
      answer: 'Small websites typically range from basic packages to custom solutions based on your needs.'
    },
    {
      question: 'How much does a basic 5 page website cost?',
      answer: 'A basic 5-page website cost depends on design requirements and functionality.'
    },
    {
      question: 'How long does a website take to build?',
      answer: 'Timeline varies from 2-8 weeks depending on project complexity and requirements.'
    },
    {
      question: 'Is maintaining the website is costly?',
      answer: 'We offer affordable maintenance packages to keep your website running smoothly.'
    }
  ];

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="section faq">
      <div className="container">
        <div className="faq-header">
          <h2 className="faq-title">
            FREQUENTLY ASKED <span className="highlight">QUESTION</span>
          </h2>
          <p className="faq-subtitle">
            Here are some common queries and question that brands ask.
          </p>
        </div>
        
        <div className="faq-grid">
          {faqs.map((faq, index) => (
            <div key={index} className={`faq-item ${activeIndex === index ? 'active' : ''}`}>
              <button className="faq-question" onClick={() => toggleFAQ(index)}>
                <span>{faq.question}</span>
                <div className="faq-icon">
                  <i className={activeIndex === index ? 'fas fa-minus' : 'fas fa-plus'}></i>
                </div>
              </button>
              {activeIndex === index && (
                <div className="faq-answer">
                  <p>{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
        
        <div className="faq-cta">
          <h3>Got More Questions On Your Mind?</h3>
          <button className="btn-ask">
            Ask Us a question <i className="fas fa-arrow-right"></i>
          </button>
        </div>
      </div>
    </section>
  );
};

export default FAQ;

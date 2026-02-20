import React from 'react';
import './HowItWorks.css';

const HowItWorks = () => {
  const steps = [
    {
      number: '01',
      title: 'We Get Your Requirements',
      icon: 'fas fa-clipboard-list',
      color: '#2C3E50'
    },
    {
      number: '02',
      title: 'Market Research & Feasibility Analysis',
      icon: 'fas fa-search-dollar',
      color: '#F39C12'
    },
    {
      number: '03',
      title: 'Designing & Get Conformation',
      icon: 'fas fa-bullhorn',
      color: '#E74C3C'
    },
    {
      number: '04',
      title: 'Coding & Development',
      icon: 'fas fa-code',
      color: '#16A085'
    },
    {
      number: '05',
      title: 'Testing & Maintenance',
      icon: 'fas fa-clipboard-check',
      color: '#3498DB'
    }
  ];

  return (
    <section className="section how-it-works">
      <div className="container">
        <h2 className="section-title">OUR WORKING PROCESS</h2>
        
        <div className="steps-grid">
          {steps.map((step, index) => (
            <div key={index} className="step-card">
              <div className="step-icon-wrapper" style={{ borderColor: step.color }}>
                <div className="step-icon" style={{ background: step.color }}>
                  <i className={step.icon}></i>
                </div>
              </div>
              <div className="step-number" style={{ color: step.color }}>Step {step.number}</div>
              <h3 className="step-title">{step.title}</h3>
            </div>
          ))}
        </div>
        
        <div className="process-cta">
          <button className="btn-dark">QUICK ENQUIRY</button>
          <button className="btn-blue">
            <i className="fas fa-phone-alt"></i> 9045301702
          </button>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;

import React from 'react';
import './WhyChooseUs.css';

const WhyChooseUs = () => {
  const features = [
    {
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M3 21V9L12 2L21 9V21H14V14H10V21H3Z" fill="#2563EB" stroke="#2563EB" strokeWidth="2"/>
        </svg>
      ),
      title: 'Potential ROI',
      description: 'We help you maximize your return on investment by identifying properties with the best potential for growth and profitability.'
    },
    {
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M20.71 4.63L19.37 3.29C19 2.9 18.35 2.9 17.96 3.29L9 12.25L11.75 15L20.71 6.04C21.1 5.65 21.1 5 20.71 4.63Z" fill="#2563EB"/>
          <path d="M8 13L10.75 15.75L8 18.5L5.25 15.75L8 13Z" fill="#2563EB"/>
          <path d="M3 20H21V22H3V20Z" fill="#2563EB"/>
          <path d="M18 2L15 5L18 8L21 5L18 2Z" fill="#2563EB"/>
        </svg>
      ),
      title: 'Design',
      description: 'Our expert design team creates stunning spaces that appeal to buyers and maximize property value through strategic staging and renovation.'
    },
    {
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="12" cy="12" r="10" stroke="#2563EB" strokeWidth="2" fill="none"/>
          <text x="12" y="17" fontSize="24" fontWeight="bold" fill="#2563EB" textAnchor="middle" fontFamily="Arial">$</text>
        </svg>
      ),
      title: 'Marketing',
      description: 'We leverage cutting-edge marketing strategies to ensure your property reaches the right audience and sells quickly at the best price.'
    }
  ];

  return (
    <section className="why-choose-us" id="services">
      <div className="why-choose-us-container">
        <h2 className="section-title">Why Choose Us?</h2>
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;


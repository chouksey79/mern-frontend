import React from 'react';
import './NotYourAverage.css';

const NotYourAverage = () => {
  return (
    <section className="not-average-section">
      <div className="not-average-container">
        <div className="not-average-content">
          <h2>Not Your Average Realtor</h2>
          <p>
            Real Trust is a company for real estate property's, we work with consulting, 
            design, and marketing to get the most out of your investment. Our team of 
            experienced professionals is dedicated to helping you achieve your real estate 
            goals with innovative solutions and personalized service.
          </p>
        </div>
        <div className="not-average-images">
          <div className="image-circle">
            <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop" alt="Professional" />
          </div>
          <div className="image-circle">
            <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop" alt="Professional" />
          </div>
          <div className="image-circle">
            <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop" alt="Professional" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default NotYourAverage;


import React from 'react';
import './AboutUs.css';

const AboutUs = () => {
  return (
    <section className="about-us" id="about">
      <div className="about-us-container">
        <h2 className="section-title">About Us</h2>
        <p className="about-us-text">
          Our commitment to work hard, listen and follow through. We provide quality 
          services to build relationships with clients and, more importantly, maintain 
          those relationships by communicating effectively. With years of experience in 
          the real estate industry, we understand the importance of trust, transparency, 
          and delivering exceptional results.
        </p>
        <button className="learn-more-btn">LEARN MORE</button>
      </div>
    </section>
  );
};

export default AboutUs;


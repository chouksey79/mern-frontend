import React from 'react';
import './ImageSection.css';

const ImageSection = () => {
  return (
    <section className="image-section">
      <div className="image-section-container">
        <div className="image-item">
          <img src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400&h=300&fit=crop" alt="Business handshake" />
          <div className="image-overlay-shape shape-left"></div>
        </div>
        <div className="image-item">
          <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=300&fit=crop" alt="Team collaboration" />
          <div className="image-overlay-shape shape-center"></div>
        </div>
        <div className="image-item">
          <img src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=400&h=300&fit=crop" alt="Business meeting" />
          <div className="image-overlay-shape shape-right"></div>
        </div>
      </div>
    </section>
  );
};

export default ImageSection;


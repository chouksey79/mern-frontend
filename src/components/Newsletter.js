import React, { useState } from 'react';
import { subscribeNewsletter } from '../services/api';
import './Newsletter.css';

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      await subscribeNewsletter({ email });
      setMessage('Thank you for subscribing!');
      setEmail('');
    } catch (error) {
      if (error.response && error.response.data.message) {
        setMessage(error.response.data.message);
      } else {
        setMessage('Something went wrong. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="newsletter-section">
      <div className="newsletter-banner">
        <div className="newsletter-banner-background">
          <div className="newsletter-banner-overlay"></div>
        </div>
        <div className="newsletter-banner-content">
          <h2>Learn more about our listing process, as well as our additional staging and design work.</h2>
          <button className="newsletter-learn-more-btn">LEARN MORE</button>
        </div>
      </div>
      <div className="newsletter-subscribe">
        <div className="newsletter-subscribe-container">
          <div className="subscribe-nav">
            <a href="#home">Home</a>
            <a href="#services">Services</a>
            <a href="#projects">Projects</a>
            <a href="#testimonials">Testimonials</a>
            <a href="#contact">Contact</a>
          </div>
          <div className="subscribe-content">
            <h3>Subscribe to</h3>
            <form onSubmit={handleSubmit} className="subscribe-form">
              <input
                type="email"
                placeholder="Enter Your Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit" disabled={loading}>
                {loading ? 'Subscribing...' : 'Subscribe'}
              </button>
            </form>
          </div>
        </div>
        {message && <p className="subscribe-message">{message}</p>}
      </div>
    </section>
  );
};

export default Newsletter;


import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import NotYourAverage from '../components/NotYourAverage';
import WhyChooseUs from '../components/WhyChooseUs';
import ImageSection from '../components/ImageSection';
import AboutUs from '../components/AboutUs';
import OurProjects from '../components/OurProjects';
import HappyClients from '../components/HappyClients';
import Newsletter from '../components/Newsletter';
import Footer from '../components/Footer';
import './LandingPage.css';

const LandingPage = () => {
  return (
    <div className="landing-page">
      <Header />
      <Hero />
      <NotYourAverage />
      <WhyChooseUs />
      <ImageSection />
      <AboutUs />
      <OurProjects />
      <HappyClients />
      <Newsletter />
      <Footer />
    </div>
  );
};

export default LandingPage;


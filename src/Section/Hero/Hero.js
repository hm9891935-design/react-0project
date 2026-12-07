import React from 'react';
import './Hero.css';
import { PrimaryButton } from '../../Components/';
const Hero = () => {
  return (
    <div className="hero-main">
      <div className="hero-text">
        <h6 className="hero-subtitle">Welcome To Cyborg</h6>
        <h4 className="hero-title">
          <em>BROWSE</em> OUR POPULAR GAMES HERE
        </h4>
<PrimaryButton>Browse Now</PrimaryButton>
        <div className="main-button">
          <a href="#browse">Browse Now</a>
        </div>
      </div>
    </div>
  );
};

export default Hero;
import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className='footer'>
      <div className='container footer-container'>
        <div className='footer-logo'>
          <Link to='/'>Dream Room</Link>
          <p className='footer-tagline'>
            Connecting students with the best dorms near LAU Byblos
          </p>
        </div>
        <div className='footer-links'>
          <div className='footer-links-column'>
            <h3>Explore</h3>
            <Link to='/'>Dorms</Link>
            <Link to='/about'>About Us</Link>
            <Link to='/university'>LAU Byblos</Link>
          </div>
          <div className='footer-links-column'>
            <h3>Connect</h3>
            <a href='mailto:laudorms@gmail.com'>Email</a>
            <a href='tel:+9611234567'>Phone</a>
          </div>
        </div>
      </div>
      <div className='footer-bottom'>
        <div className='container'>
          <p>
            &copy; {new Date().getFullYear()} Dream Room. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

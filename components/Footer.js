import React from 'react';
import Link from 'next/link';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container grid grid-4">
        <div className="footer-col">
          <h3 className="footer-logo">Anil Trading Co.</h3>
          <p className="footer-tagline">Premium Quality Ashwagandha Roots | India's Finest Herb Supply</p>
        </div>
        <div className="footer-col">
          <h4 className="footer-heading">Quick Links</h4>
          <ul className="footer-links">
            <li><Link href="/">Home</Link></li>
            <li><Link href="/products">Products</Link></li>
            <li><Link href="/about">About Us</Link></li>
            <li><Link href="/info">Ashwagandha Info</Link></li>
            <li><Link href="/contact">Contact</Link></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4 className="footer-heading">Contact Info</h4>
          <ul className="footer-contact">
            <li>📍 Neemuch, Madhya Pradesh, India</li>
            <li>📞 +91 9479506121, 9425106121</li>
            <li>📧 aniltrading@gmail.com</li>
          </ul>
        </div>
        <div className="footer-col">
          <h4 className="footer-heading">Follow Us</h4>
          <div className="social-links">
            <a href="#" className="social-icon">WhatsApp</a>
            <a href="#" className="social-icon">Facebook</a>
            <a href="#" className="social-icon">Instagram</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Anil Trading Company. All rights reserved.</p>
      </div>
    </footer>
  );
}

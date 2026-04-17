import React, { Suspense } from 'react';
import './contact.css';

// Create a component that reads query params
function ContactContent() {
  return (
    <div className="page-container">
      <header className="page-header">
        <h1>Contact Us</h1>
        <p>Get in touch for wholesale Ashwagandha orders, pricing, and samples.</p>
      </header>

      <section className="section bg-light">
        <div className="grid grid-2 contact-grid">
          {/* Contact Details Block */}
          <div className="contact-details">
            <h2>Our Office</h2>
            <div className="detail-item">
              <span className="detail-icon">📍</span>
              <div>
                <strong>Address</strong>
                <p>Anil Trading Company<br/>Neemuch Mandi, Madhya Pradesh, India</p>
              </div>
            </div>
            <div className="detail-item">
              <span className="detail-icon">📞</span>
              <div>
                <strong>Phone</strong>
                <p>+91 9479506121, 9425106121</p>
              </div>
            </div>
            <div className="detail-item">
              <span className="detail-icon">📱</span>
              <div>
                <strong>WhatsApp</strong>
                <p><a href="https://wa.me/919479506121" target="_blank" rel="noopener noreferrer" className="link-accent">+91 9479506121 (Click to Chat)</a></p>
              </div>
            </div>
            <div className="detail-item">
              <span className="detail-icon">📧</span>
              <div>
                <strong>Email</strong>
                <p>aniltrading@gmail.com</p>
              </div>
            </div>
            <div className="detail-item">
              <span className="detail-icon">⏰</span>
              <div>
                <strong>Business Hours</strong>
                <p>Mon–Sat, 9:00 AM – 6:00 PM</p>
              </div>
            </div>
            
            {/* Map Placeholder */}
            <div className="map-container">
               <iframe 
                 src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d116345.54131566418!2d74.79373266532298!3d24.46077395094205!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39660c9cdb7db7bd%3A0xe5ebd7594abeb150!2sNeemuch%2C%20Madhya%20Pradesh!5e0!3m2!1sen!2sin!4v1713023000000!5m2!1sen!2sin" 
                 width="100%" 
                 height="250" 
                 style={{ border: 0, borderRadius: '8px' }} 
                 allowFullScreen="" 
                 loading="lazy" 
                 referrerPolicy="no-referrer-when-downgrade">
               </iframe>
            </div>
          </div>

          {/* Enquiry Form */}
          <div className="contact-form-container">
            <h2>Send an Enquiry</h2>
            <form className="contact-form" action="mailto:aniltrading@gmail.com" method="post" encType="text/plain">
              <div className="form-group">
                <label htmlFor="name">Full Name *</label>
                <input type="text" id="name" name="Name" required placeholder="Enter your name" />
              </div>
              <div className="form-group">
                <label htmlFor="company">Company Name</label>
                <input type="text" id="company" name="Company" placeholder="Your business name" />
              </div>
              <div className="grid grid-2" style={{ gap: '1rem' }}>
                <div className="form-group">
                  <label htmlFor="phone">Phone Number *</label>
                  <input type="tel" id="phone" name="Phone" required placeholder="Your contact number" />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input type="email" id="email" name="Email" placeholder="your@email.com" />
                </div>
              </div>
              <div className="grid grid-2" style={{ gap: '1rem' }}>
                <div className="form-group">
                  <label htmlFor="product">Product Interest *</label>
                  <select id="product" name="Product" required>
                    <option value="">Select a product...</option>
                    <option value="gutka">Ashwagandha Gutka</option>
                    <option value="tukda">Ashwagandha Tukda</option>
                    <option value="whole">Ashwagandha Whole Root</option>
                    <option value="powder">Ashwagandha Powder</option>
                    <option value="cuts">Ashwagandha Root Cuts (Fine)</option>
                    <option value="other">Other/Custom Specification</option>
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="quantity">Quantity Required</label>
                  <input type="text" id="quantity" name="Quantity" placeholder="e.g. 500 Kg" />
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="message">Message/Requirements</label>
                <textarea id="message" name="Message" rows="5" placeholder="Tell us about your specific requirements, grades, or any other questions."></textarea>
              </div>
              <button type="submit" className="cta-button btn-primary w-100" style={{ width: '100%' }}>Submit Enquiry</button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}

export default function Contact() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ContactContent />
    </Suspense>
  );
}

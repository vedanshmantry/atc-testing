"use client";
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import './page.css';

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
};

export default function Home() {
  return (
    <div className="home-page">
      {/* Hero Section with Video */}
      <section className="hero-section">
        <video 
          autoPlay 
          loop 
          muted 
          playsInline 
          className="hero-video-bg"
          poster="/hero.png"
        >
          <source src="https://cdn.coverr.co/videos/coverr-wheat-field-in-the-wind-5484/1080p.mp4" type="video/mp4" />
        </video>
        <div className="video-overlay"></div>
        
        <motion.div 
          className="hero-content"
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
        >
          <motion.h1 variants={fadeInUp}>India's Finest Ashwagandha<br/>Straight from the Heartland</motion.h1>
          <motion.p variants={fadeInUp} className="hero-subtext">Premium Quality Ashwagandha Roots | Wholesale Supplier | Neemuch, M.P.</motion.p>
          <motion.div variants={fadeInUp} className="hero-buttons">
            <Link href="/products" className="cta-button btn-primary">View Our Products</Link>
            <Link href="/contact" className="cta-button btn-secondary">Contact Us for Bulk Orders</Link>
          </motion.div>
        </motion.div>
      </section>

      {/* Trust Bar */}
      <motion.section 
        className="trust-bar section bg-light"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={staggerContainer}
      >
        <div className="grid grid-4 text-center">
          <motion.div className="trust-item" variants={fadeInUp}>
            <div className="trust-icon">🌿</div>
            <h4>Pure & Natural</h4>
            <p>100% authentic roots</p>
          </motion.div>
          <motion.div className="trust-item" variants={fadeInUp}>
            <div className="trust-icon">📦</div>
            <h4>Bulk Orders Available</h4>
            <p>From 50kg to 10+ Tons</p>
          </motion.div>
          <motion.div className="trust-item" variants={fadeInUp}>
            <div className="trust-icon">🏭</div>
            <h4>Direct from Source</h4>
            <p>Procured in Neemuch Mandi</p>
          </motion.div>
          <motion.div className="trust-item" variants={fadeInUp}>
            <div className="trust-icon">🚚</div>
            <h4>Pan-India Delivery</h4>
            <p>Fast & reliable logistics</p>
          </motion.div>
        </div>
      </motion.section>

      {/* About Snapshot */}
      <motion.section 
        className="about-snapshot section"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeInUp}
      >
        <div className="grid grid-2" style={{ alignItems: 'center' }}>
          <div className="about-text">
            <h2>The Heart of Herb Trading</h2>
            <p>Anil Trading Company has been a trusted name in Neemuch's herb market, supplying high-grade Ashwagandha to Ayurvedic manufacturers, exporters, and distributors across India.</p>
            <p>With decades of experience and deep roots in the farming community, we guarantee consistent quality, fair pricing, and reliable supply chains for your business.</p>
            <Link href="/about" className="cta-button btn-accent" style={{ marginTop: '1rem' }}>Read Our Story</Link>
          </div>
          <div className="about-image-wrapper">
            <Image src="/root.png" alt="Ashwagandha Roots" width={600} height={400} className="rounded-image shadow" />
          </div>
        </div>
      </motion.section>

      {/* Featured Products */}
      <motion.section 
        className="featured-products section bg-light"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={staggerContainer}
      >
        <motion.h2 variants={fadeInUp} className="text-center">Our Featured Products</motion.h2>
        <div className="grid grid-3" style={{ marginTop: '3rem' }}>
          <motion.div variants={fadeInUp} className="product-card">
            <div className="card-img-container">
              <Image src="/root.png" alt="Whole Root" layout="fill" objectFit="cover" />
            </div>
            <div className="card-content">
              <h3>Ashwagandha Whole Root</h3>
              <p>Full dried roots, unprocessed, suitable for direct Ayurvedic use.</p>
              <Link href="/contact" className="cta-button btn-primary">Enquire Now</Link>
            </div>
          </motion.div>
          <motion.div variants={fadeInUp} className="product-card">
            <div className="card-img-container">
              <Image src="/powder.png" alt="Ashwagandha Powder" layout="fill" objectFit="cover" />
            </div>
            <div className="card-content">
              <h3>Ashwagandha Powder</h3>
              <p>Finely ground root powder, ready for capsule/supplement manufacturers.</p>
              <Link href="/contact" className="cta-button btn-primary">Enquire Now</Link>
            </div>
          </motion.div>
          <motion.div variants={fadeInUp} className="product-card">
            <div className="card-img-container">
              <Image src="/root.png" alt="Ashwagandha Tukda" layout="fill" objectFit="cover" />
            </div>
            <div className="card-content">
              <h3>Ashwagandha Tukda</h3>
              <p>Medium-cut root chunks, ideal for extraction and churna processing.</p>
              <Link href="/contact" className="cta-button btn-primary">Enquire Now</Link>
            </div>
          </motion.div>
        </div>
        <motion.div variants={fadeInUp} className="text-center" style={{ marginTop: '2rem' }}>
          <Link href="/products" className="cta-button btn-secondary">View All Products</Link>
        </motion.div>
      </motion.section>

      {/* Why Choose Us Section */}
      <motion.section 
        className="why-us section"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={staggerContainer}
      >
        <motion.h2 variants={fadeInUp} className="text-center">Why Choose Us</motion.h2>
        <div className="grid grid-4" style={{ marginTop: '3rem' }}>
          <motion.div variants={fadeInUp} className="benefit-card text-center">
            <h3 style={{ color: 'var(--secondary-color)' }}>Direct Farm Sourcing</h3>
            <p>Cutting out middlemen to bring you better prices and fresher produce.</p>
          </motion.div>
          <motion.div variants={fadeInUp} className="benefit-card text-center">
            <h3 style={{ color: 'var(--secondary-color)' }}>Competitive Pricing</h3>
            <p>Wholesale rates that keep your manufacturing costs in check.</p>
          </motion.div>
          <motion.div variants={fadeInUp} className="benefit-card text-center">
            <h3 style={{ color: 'var(--secondary-color)' }}>Consistent Quality</h3>
            <p>Strict grading ensures you receive the exact specification ordered.</p>
          </motion.div>
          <motion.div variants={fadeInUp} className="benefit-card text-center">
            <h3 style={{ color: 'var(--secondary-color)' }}>Timely Dispatch</h3>
            <p>Efficient logistics partnerships for on-time delivery.</p>
          </motion.div>
        </div>
      </motion.section>

      {/* Call to Action Banner */}
      <section className="cta-banner">
        <div className="cta-banner-content">
          <h2>Looking for Bulk Ashwagandha Supply? Let's Talk.</h2>
          <a href="https://wa.me/919479506121" target="_blank" rel="noopener noreferrer" className="cta-button btn-secondary" style={{ fontSize: '1.2rem', padding: '1rem 2rem' }}>
            Chat on WhatsApp
          </a>
        </div>
      </section>
    </div>
  );
}

"use client";
import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import './about.css';

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
};

export default function About() {
  return (
    <div className="page-container">
      <motion.header 
        className="page-header"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1>About Anil Trading Company</h1>
        <p>Decades of trust, quality, and deep roots in the herb trade.</p>
      </motion.header>

      <motion.section 
        className="section bg-light"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={staggerContainer}
      >
        <div className="grid grid-2" style={{ alignItems: 'center' }}>
          <motion.div variants={fadeInUp} className="about-text">
            <h2>Our Story</h2>
            <p>Founded in the heart of India's herb trading center, Neemuch, <strong>Anil Trading Company</strong> has grown to become a leading wholesale supplier of premium Ashwagandha.</p>
            <p>Our journey began with a simple mission: to bridge the gap between hardworking local farmers and the growing Ayurvedic and nutraceutical industries requiring high-grade, unadulterated herbs.</p>
            <p>Today, we process and supply tons of Ashwagandha roots, cuts, and powders annually, maintaining strict quality controls while supporting sustainable farming practices in our region.</p>
          </motion.div>
          <motion.div variants={fadeInUp} className="story-image">
            <Image src="/hero.png" alt="Ashwagandha Fields" layout="fill" objectFit="cover" className="rounded-image shadow" />
          </motion.div>
        </div>
      </motion.section>

      <motion.section 
        className="section text-center"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeInUp}
      >
        <h2>Why Neemuch? The Herb Capital of India</h2>
        <p style={{ maxWidth: '800px', margin: '1.5rem auto', lineHeight: '1.8' }}>
          Neemuch, Madhya Pradesh, is renowned as one of the largest agricultural produce markets (Mandi) in Asia, particularly famous for medicinal herbs. The unique soil composition and climate in and around Neemuch, known as the Malwa plateau, produce Ashwagandha with exceptional withanolide content. By being headquartered here, we source directly from the farm gates, ensuring unparalleled freshness and competitive pricing.
        </p>
      </motion.section>

      <motion.section 
        className="section bg-light"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={staggerContainer}
      >
        <motion.h2 variants={fadeInUp} className="text-center" style={{ marginBottom: '3rem' }}>Our Sourcing Process</motion.h2>
        <div className="process-flow grid grid-3">
          <motion.div variants={fadeInUp} className="process-step">
            <div className="step-icon">🌱</div>
            <h3>1. Farm Selection & Harvesting</h3>
            <p>We partner with trusted local farmers who use traditional, sustainable methods to grow Ashwagandha, harvesting at the optimal time for peak potency.</p>
          </motion.div>
          <motion.div variants={fadeInUp} className="process-step">
            <div className="step-icon">🔬</div>
            <h3>2. Quality Check & Sorting</h3>
            <p>Roots are brought to our facility where they are meticulously cleaned, sun-dried, and sorted into grades (Gutka, Tukda, Whole) by our experienced team.</p>
          </motion.div>
          <motion.div variants={fadeInUp} className="process-step">
            <div className="step-icon">🚚</div>
            <h3>3. Packaging & Dispatch</h3>
            <p>Products are securely packed to prevent moisture and contamination, then dispatched via our reliable logistics network across India and for export.</p>
          </motion.div>
        </div>
      </motion.section>

      <motion.section 
        className="section text-center team-section"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.5 }}
        variants={fadeInUp}
      >
        <h2>Leadership</h2>
        <div className="team-member" style={{ marginTop: '2rem' }}>
          <div className="team-photo-placeholder">👤</div>
          <h3>Ramjas Darak</h3>
          <p className="team-role">Founder & Managing Director</p>
          <p style={{ maxWidth: '600px', margin: '1rem auto', color: '#555' }}>
            With over 20 years in the Neemuch Mandi, our founder has an unmatched eye for herbal quality and a deep commitment to honest trading practices.
          </p>
        </div>
      </motion.section>
    </div>
  );
}

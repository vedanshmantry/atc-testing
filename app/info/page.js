"use client";
import React from 'react';
import { motion } from 'framer-motion';
import './info.css';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

export default function Info() {
  return (
    <div className="page-container info-page">
      <motion.header 
        className="page-header"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <h1>What is Ashwagandha?</h1>
        <p>A comprehensive guide to India's most powerful adaptogenic herb.</p>
      </motion.header>

      <section className="section article-content">
        <motion.div 
          className="content-block"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
        >
          <h2>Introduction to Ashwagandha (Withania somnifera)</h2>
          <p>Ashwagandha, scientifically known as <em>Withania somnifera</em>, is a small evergreen shrub native to India, the Middle East, and parts of Africa. Its name in Sanskrit translates roughly to "smell of the horse," referring to both its unique earthy odor and its traditional use to impart the vigor and strength of a stallion.</p>
        </motion.div>

        <div className="grid grid-2" style={{ gap: '3rem', marginBottom: '3rem' }}>
          <motion.div 
            className="content-block"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <h2>Traditional Ayurvedic Uses</h2>
            <p>For over 3,000 years, Ashwagandha has been a cornerstone of Ayurveda, India's traditional system of medicine. It is classified as a "Rasayana"—a rejuvenator that promotes physical and mental health, defends against disease and aging, and enhances longevity.</p>
            <ul>
              <li>Stress and anxiety relief (Adaptogen)</li>
              <li>Improving energy levels and stamina</li>
              <li>Supporting healthy sleep patterns</li>
              <li>Enhancing cognitive function and memory</li>
            </ul>
          </motion.div>
          <motion.div 
            className="content-block"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <h2>Key Active Compounds (Withanolides)</h2>
            <p>The therapeutic benefits of Ashwagandha are primarily attributed to a group of naturally occurring steroidal lactones known as <strong>Withanolides</strong>. The concentration of these bioactive compounds determines the grade and therapeutic value of the root. Premium roots from specific regions inherently possess higher Withanolide profiles.</p>
          </motion.div>
        </div>

        <motion.div 
          className="content-block bg-light p-regular"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
        >
          <h2>Industries That Use Ashwagandha</h2>
          <div className="grid grid-4" style={{ marginTop: '2rem' }}>
            <div className="industry-card">
              <h4>Pharmaceuticals</h4>
              <p>Used as an API in modern herbal medicinal formulations for stress and vitality.</p>
            </div>
            <div className="industry-card">
              <h4>Nutraceuticals</h4>
              <p>A leading ingredient in dietary supplements, capsules, and health drinks.</p>
            </div>
            <div className="industry-card">
              <h4>Cosmetics</h4>
              <p>Increasingly popular in skincare for its anti-inflammatory and antioxidant properties.</p>
            </div>
            <div className="industry-card">
              <h4>Global Exports</h4>
              <p>High demand in Western markets as a primary adaptogenic plant medicine.</p>
            </div>
          </div>
        </motion.div>
      </section>

      <motion.section 
        className="section bg-light"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
      >
        <h2 className="text-center" style={{ marginBottom: '3rem' }}>Frequently Asked Questions</h2>
        <div className="faq-container">
          <details className="faq-item">
            <summary>What grades of Ashwagandha do you supply?</summary>
            <div className="faq-content">We supply Ashwagandha Gutka, Tukda, Whole Root, Fine Cuts, and Powder. We can also provide custom sorting and grading based on your required withanolide percentage or physical specifications.</div>
          </details>
          <details className="faq-item">
            <summary>What is your minimum order quantity (MOQ)?</summary>
            <div className="faq-content">Our MOQ typically starts from 50kg for domestic orders, but we can negotiate smaller quantities for sample testing. For exports, larger MOQs apply.</div>
          </details>
          <details className="faq-item">
            <summary>Do you provide lab test reports or Certificate of Analysis (CoA)?</summary>
            <div className="faq-content">Yes, upon request, we can provide third-party lab testing reports detailing the withanolide content, heavy metal tests, and microbiological limits to ensure compliance with your manufacturing standards.</div>
          </details>
          <details className="faq-item">
            <summary>Is your supply consistent throughout the year?</summary>
            <div className="faq-content">As a prominent trader in the Neemuch Mandi, we maintain large warehousing facilities. This allows us to ensure a steady supply chain to our clients year-round, buffering against seasonal market fluctuations.</div>
          </details>
          <details className="faq-item">
            <summary>What are your packaging standards?</summary>
            <div className="faq-content">We standardly pack in clean, moisture-proof 25kg or 50kg HDPE / Jute bags. Custom packaging for export or retail requirements is also available.</div>
          </details>
        </div>
      </motion.section>
    </div>
  );
}

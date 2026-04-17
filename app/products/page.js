"use client";
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import './products.css';

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
};

export default function Products() {
  const products = [
    {
      id: 'gutka',
      name: 'Ashwagandha Gutka',
      description: 'Small rounded root pieces, premium grade, widely used in Ayurvedic formulations.',
      spec: 'Sorted, Cleaned, Grade A',
      moq: '50 Kg',
      image: '/root.png'
    },
    {
      id: 'tukda',
      name: 'Ashwagandha Tukda',
      description: 'Medium-cut root chunks, ideal for extraction and churna processing.',
      spec: 'Standard Cut',
      moq: '100 Kg',
      image: '/root.png'
    },
    {
      id: 'whole',
      name: 'Ashwagandha Whole Root',
      description: 'Full dried roots, unprocessed, suitable for direct Ayurvedic use.',
      spec: 'Premium Whole',
      moq: '50 Kg',
      image: '/root.png'
    },
    {
      id: 'powder',
      name: 'Ashwagandha Powder',
      description: 'Finely ground root powder, ready for capsule/supplement manufacturers.',
      spec: 'Fine Mesh Powder',
      moq: '25 Kg',
      image: '/powder.png'
    },
    {
      id: 'cuts',
      name: 'Ashwagandha Root Cuts (Fine)',
      description: 'Uniformly cut small pieces for herbal tea blends and exports.',
      spec: 'Export Grade Tea Cuts',
      moq: '100 Kg',
      image: '/root.png'
    }
  ];

  return (
    <motion.div 
      className="page-container"
      initial="hidden"
      animate="visible"
      variants={staggerContainer}
    >
      <motion.header variants={fadeInUp} className="page-header">
        <h1>Our Premium Products</h1>
        <p>Sourced from the best farms in Neemuch, processed with care.</p>
      </motion.header>
      
      <section className="section bg-light">
        <motion.div 
          className="product-list"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {products.map((product, index) => (
            <motion.div variants={fadeInUp} className="product-list-card" key={product.id}>
              <div className="product-image">
                <Image src={product.image} alt={product.name} layout="fill" objectFit="cover" />
              </div>
              <div className="product-info">
                <h2>{product.name}</h2>
                <p className="product-desc">{product.description}</p>
                <div className="product-specs">
                  <div className="spec"><span>Specification:</span> {product.spec}</div>
                  <div className="spec"><span>MOQ:</span> {product.moq}</div>
                </div>
                <Link href={`/contact?product=${product.id}`} className="cta-button btn-primary">Send Enquiry</Link>
              </div>
            </motion.div>
          ))}
        </motion.div>
        
        <motion.div 
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="custom-note text-center"
        >
          <p><em>* Custom grades, sortings, and packaging available on request.</em></p>
        </motion.div>
      </section>
    </motion.div>
  );
}

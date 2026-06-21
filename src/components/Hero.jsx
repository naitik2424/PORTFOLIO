import React from 'react';
import { ArrowRight, Download, Terminal } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: 'spring', stiffness: 100, damping: 15 },
    },
  };

  const handleScrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -70;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="hero-section">
      <div className="container">
        <motion.div 
          className="hero-layout"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Badge Indicators */}
          <motion.div className="badge-group" variants={itemVariants}>
            <div className="status-badge">
              <span className="status-dot"></span>
              <span>Available for Internships (2026/2027)</span>
            </div>
            <div className="cgpa-badge">
              <Terminal size={14} />
              <span>CGPA: 9.4 / 10</span>
            </div>
          </motion.div>

          {/* Main Headline */}
          <motion.h1 className="hero-headline" variants={itemVariants}>
            Building Intelligent Solutions with <span className="text-gradient">Code & Curiosity</span>
          </motion.h1>

          {/* Subheadline detailing credentials */}
          <motion.p className="hero-subheadline" variants={itemVariants}>
            Computer Science Engineering Student (AI/ML Specialization) at IILM University. 
            A passionate Java Developer & backend enthusiast, focused on core CS fundamentals and building data-driven systems.
          </motion.p>

          {/* Call-to-actions */}
          <motion.div className="hero-actions" variants={itemVariants}>
            <button 
              className="btn btn-primary"
              onClick={() => handleScrollTo('projects')}
            >
              View Projects <ArrowRight size={16} />
            </button>
            <button 
              className="btn btn-secondary"
              onClick={() => handleScrollTo('contact')}
            >
              Contact Me
            </button>
            <a 
              href="/resume.pdf" 
              download="Naitik_Kumar_Resume.pdf"
              className="btn btn-gradient"
            >
              Download Resume <Download size={16} />
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

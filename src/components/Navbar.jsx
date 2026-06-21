import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  const navLinks = [
    { name: 'About', target: 'about' },
    { name: 'Skills', target: 'skills' },
    { name: 'Projects', target: 'projects' },
    { name: 'DSA Journey', target: 'dsa' },
    { name: 'Education', target: 'education' },
    { name: 'GitHub', target: 'github' },
    { name: 'Contact', target: 'contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      
      // Determine active section based on scroll position
      const sections = navLinks.map(link => document.getElementById(link.target));
      const scrollPosition = window.scrollY + 120;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && scrollPosition >= section.offsetTop) {
          setActiveSection(navLinks[i].target);
          break;
        }
      }
      
      if (window.scrollY < 100) {
        setActiveSection('hero');
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -70; // Height of navbar
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="navbar-container container">
          <a href="#" className="nav-logo" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
            <span className="text-gradient">NK</span>.dev
          </a>

          {/* Desktop Nav Links */}
          <div className="nav-links">
            {navLinks.map((link) => (
              <a
                key={link.target}
                href={`#${link.target}`}
                className={`nav-link ${activeSection === link.target ? 'active' : ''}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(link.target);
                }}
              >
                {link.name}
              </a>
            ))}
            <button 
              className="btn btn-secondary btn-small"
              onClick={() => scrollTo('contact')}
              style={{ padding: '0.4rem 1rem', fontSize: '0.85rem' }}
            >
              Contact Me
            </button>
          </div>

          {/* Mobile Menu Icon */}
          <button 
            className="mobile-menu-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="mobile-nav"
          >
            {navLinks.map((link) => (
              <a
                key={link.target}
                href={`#${link.target}`}
                className={`nav-link ${activeSection === link.target ? 'active' : ''}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(link.target);
                }}
                style={{ fontSize: '1.05rem', padding: '0.5rem 0' }}
              >
                {link.name}
              </a>
            ))}
            <button 
              className="btn btn-primary btn-full"
              onClick={() => scrollTo('contact')}
              style={{ marginTop: '0.5rem' }}
            >
              Contact Me
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

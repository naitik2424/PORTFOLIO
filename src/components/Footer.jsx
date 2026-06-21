import React from 'react';
import { Mail } from 'lucide-react';

const Github = ({ size = 24, className }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleLogoClick = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container footer-layout">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <a href="#" className="nav-logo" onClick={handleLogoClick}>
            <span className="text-gradient">NK</span>.dev
          </a>
          <span className="footer-copy">
            © {currentYear} Naitik Kumar. All rights reserved.
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.75rem' }}>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <a 
              href="https://github.com/naitik2424" 
              target="_blank" 
              rel="noopener noreferrer" 
              style={{ color: 'var(--text-secondary)', hover: 'color: var(--text-primary)' }}
              title="GitHub Profile"
            >
              <Github size={18} />
            </a>
            <a 
              href="mailto:naitik.kumar2424@gmail.com" 
              style={{ color: 'var(--text-secondary)', hover: 'color: var(--text-primary)' }}
              title="Send Email"
            >
              <Mail size={18} />
            </a>
          </div>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
            Designed & Built with React & Framer Motion
          </span>
        </div>
      </div>
    </footer>
  );
}

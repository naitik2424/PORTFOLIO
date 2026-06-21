import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Dumbbell, ExternalLink, X, ArrowRight, Layers } from 'lucide-react';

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

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  const projectsData = [
    {
      id: 'ids-ml',
      title: 'Intrusion Detection System',
      category: 'Security & Machine Learning',
      shortDesc: 'A machine learning-based network threat analysis tool that classifies malicious packets with high accuracy using the NSL-KDD dataset.',
      icon: <Shield size={24} />,
      github: 'https://github.com/naitik2424',
      live: null,
      tech: ['Python', 'Scikit-Learn', 'Random Forest', 'Pandas', 'NumPy', 'Matplotlib'],
      highlights: [
        'Preprocessed and normalized 120,000+ records from the NSL-KDD cyber threat dataset.',
        'Executed label encoding and feature selection to optimize computational overhead.',
        'Trained a Random Forest Classifier achieving high precision in detecting multi-class attacks (DoS, R2L, U2R, Probe).',
        'Built interactive confusion matrices and data distributions using Matplotlib for visualization.',
        'Configured modular pipelines to streamline model evaluation and comparison logs.'
      ]
    },
    {
      id: 'workout-tracker',
      title: 'Premium Workout Tracker',
      category: 'Full-stack & Client Side',
      shortDesc: 'A sleek, premium fitness logging dashboard featuring interactive schedule configuration, streak metrics, and data persistence.',
      icon: <Dumbbell size={24} />,
      github: 'https://github.com/naitik2424/workout-tracker',
      live: '#',
      tech: ['React (v19)', 'Vite', 'Vanilla CSS', 'Lucide React', 'LocalStorage'],
      highlights: [
        'Designed a responsive glassmorphic dashboard tracking daily training volume and streak levels.',
        'Built an interactive Weekly Routine Scheduler mapping muscle focus groups and planned sets.',
        'Created an Exercise Logger tracking completions of individual sets, weight metrics, and rep counts.',
        'Implemented full offline persistence using LocalStorage JSON serialization with instant HMR loads.',
        'Designed micro-animations for flame streaks and calendar state checks for a gamified feel.'
      ]
    }
  ];

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Portfolio</span>
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-subtitle">
            A review of recent applications I have designed and implemented, highlighting machine learning integration and modular React frontend development.
          </p>
        </div>

        <div className="projects-grid">
          {projectsData.map((project, index) => (
            <motion.div
              key={project.id}
              className="glass-card project-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              onClick={() => setSelectedProject(project)}
            >
              <div className="project-card-header">
                <div className="project-icon-box">{project.icon}</div>
                <div className="project-links" onClick={(e) => e.stopPropagation()}>
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-link-btn" title="View Source on GitHub">
                    <Github size={16} />
                  </a>
                  {project.live && (
                    <a href={project.live} className="project-link-btn" title="View Demo">
                      <ExternalLink size={16} />
                    </a>
                  )}
                </div>
              </div>

              <span className="project-category">{project.category}</span>
              <h3 className="project-title">{project.title}</h3>
              <p className="project-description">{project.shortDesc}</p>

              <div className="project-tags" style={{ marginBottom: '1.5rem' }}>
                {project.tech.slice(0, 4).map(t => (
                  <span key={t} className="project-tag">{t}</span>
                ))}
                {project.tech.length > 4 && (
                  <span className="project-tag">+{project.tech.length - 4} more</span>
                )}
              </div>

              <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--accent-cyan)', fontSize: '0.9rem', fontWeight: 600 }}>
                Explore technical details <ArrowRight size={14} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Slide-out details drawer */}
      <AnimatePresence>
        {selectedProject && (
          <>
            {/* Dark Backdrop */}
            <motion.div
              className="drawer-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
            >
              {/* Drawer Container */}
              <motion.div
                className="drawer-content"
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                onClick={(e) => e.stopPropagation()}
              >
                <button className="drawer-close-btn" onClick={() => setSelectedProject(null)}>
                  <X size={20} />
                </button>

                <div className="drawer-project-meta">
                  <div className="project-icon-box" style={{ marginBottom: '1.5rem' }}>
                    {selectedProject.icon}
                  </div>
                  <h3 className="drawer-project-title">{selectedProject.title}</h3>
                  <span className="drawer-project-category">{selectedProject.category}</span>
                  
                  <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', lineHeight: '1.7', marginBottom: '2rem' }}>
                    {selectedProject.shortDesc}
                  </p>
                </div>

                <div className="drawer-section-title">Core Technology Stack</div>
                <div className="drawer-tech-grid">
                  {selectedProject.tech.map(t => (
                    <span key={t} className="project-tag" style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem' }}>{t}</span>
                  ))}
                </div>

                <div className="drawer-section-title">Key Implementations & Milestones</div>
                <ul className="drawer-highlights-list">
                  {selectedProject.highlights.map((highlight, idx) => (
                    <li key={idx} className="drawer-highlight-item">
                      {highlight}
                    </li>
                  ))}
                </ul>

                <div style={{ marginTop: '3rem', display: 'flex', gap: '1rem' }}>
                  <a href={selectedProject.github} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                    <Github size={18} /> Source Code
                  </a>
                  {selectedProject.live && (
                    <a href={selectedProject.live} className="btn btn-secondary">
                      <ExternalLink size={18} /> Live Sandbox
                    </a>
                  )}
                </div>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}

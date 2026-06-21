import React from 'react';
import { motion } from 'framer-motion';
import { Star, GitFork, ExternalLink, Code2 } from 'lucide-react';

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

export default function GitHubActivity() {
  const repos = [
    {
      name: 'workout-tracker',
      description: 'A premium React + Vite application to design, configure, and log workouts offline with LocalStorage persistence.',
      language: 'JavaScript',
      langClass: 'javascript',
      stars: 18,
      forks: 2
    },
    {
      name: 'intrusion-detection-system-ml',
      description: 'Machine Learning network packet analyzer classifying benign versus anomalous network behaviors using Random Forest.',
      language: 'Python',
      langClass: 'python',
      stars: 12,
      forks: 4
    },
    {
      name: 'java-backend-structures',
      description: 'Implementation blueprints of typical REST API structures, Maven modules, and multithreading schemas in Spring Boot.',
      language: 'Java',
      langClass: 'java',
      stars: 8,
      forks: 1
    }
  ];

  return (
    <section id="github" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Open Source</span>
          <h2 className="section-title">GitHub Contributions</h2>
          <p className="section-subtitle">
            Exploring code architectures and pushing continuous commits. Explore my source implementations directly.
          </p>
        </div>

        <div className="github-activity-layout">
          <div className="github-grid">
            {repos.map((repo, idx) => (
              <motion.div
                key={repo.name}
                className="glass-card github-repo-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
              >
                <div className="repo-header">
                  <div className="repo-name">
                    <Code2 size={16} style={{ color: 'var(--accent-cyan)' }} />
                    <a href={`https://github.com/naitik2424/${repo.name}`} target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textDecoration: 'none' }}>
                      {repo.name}
                    </a>
                  </div>
                  <span className="repo-badge">Public</span>
                </div>

                <p className="repo-description">{repo.description}</p>

                <div className="repo-footer">
                  <div className="repo-lang">
                    <span className={`repo-lang-dot ${repo.langClass}`} style={{
                      display: 'inline-block',
                      width: '10px',
                      height: '10px',
                      borderRadius: '50%',
                      background: repo.language === 'Java' ? '#b07219' : repo.language === 'Python' ? '#3572A5' : '#f1e05a'
                    }} />
                    <span>{repo.language}</span>
                  </div>

                  <div className="repo-stats">
                    <span className="repo-stat-item">
                      <Star size={12} /> {repo.stars}
                    </span>
                    <span className="repo-stat-item">
                      <GitFork size={12} /> {repo.forks}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="github-cta-box">
            <a 
              href="https://github.com/naitik2424" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn btn-secondary"
            >
              <Github size={18} /> Connect on GitHub <ExternalLink size={14} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

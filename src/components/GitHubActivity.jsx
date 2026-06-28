import React, { useState, useEffect } from 'react';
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
  const [stats, setStats] = useState({
    easy: 0,
    medium: 0,
    hard: 0,
    total: 0,
    loading: true
  });

  useEffect(() => {
    fetch('https://alfa-leetcode-api.onrender.com/Naitikkumar7089/solved')
      .then(res => res.json())
      .then(data => {
        setStats({
          easy: data.easySolved || 70,
          medium: data.mediumSolved || 110,
          hard: data.hardSolved || 11,
          total: data.solvedProblem || 191,
          loading: false
        });
      })
      .catch(err => {
        console.error('Error fetching LeetCode stats:', err);
        setStats({
          easy: 70,
          medium: 110,
          hard: 11,
          total: 191,
          loading: false
        });
      });
  }, []);

  const repos = [
    {
      name: 'movie_recommendation-system',
      githubLink: 'https://github.com/naitik2424/movie_recommendation-system',
      description: 'An intelligent recommendation engine that suggests movies based on user preferences and content similarities.',
      language: 'Python',
      langClass: 'python',
      stars: 4,
      forks: 1
    },
    {
      name: 'Smart-exam-cheating-detection',
      githubLink: 'https://github.com/naitik2424/Smart-exam-cheating-detection',
      description: 'A robust SQL-based system designed to identify suspicious examination activities and analyze exam integrity.',
      language: 'SQL',
      langClass: 'sql',
      stars: 6,
      forks: 2
    },
    {
      name: 'Intrusion-Detection-System-Using-AI-ML',
      githubLink: 'https://github.com/naitik2424/Intrusion-Detection-System-Using-AI-ML',
      description: 'Machine Learning network packet analyzer classifying benign versus anomalous network behaviors using Random Forest.',
      language: 'Python',
      langClass: 'python',
      stars: 12,
      forks: 4
    }
  ];

  return (
    <section id="github" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Open Source & Coding Profiles</span>
          <h2 className="section-title">GitHub & LeetCode</h2>
          <p className="section-subtitle">
            Exploring code architectures, pushing continuous commits, and solving algorithmic challenges. Explore my code directly.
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
                onClick={() => window.open(repo.githubLink, '_blank')}
                style={{ cursor: 'pointer' }}
              >
                <div className="repo-header">
                  <div className="repo-name">
                    <Code2 size={16} style={{ color: 'var(--accent-cyan)' }} />
                    <a href={repo.githubLink} target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textDecoration: 'none' }} onClick={(e) => e.stopPropagation()}>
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
                      background: repo.language === 'SQL' ? '#e38c00' : repo.language === 'Python' ? '#3572A5' : '#f1e05a'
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

            {/* LeetCode Card */}
            <motion.div
              className="glass-card github-repo-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: repos.length * 0.1 }}
              onClick={() => window.open('https://leetcode.com/u/Naitikkumar7089/', '_blank')}
              style={{ border: '1px solid rgba(255, 161, 22, 0.2)', cursor: 'pointer' }}
            >
              <div className="repo-header">
                <div className="repo-name">
                  <Code2 size={16} style={{ color: '#FFA116' }} />
                  <a href="https://leetcode.com/u/Naitikkumar7089/" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textDecoration: 'none' }} onClick={(e) => e.stopPropagation()}>
                    Naitikkumar7089
                  </a>
                </div>
                <span className="repo-badge" style={{ color: '#FFA116', borderColor: 'rgba(255, 161, 22, 0.3)' }}>LeetCode</span>
              </div>

              <p className="repo-description" style={{ flexGrow: 1 }}>
                Solving algorithmic challenges and mastering Data Structures. Track my daily problem-solving journey directly.
              </p>

              <div className="repo-footer" style={{ flexWrap: 'wrap', gap: '0.5rem', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '1rem', marginTop: '1rem' }}>
                <div className="repo-lang">
                  <span className="repo-lang-dot" style={{ background: '#FFA116', width: '10px', height: '10px', borderRadius: '50%', display: 'inline-block' }} />
                  <span style={{ fontWeight: 600 }}>{stats.loading ? '...' : stats.total} Solved</span>
                </div>

                <div className="repo-stats" style={{ gap: '0.75rem', fontSize: '0.8rem' }}>
                  <span className="repo-stat-item" style={{ color: '#00b8a3' }}>
                    Easy: {stats.loading ? '-' : stats.easy}
                  </span>
                  <span className="repo-stat-item" style={{ color: '#ffc01e' }}>
                    Med: {stats.loading ? '-' : stats.medium}
                  </span>
                  <span className="repo-stat-item" style={{ color: '#ff375f' }}>
                    Hard: {stats.loading ? '-' : stats.hard}
                  </span>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="github-cta-box" style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a 
              href="https://github.com/naitik2424" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn btn-secondary"
            >
              <Github size={18} /> Connect on GitHub <ExternalLink size={14} />
            </a>
            <a 
              href="https://leetcode.com/u/Naitikkumar7089/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn btn-secondary"
              style={{ borderColor: 'rgba(255, 161, 22, 0.3)', color: '#FFA116' }}
            >
              <Code2 size={18} /> View LeetCode <ExternalLink size={14} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

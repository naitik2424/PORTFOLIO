import React from 'react';
import { motion } from 'framer-motion';
import { Award, Code2, GitPullRequest, Flame } from 'lucide-react';

export default function About() {
  const stats = [
    { number: '9.4', label: 'B.Tech CGPA', icon: <Award size={20} /> },
    { number: '400+', label: 'DSA Problems Solved', icon: <Code2 size={20} /> },
    { number: '5+', label: 'Personal Projects', icon: <GitPullRequest size={20} /> },
    { number: '365+', label: 'Days Consistency', icon: <Flame size={20} /> },
  ];

  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">About Me</span>
          <h2 className="section-title">Academic Merit Meets Project Innovation</h2>
          <p className="section-subtitle">
            A detail-oriented software developer building scalable backend microservices and exploring machine learning.
          </p>
        </div>

        <div className="about-grid">
          {/* Left Column: Narrative Biography */}
          <motion.div 
            className="about-text-content"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
          >
            <h3>Engineering reliable backends & training models.</h3>
            <p>
              I am currently pursuing my <strong>B.Tech in Computer Science Engineering (AI/ML Specialization)</strong> at IILM University, Greater Noida. With a current academic performance of <strong>9.4 CGPA</strong>, I treat software development as both an art and a science.
            </p>
            <p>
              My tech stack centers heavily around <strong>Java and Spring Boot</strong> for scalable server-side systems, and <strong>Python</strong> (using Scikit-Learn, NumPy, and Pandas) to build machine learning models. I enjoy writing clean, modular APIs and working closely with relational databases like MySQL.
            </p>
            <p>
              Beyond coding, I keep a strong focus on core Computer Science fundamentals—from Data Structures and Algorithms to Object-Oriented Programming, DBMS, and Computer Networks. I thrive in structured problem-solving environments.
            </p>
            <div className="highlight-box">
              <p>"My goal is to join a forward-thinking engineering team as a Software Developer Intern, where I can deploy robust code and learn from seasoned mentors."</p>
            </div>
          </motion.div>

          {/* Right Column: Statistics Grid */}
          <motion.div 
            className="stats-grid"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            {stats.map((stat, index) => (
              <div key={index} className="glass-card stat-item">
                <div style={{ color: 'var(--accent-cyan)', marginBottom: '0.5rem', display: 'flex', justifyContent: 'center' }}>
                  {stat.icon}
                </div>
                <div className="stat-number">{stat.number}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

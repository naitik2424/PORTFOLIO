import React from 'react';
import { motion } from 'framer-motion';
import { Award, Zap, Code } from 'lucide-react';

export default function DsaJourney() {
  // Generate a mock activity grid: 20 columns * 7 rows = 140 days
  const activityLevels = [
    0, 2, 4, 1, 0, 3, 2, 4, 1, 2, 0, 3, 4, 1, 2, 3, 0, 1, 2, 4,
    1, 3, 0, 2, 4, 1, 3, 0, 2, 4, 1, 3, 0, 2, 4, 1, 3, 0, 2, 4,
    2, 4, 1, 3, 0, 2, 4, 1, 3, 0, 2, 4, 1, 3, 0, 2, 4, 1, 3, 0,
    3, 0, 2, 4, 1, 3, 0, 2, 4, 1, 3, 0, 2, 4, 1, 3, 0, 2, 4, 1,
    4, 1, 3, 0, 2, 4, 1, 3, 0, 2, 4, 1, 3, 0, 2, 4, 1, 3, 0, 2,
    0, 2, 4, 1, 0, 3, 2, 4, 1, 2, 0, 3, 4, 1, 2, 3, 0, 1, 2, 4,
    1, 3, 0, 2, 4, 1, 3, 0, 2, 4, 1, 3, 0, 2, 4, 1, 3, 0, 2, 4
  ];

  const masteredTopics = [
    'Arrays & Hashing', 'Two Pointers', 'Sliding Window', 'Stacks & Queues',
    'Linked Lists', 'Binary Search', 'Trees & Graphs', 'Recursion & Backtracking',
    'Dynamic Programming', 'Greedy Algorithms', 'Bit Manipulation'
  ];

  return (
    <section id="dsa" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Problem Solving</span>
          <h2 className="section-title">Algorithmic Journey</h2>
          <p className="section-subtitle">
            Strengthening computer science fundamentals and logic through rigorous, everyday coding practices.
          </p>
        </div>

        <div className="dsa-journey-layout">
          {/* Left Column: Narrative & Solved Counts */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h3 style={{ fontSize: '1.75rem', fontWeight: 700, marginBottom: '1.25rem' }}>
              Actively solving coding problems and strengthening algorithmic thinking through regular LeetCode practice.
            </h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
              I dedicatedly solve complex logic challenges using standard Data Structures (Trees, Tries, Graphs, Heaps) and algorithm paradigms (Dynamic Programming, Backtracking, Divide and Conquer). This practices sharpens computational efficiency and prepares me to write low-complexity backend modules.
            </p>

            <div className="dsa-stats-cards">
              <div className="dsa-stat-card easy">
                <div className="dsa-number">150+</div>
                <div className="dsa-label">Easy Solved</div>
              </div>
              <div className="dsa-stat-card medium">
                <div className="dsa-number">200+</div>
                <div className="dsa-label">Medium Solved</div>
              </div>
              <div className="dsa-stat-card hard">
                <div className="dsa-number">50+</div>
                <div className="dsa-label">Hard Solved</div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Heatmap Grid & Mastery Tags */}
          <motion.div
            className="dsa-grid-visualization"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="glass-card dsa-grid-card">
              <div className="dsa-heatmap-title">
                <Zap size={16} style={{ color: 'var(--accent-cyan)' }} />
                <span>LeetCode & Contribution Consistency (Last 140 Days)</span>
              </div>
              
              <div className="consistency-grid-container">
                <div className="consistency-grid">
                  {activityLevels.map((level, idx) => (
                    <div 
                      key={idx} 
                      className={`consistency-cell ${level > 0 ? `level-${level}` : ''}`}
                      title={`Active Day: Level ${level} completion`}
                    />
                  ))}
                </div>
                
                <div className="consistency-legend">
                  <span>Less</span>
                  <div className="legend-cell" style={{ background: 'rgba(255, 255, 255, 0.04)' }} />
                  <div className="legend-cell level-1" />
                  <div className="legend-cell level-2" />
                  <div className="legend-cell level-3" />
                  <div className="legend-cell level-4" />
                  <span>More</span>
                </div>
              </div>

              <div style={{ marginTop: '2rem' }}>
                <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', marginBottom: '0.75rem', letterSpacing: '0.05em' }}>
                  Mastered Algorithmic Paradigms
                </div>
                <div className="dsa-topics-list">
                  {masteredTopics.map(topic => (
                    <span key={topic} className="dsa-topic-tag">{topic}</span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

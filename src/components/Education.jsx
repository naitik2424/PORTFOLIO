import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Award, CheckCircle } from 'lucide-react';

export default function Education() {
  const educationTimeline = [
    {
      institution: 'IILM University, Greater Noida',
      degree: 'B.Tech in Computer Science Engineering (AI/ML Specialization)',
      period: '2023 - 2027 (Expected)',
      bullets: [
        'Maintained a stellar current academic performance with a 9.4 CGPA.',
        'Core coursework includes Data Structures & Algorithms, Object-Oriented Programming, DBMS, Operating Systems, Computer Networks.',
        'Specialization tracks covering Applied Machine Learning, Neural Networks, and Data Analysis.',
        'Active participant in coding hackathons and software engineering workshops.'
      ]
    },
    {
      institution: 'Senior Secondary Education (CBSE Board)',
      degree: 'PCM (Physics, Chemistry, Mathematics)',
      period: 'Graduated 2023',
      bullets: [
        'Strong foundations in Algebra, Calculus, and Logic.',
        'Special interest in computer applications and algorithmic science.',
        'Maintained excellence across academic board metrics.'
      ]
    }
  ];

  return (
    <section id="education" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Education</span>
          <h2 className="section-title">Academic Timeline</h2>
          <p className="section-subtitle">
            An overview of my academic foundation, showing dedication to theoretical computer science and mathematics.
          </p>
        </div>

        <div className="education-timeline">
          {educationTimeline.map((item, index) => (
            <motion.div 
              key={index} 
              className="timeline-item"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
            >
              <div className="timeline-dot" />
              <div className="glass-card timeline-card">
                <div className="timeline-header">
                  <h3 className="timeline-institution">{item.institution}</h3>
                  <span className="timeline-period">{item.period}</span>
                </div>
                <h4 className="timeline-degree">{item.degree}</h4>
                <ul className="timeline-bullets">
                  {item.bullets.map((bullet, bulletIdx) => (
                    <li key={bulletIdx}>{bullet}</li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

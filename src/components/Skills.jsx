import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Code, Database, Brain, Cpu, Terminal, Wrench } from 'lucide-react';

export default function Skills() {
  const [activeTab, setActiveTab] = useState('All');

  const tabs = ['All', 'Languages', 'Backend & DB', 'AI / ML', 'Core CS & Tools'];

  const skillsData = [
    // Languages
    { name: 'Java', level: 90, category: 'Languages', icon: <Code size={16} /> },
    { name: 'Python', level: 85, category: 'Languages', icon: <Code size={16} /> },
    { name: 'SQL', level: 85, category: 'Languages', icon: <Code size={16} /> },
    
    // Backend & DB
    { name: 'Spring Boot', level: 85, category: 'Backend & DB', icon: <Database size={16} /> },
    { name: 'REST APIs', level: 88, category: 'Backend & DB', icon: <Database size={16} /> },
    { name: 'MySQL', level: 85, category: 'Backend & DB', icon: <Database size={16} /> },
    { name: 'MariaDB', level: 80, category: 'Backend & DB', icon: <Database size={16} /> },
    { name: 'Maven', level: 80, category: 'Backend & DB', icon: <Database size={16} /> },
    
    // AI / ML
    { name: 'Scikit-Learn', level: 85, category: 'AI / ML', icon: <Brain size={16} /> },
    { name: 'NumPy', level: 80, category: 'AI / ML', icon: <Brain size={16} /> },
    { name: 'Pandas', level: 85, category: 'AI / ML', icon: <Brain size={16} /> },
    { name: 'Matplotlib', level: 75, category: 'AI / ML', icon: <Brain size={16} /> },
    
    // Core CS & Tools
    { name: 'Data Structures & Algorithms', level: 90, category: 'Core CS & Tools', icon: <Cpu size={16} /> },
    { name: 'Object Oriented Programming', level: 88, category: 'Core CS & Tools', icon: <Cpu size={16} /> },
    { name: 'DBMS / SQL Design', level: 85, category: 'Core CS & Tools', icon: <Cpu size={16} /> },
    { name: 'Operating Systems', level: 80, category: 'Core CS & Tools', icon: <Cpu size={16} /> },
    { name: 'Computer Networks', level: 78, category: 'Core CS & Tools', icon: <Cpu size={16} /> },
    { name: 'Git & GitHub', level: 85, category: 'Core CS & Tools', icon: <Wrench size={16} /> },
    { name: 'IntelliJ IDEA', level: 88, category: 'Core CS & Tools', icon: <Wrench size={16} /> },
    { name: 'VS Code', level: 90, category: 'Core CS & Tools', icon: <Wrench size={16} /> },
  ];

  const filteredSkills = activeTab === 'All' 
    ? skillsData 
    : skillsData.filter(skill => skill.category === activeTab);

  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Skills</span>
          <h2 className="section-title">Technical Expertise</h2>
          <p className="section-subtitle">
            A comprehensive mapping of my development toolbelt, divided into programming, backend infrastructure, and computational theory.
          </p>
        </div>

        {/* Interactive tabs */}
        <div className="skills-tabs">
          {tabs.map((tab) => (
            <button
              key={tab}
              className={`skills-tab-btn ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <motion.div 
          className="skills-grid"
          layout
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
        >
          {filteredSkills.map((skill, index) => (
            <motion.div
              key={skill.name}
              className="glass-card skill-card"
              layout
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.03 }}
            >
              <div className="skill-card-inner">
                <div className="skill-header">
                  <div className="skill-title-wrapper">
                    <span className="skill-icon-box">{skill.icon}</span>
                    <span className="skill-name">{skill.name}</span>
                  </div>
                  <span className="skill-level-badge">{skill.level}%</span>
                </div>
                
                <div className="skill-bar-container">
                  <motion.div 
                    className="skill-bar-fill"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.2 }}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

import React from 'react';
import { motion } from 'framer-motion';
import styles from './TechStack.module.css';

const skills = {
  Languages: ['Python', 'JavaScript', 'C', 'HTML', 'CSS'],
  Frameworks: ['React', 'Vite', 'Tailwind CSS', 'Node.js', 'Kivy'],
  'Platforms & Tools': ['Firebase', 'Git', 'GitHub', 'SQLite', 'Vercel', 'Buildozer']
};

const TechStack = () => {
  return (
    <section className="section" id="techstack">
      <div className="container">
        <h2 className="section-title text-gradient">Tech Stack</h2>
        
        <div className={styles.stackContainer}>
          {Object.entries(skills).map(([category, items], idx) => (
            <motion.div 
              key={category}
              className={`${styles.categoryCard} glass-card`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
            >
              <h3 className={styles.categoryTitle}>{category}</h3>
              <div className={styles.skillsCloud}>
                {items.map((skill, index) => (
                  <motion.span
                    key={index}
                    className={styles.skillBadge}
                    whileHover={{ scale: 1.1, backgroundColor: 'rgba(0, 240, 255, 0.2)' }}
                    transition={{ type: 'spring', stiffness: 300 }}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;

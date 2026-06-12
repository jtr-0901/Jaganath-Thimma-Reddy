import React from 'react';
import { motion } from 'framer-motion';
import styles from './ImpactDashboard.module.css';

const stats = [
  { value: '5+', label: 'Products Built' },
  { value: '8+', label: 'Tech Events Organized' },
  { value: '4+', label: 'Professional Certifications' },
  { value: '133+', label: 'LinkedIn Followers' },
  { value: '1000+', label: 'Hours Learning' },
  { value: 'AI/ML', label: 'Focused' },
];

const ImpactDashboard = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 100 },
    },
  };

  return (
    <section className="section">
      <div className="container">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={containerVariants}
          className={styles.dashboardGrid}
        >
          {stats.map((stat, index) => (
            <motion.div 
              key={index} 
              variants={itemVariants}
              className={`${styles.statCard} glass-card`}
            >
              <div className={styles.statValue}>{stat.value}</div>
              <div className={styles.statLabel}>{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ImpactDashboard;

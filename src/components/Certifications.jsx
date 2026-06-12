import React from 'react';
import { motion } from 'framer-motion';
import { Award } from 'lucide-react';
import styles from './Certifications.module.css';

const certifications = [
  'IBM Python for Data Science',
  'IBM Data Analysis Using Python',
  'IBM Data Visualization Using Python',
  'Wadhwani Ignite Bootcamp – Idea to Plan',
  'Dev Conclave Bengaluru Participant'
];

const Certifications = () => {
  return (
    <section className="section" id="certifications">
      <div className="container">
        <h2 className="section-title text-gradient">Certifications & Achievements</h2>
        
        <div className={styles.certsContainer}>
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              className={`${styles.certCard} glass-card`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, rotateY: 10, rotateX: 10 }}
            >
              <Award className={styles.certIcon} size={30} />
              <p className={styles.certTitle}>{cert}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;

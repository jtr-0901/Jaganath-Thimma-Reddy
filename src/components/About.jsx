import React from 'react';
import { motion } from 'framer-motion';
import styles from './About.module.css';

const About = () => {
  return (
    <section className="section" id="about">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className={styles.aboutContainer}
        >
          <div className={styles.glowBox}></div>
          <div className={`${styles.content} glass-card`}>
            <h2 className="section-title text-gradient">Who Am I?</h2>
            
            <p className={styles.text}>
              I am an AI/ML student at <strong>REVA University</strong> passionate about building technology products that create real-world impact. My interests span <span className={styles.highlight}>Artificial Intelligence</span>, <span className={styles.highlight}>Full Stack Development</span>, <span className={styles.highlight}>Entrepreneurship</span>, Product Building, and Community Leadership.
            </p>
            
            <p className={styles.text}>
              I actively contribute to technical communities, organize events, build software products, and continuously learn emerging technologies. My goal is to merge technical excellence with business strategy to solve meaningful problems.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;

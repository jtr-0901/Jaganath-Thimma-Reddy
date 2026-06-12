import React from 'react';
import { motion } from 'framer-motion';
import { Rocket } from 'lucide-react';
import styles from './FutureVision.module.css';

const steps = ['Student', 'Developer', 'AI Engineer', 'Product Builder', 'Entrepreneur', 'Founder'];

const FutureVision = () => {
  return (
    <section className="section" id="vision">
      <div className="container">
        <motion.div
          className={`${styles.visionCard} glass-card`}
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className={styles.iconWrapper}>
            <Rocket size={40} className="text-gradient" />
          </div>
          <h2 className="section-title text-gradient">Where I'm Heading</h2>
          
          <div className={styles.content}>
            <p>I believe the future lies at the intersection of <strong>Artificial Intelligence, Product Development, and Business Strategy.</strong></p>
            <p>My long-term goal is to create impactful AI-driven products, build innovative startups, and solve meaningful real-world problems through technology.</p>
          </div>

          <div className={styles.roadmap}>
            {steps.map((step, index) => (
              <React.Fragment key={index}>
                <motion.div 
                  className={styles.step}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2, duration: 0.5 }}
                >
                  {step}
                </motion.div>
                {index < steps.length - 1 && (
                  <motion.div 
                    className={styles.arrow}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.2 + 0.1 }}
                  >→</motion.div>
                )}
              </React.Fragment>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FutureVision;

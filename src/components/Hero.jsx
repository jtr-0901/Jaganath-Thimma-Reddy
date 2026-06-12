import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Code, Globe, Mail } from 'lucide-react';
import styles from './Hero.module.css';

const Hero = () => {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className={`section ${styles.heroSection}`}>
      {/* Background elements */}
      <div className={styles.backgroundGlow}></div>
      <div className={styles.particlesContainer}>
        {/* We'll simulate particles with CSS or Framer Motion for now */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className={styles.particle}
            initial={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
              opacity: Math.random() * 0.5 + 0.1,
              scale: Math.random() * 0.5 + 0.5,
            }}
            animate={{
              y: [null, Math.random() * -100 - 50],
              opacity: [null, 0],
            }}
            transition={{
              duration: Math.random() * 10 + 5,
              repeat: Infinity,
              ease: 'linear',
            }}
          />
        ))}
      </div>

      <div className="container">
        <div className={styles.heroContent}>
          <motion.div 
            className={styles.imageContainer}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            {/* Using a placeholder for the professional photo until provided */}
            <div className={`${styles.imagePlaceholder} glass-card`}>
              <img src="/profile.jpg" alt="Jaganath Thimma Reddy" onError={(e) => {
                e.target.onerror = null;
                e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200' viewBox='0 0 24 24' fill='none' stroke='%23ffffff' stroke-width='1' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2'/%3E%3Ccircle cx='12' cy='7' r='4'/%3E%3C/svg%3E";
                e.target.style.padding = '40px';
                e.target.style.opacity = '0.5';
              }} />
            </div>
          </motion.div>

          <motion.div 
            className={styles.textContent}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          >
            <motion.h1 
              className={styles.title}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 1 }}
            >
              Jaganath <br/><span className="text-gradient">Thimma Reddy</span>
            </motion.h1>
            
            <motion.h2 
              className={styles.subtitle}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 1 }}
            >
              AI Builder. Community Leader. Future Entrepreneur.
            </motion.h2>
            
            <motion.p 
              className={styles.description}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 1 }}
            >
              Transforming ideas into products, communities, and impactful technology.
            </motion.p>

            <motion.div 
              className={styles.actions}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 1 }}
            >
              <button className={styles.primaryBtn} onClick={() => scrollToSection('timeline')}>
                Explore My Journey <ArrowRight size={20} />
              </button>
              <button className={styles.secondaryBtn} onClick={() => scrollToSection('projects')}>
                View Projects
              </button>
            </motion.div>

            <motion.div 
              className={styles.socials}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2, duration: 1 }}
            >
              <a href="https://github.com/jtr-0901" target="_blank" rel="noreferrer" className={styles.socialIcon}>
                <Code size={24} />
              </a>
              <a href="https://linkedin.com/in/jaganath-thimma-reddy-3a7533382" target="_blank" rel="noreferrer" className={styles.socialIcon}>
                <Globe size={24} />
              </a>
              <a href="mailto:jaganathtreddy2008@gmail.com" className={styles.socialIcon}>
                <Mail size={24} />
              </a>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

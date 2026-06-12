import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Globe, Code } from 'lucide-react';
import styles from './ContactFooter.module.css';

const ContactFooter = () => {
  return (
    <footer className={styles.footer} id="contact">
      <div className="container">
        <div className={styles.contactContainer}>
          <motion.div 
            className={styles.contactInfo}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className={styles.title}>Let's Build Something<br/><span className="text-gradient">Together.</span></h2>
            <p className={styles.subtitle}>Open for collaborations, opportunities, and networking.</p>
            
            <div className={styles.socialLinks}>
              <a href="mailto:jaganathtreddy2008@gmail.com" className={styles.socialItem}>
                <div className={styles.iconBox}><Mail size={20} /></div>
                <span>jaganathtreddy2008@gmail.com</span>
              </a>
              <a href="https://linkedin.com/in/jaganath-thimma-reddy-3a7533382" target="_blank" rel="noreferrer" className={styles.socialItem}>
                <div className={styles.iconBox}><Globe size={20} /></div>
                <span>LinkedIn Profile</span>
              </a>
              <a href="https://github.com/jtr-0901" target="_blank" rel="noreferrer" className={styles.socialItem}>
                <div className={styles.iconBox}><Code size={20} /></div>
                <span>GitHub Profile</span>
              </a>
            </div>
          </motion.div>
          
          <motion.div 
            className={`${styles.contactForm} glass-card`}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <form onSubmit={(e) => e.preventDefault()}>
              <div className={styles.formGroup}>
                <label>Name</label>
                <input type="text" placeholder="John Doe" />
              </div>
              <div className={styles.formGroup}>
                <label>Email</label>
                <input type="email" placeholder="john@example.com" />
              </div>
              <div className={styles.formGroup}>
                <label>Message</label>
                <textarea rows="4" placeholder="How can we collaborate?"></textarea>
              </div>
              <button className={styles.submitBtn}>Send Message</button>
            </form>
          </motion.div>
        </div>

        <div className={styles.footerBottom}>
          <div className={styles.quote}>
            "Today's experiments become tomorrow's innovations."
            <div className={styles.author}>— Jaganath Thimma Reddy</div>
          </div>
          <div className={styles.copyright}>
            &copy; {new Date().getFullYear()} Jaganath Thimma Reddy. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default ContactFooter;

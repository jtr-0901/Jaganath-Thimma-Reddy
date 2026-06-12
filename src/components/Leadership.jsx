import React from 'react';
import { motion } from 'framer-motion';
import { Users } from 'lucide-react';
import styles from './Leadership.module.css';

const leadershipData = [
  { title: 'AI NEX 2026', role: 'Technical Coordinator & Organizer', desc: 'Organized and coordinated a 24-hour AI Hackathon challenge.' },
  { title: 'AI-Rena 2.0', role: 'Technical Team', desc: 'Supported event execution and technical operations.' },
  { title: 'Alumni Connect 2025', role: 'Organizing Team Member', desc: 'Helped host and coordinate alumni-industry networking sessions.' },
  { title: 'Codethon', role: 'Volunteer', desc: 'Supported event operations and participant engagement.' },
  { title: 'AiFi Club', role: 'Technical Team Member', desc: 'Contributing to hackathons, AI events, and technical initiatives.' },
];

const Leadership = () => {
  return (
    <section className="section" id="leadership">
      <div className="container">
        <h2 className="section-title text-gradient">Building Communities Beyond Code</h2>
        
        <div className={styles.leadershipGrid}>
          {leadershipData.map((item, index) => (
            <motion.div
              key={index}
              className={`${styles.leadershipCard} glass-card`}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className={styles.iconWrapper}>
                <Users size={24} />
              </div>
              <h3 className={styles.title}>{item.title}</h3>
              <div className={styles.role}>{item.role}</div>
              <p className={styles.desc}>{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Leadership;

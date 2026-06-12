import React from 'react';
import { motion } from 'framer-motion';
import styles from './Timeline.module.css';

const timelineEvents = [
  { year: '2025', title: 'Started B.Tech CSE (AI/ML)', description: 'Began the journey at REVA University.' },
  { year: '2025', title: 'Joined AiFi Club', description: 'Technical Team Member.' },
  { year: '2025', title: 'Volunteered at Codethon', description: 'Supported event operations.' },
  { year: '2025', title: 'Organized Alumni Connect', description: 'Coordinated industry networking.' },
  { year: '2025', title: 'Completed IBM Certifications', description: 'Data Science & Python.' },
  { year: '2026', title: 'AI-Rena 2.0 Technical Team', description: 'Event execution and technical operations.' },
  { year: '2026', title: 'AI NEX 2026 Organizer', description: 'Technical Coordinator for 24-hour hackathon.' },
  { year: 'Present', title: 'Building UniRido & AI Products', description: 'Developing flagship products.' },
];

const Timeline = () => {
  return (
    <section className="section" id="timeline">
      <div className="container">
        <h2 className="section-title text-gradient">Journey Timeline</h2>
        
        <div className={styles.timelineContainer}>
          <div className={styles.timelineLine}></div>
          
          {timelineEvents.map((event, index) => (
            <motion.div
              key={index}
              className={styles.timelineItem}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className={styles.timelineDot}></div>
              <div className={`${styles.timelineContent} glass-card`}>
                <span className={styles.year}>{event.year}</span>
                <h3 className={styles.title}>{event.title}</h3>
                <p className={styles.description}>{event.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Timeline;

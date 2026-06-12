import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Code } from 'lucide-react';
import styles from './Projects.module.css';

const projectsData = [
  {
    title: 'UniRido',
    tagline: 'Making College Travel Smarter',
    description: 'A ride-sharing platform designed specifically for college students with user and admin portals.',
    tech: ['React', 'Vite', 'Firebase', 'Tailwind CSS'],
    status: 'Flagship Project',
    featured: true
  },
  {
    title: 'PyChess',
    tagline: 'Chess Meets AI',
    description: 'A mobile chess application with AI-powered opponents and move replay functionality.',
    tech: ['Python', 'Kivy', 'SQLite', 'Buildozer'],
    featured: true
  },
  {
    title: 'AiFi',
    tagline: 'AI-Powered Digital Experiences',
    description: 'A full-stack AI-powered web application built using modern technologies.',
    tech: ['React', 'Node.js', 'JavaScript'],
    featured: false
  },
  {
    title: 'Currency Converter Pro',
    tagline: 'Real-Time Currency Intelligence',
    description: 'Browser extension that automatically converts currencies on webpages with offline cache.',
    tech: ['JavaScript', 'HTML', 'CSS', 'REST APIs'],
    featured: false
  },
  {
    title: '2D Graphic Editor',
    tagline: 'Engineering Graphics From Scratch',
    description: 'A graphics editor developed in C supporting shape creation and manipulation.',
    tech: ['C Programming'],
    featured: false
  }
];

const Projects = () => {
  return (
    <section className="section" id="projects">
      <div className="container">
        <h2 className="section-title text-gradient">Featured Projects</h2>
        
        <div className={styles.projectsGrid}>
          {projectsData.map((project, index) => (
            <motion.div
              key={index}
              className={`${styles.projectCard} glass-card ${project.featured ? styles.featured : ''}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className={styles.projectHeader}>
                <div>
                  <h3 className={styles.title}>{project.title}</h3>
                  <p className={styles.tagline}>{project.tagline}</p>
                </div>
                {project.status && (
                  <span className={styles.statusBadge}>{project.status}</span>
                )}
              </div>
              
              <p className={styles.description}>{project.description}</p>
              
              <div className={styles.techStack}>
                {project.tech.map((tech, idx) => (
                  <span key={idx} className={styles.techBadge}>{tech}</span>
                ))}
              </div>
              
              <div className={styles.links}>
                <button className={styles.iconBtn} aria-label="Code Repo">
                  <Code size={20} />
                </button>
                <button className={styles.iconBtn} aria-label="Live Demo">
                  <ExternalLink size={20} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;

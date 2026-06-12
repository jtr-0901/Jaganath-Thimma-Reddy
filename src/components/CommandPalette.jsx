import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Home, Briefcase, User, Mail, Award, BookOpen, Rocket } from 'lucide-react';
import styles from './CommandPalette.module.css';

const navItems = [
  { id: 'hero', name: 'Home', icon: Home },
  { id: 'about', name: 'About', icon: User },
  { id: 'timeline', name: 'Timeline', icon: BookOpen },
  { id: 'projects', name: 'Projects', icon: Briefcase },
  { id: 'leadership', name: 'Leadership', icon: Users },
  { id: 'certifications', name: 'Certifications', icon: Award },
  { id: 'vision', name: 'Future Vision', icon: Rocket },
  { id: 'contact', name: 'Contact', icon: Mail },
];

// Reusing icon component dynamically is tricky, so just mapping string to icon
import { Users } from 'lucide-react';

const CommandPalette = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const filteredItems = navItems.filter((item) =>
    item.name.toLowerCase().includes(query.toLowerCase())
  );

  const handleSelect = (id) => {
    setIsOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setQuery('');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className={styles.overlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
          />
          <motion.div
            className={`${styles.paletteContainer} glass-card`}
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ duration: 0.2 }}
          >
            <div className={styles.searchHeader}>
              <Search size={20} className={styles.searchIcon} />
              <input
                type="text"
                placeholder="Search pages or type a command..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className={styles.searchInput}
                autoFocus
              />
              <div className={styles.escBadge}>ESC</div>
            </div>

            <div className={styles.resultsContainer}>
              {filteredItems.length > 0 ? (
                <div className={styles.resultsList}>
                  <div className={styles.resultsLabel}>Navigation</div>
                  {filteredItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.id}
                        className={styles.resultItem}
                        onClick={() => handleSelect(item.id)}
                      >
                        <Icon size={18} className={styles.resultIcon} />
                        {item.name}
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className={styles.noResults}>No results found for "{query}"</div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CommandPalette;

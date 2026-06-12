import React from 'react';
import './App.css';
import CommandPalette from './components/CommandPalette';
import Hero from './components/Hero';
import ImpactDashboard from './components/ImpactDashboard';
import About from './components/About';
import Timeline from './components/Timeline';
import Projects from './components/Projects';
import Leadership from './components/Leadership';
import Certifications from './components/Certifications';
import TechStack from './components/TechStack';
import FutureVision from './components/FutureVision';
import AskJaganAI from './components/AskJaganAI';
import ContactFooter from './components/ContactFooter';

function App() {
  return (
    <>
      <CommandPalette />
      
      {/* Global Navigation could be added here, but Command Palette works as a nav too */}
      <nav style={{ position: 'fixed', top: 0, width: '100%', padding: '1rem 2rem', display: 'flex', justifyContent: 'space-between', zIndex: 100, backdropFilter: 'blur(10px)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        <div style={{ fontWeight: 700, fontFamily: 'Outfit', letterSpacing: '1px' }}>JTR.</div>
        <div style={{ fontSize: '0.9rem', color: '#a1a1aa', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <kbd style={{ background: 'rgba(255,255,255,0.1)', padding: '2px 6px', borderRadius: '4px' }}>Ctrl</kbd> + <kbd style={{ background: 'rgba(255,255,255,0.1)', padding: '2px 6px', borderRadius: '4px' }}>K</kbd> to Navigate
        </div>
      </nav>

      <main>
        <div id="hero"><Hero /></div>
        <ImpactDashboard />
        <About />
        <Timeline />
        <Projects />
        <Leadership />
        <Certifications />
        <TechStack />
        <FutureVision />
        <AskJaganAI />
        <ContactFooter />
      </main>
    </>
  );
}

export default App;

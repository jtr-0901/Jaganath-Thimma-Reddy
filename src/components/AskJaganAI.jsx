import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Bot } from 'lucide-react';
import styles from './AskJaganAI.module.css';

const knowledgeBase = [
  { keywords: ['who', 'jagan'], answer: 'I am Jaganath Thimma Reddy, an AI/ML student at REVA University. I am passionate about Artificial Intelligence, Full Stack Development, and Entrepreneurship.' },
  { keywords: ['projects', 'built'], answer: 'I have built several projects including UniRido (a college ride-sharing app), PyChess (an AI-powered chess game), AiFi (an AI digital experience app), and Currency Converter Pro.' },
  { keywords: ['technologies', 'tech', 'stack', 'know'], answer: 'I work with Python, JavaScript, React, Vite, Node.js, Tailwind CSS, Firebase, Git, and SQLite.' },
  { keywords: ['events', 'organized'], answer: 'I have organized AI NEX 2026 (a 24-hour hackathon) and Alumni Connect 2025. I was also part of the technical team for AI-Rena 2.0 and volunteered at Codethon.' },
  { keywords: ['certifications', 'achievements'], answer: 'I hold IBM certifications in Python for Data Science, Data Analysis, and Data Visualization, and participated in the Wadhwani Ignite Bootcamp.' },
  { keywords: ['future', 'goals', 'heading'], answer: 'My long-term goal is to create impactful AI-driven products, build innovative startups, and become a founder in the AI tech space.' }
];

const getAIResponse = (query) => {
  const q = query.toLowerCase();
  for (let kb of knowledgeBase) {
    if (kb.keywords.some(kw => q.includes(kw))) {
      return kb.answer;
    }
  }
  return "I'm not sure about that. Try asking about my projects, skills, events, or future goals!";
};

const AskJaganAI = () => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    { sender: 'ai', text: 'Hi! I am Ask Jagan AI. What would you like to know about Jaganath?' }
  ]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = { sender: 'user', text: input };
    const aiMsg = { sender: 'ai', text: getAIResponse(input) };

    setMessages([...messages, userMsg, aiMsg]);
    setInput('');
  };

  return (
    <section className="section" id="ai">
      <div className="container">
        <div className={styles.aiContainer}>
          <div className={styles.aiHeader}>
            <Bot size={32} className={styles.botIcon} />
            <h2 className="section-title text-gradient" style={{ marginBottom: 0 }}>Ask Jagan AI</h2>
          </div>
          
          <div className={`${styles.chatWindow} glass-card`}>
            <div className={styles.messagesContainer}>
              {messages.map((msg, idx) => (
                <motion.div 
                  key={idx} 
                  className={`${styles.messageWrapper} ${msg.sender === 'user' ? styles.userMsg : styles.aiMsg}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className={styles.bubble}>
                    {msg.text}
                  </div>
                </motion.div>
              ))}
            </div>

            <form onSubmit={handleSend} className={styles.inputArea}>
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask me anything..." 
                className={styles.inputField}
              />
              <button type="submit" className={styles.sendBtn}>
                <Send size={20} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AskJaganAI;

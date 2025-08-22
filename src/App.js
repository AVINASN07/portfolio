// src/App.js
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import ThemeToggle from './components/ThemeToggle';
import './styles/App.css';

function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={`App ${darkMode ? 'dark' : 'light'}`}>
      <ThemeToggle darkMode={darkMode} setDarkMode={setDarkMode} />
      <Navbar />
      
      <AnimatePresence>
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Contact />
        </main>
      </AnimatePresence>
      
      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="footer"
      >
        <p>© {new Date().getFullYear()} My Portfolio. All rights reserved.</p>
      </motion.footer>
    </div>
  );
}

export default App;
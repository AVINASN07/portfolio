// src/components/Hero.jsx
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaTwitter, FaArrowRight } from 'react-icons/fa';
import avinash from './../assets/avinash.jpg'

const Hero = () => {
  return (
    <section id="home" className="hero-section">
      {/* Decorative circles */}
      <div className="decorative-circle circle-1"></div>
      <div className="decorative-circle circle-2"></div>
      
      <div className="container">
        <div className="hero-content">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hero-text"
          >
            <motion.h4
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              Hi, I'm
            </motion.h4>
            <motion.h1
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              Avinash <span className="text-gradient">Aparnathi</span>
            </motion.h1>
            <motion.h2
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              Frontend Developer & UI Specialist
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
            >
              I create beautiful, performant digital experiences with modern web technologies.
            </motion.p>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
              className="hero-buttons"
            >
              <a href="#contact" className="btn primary">
                Contact Me <FaArrowRight />
                <span className="hover-effect"></span>
              </a>
              <a href="#projects" className="btn secondary">
                View Work
                <span className="hover-effect"></span>
              </a>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="hero-image"
          >
            <div className="image-wrapper glass">
              <div className="placeholder-image">
                <img className='heroImage' src={avinash} alt="" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="social-links"
      >
        <a href="https://github.com/AVINASN07" target="https://github.com/AVINASN07" rel="noreferrer" className="glass">
          <FaGithub />
        </a>
        <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="glass">
          <FaLinkedin />
        </a>
        <a href="https://twitter.com" target="_blank" rel="noreferrer" className="glass">
          <FaTwitter />
        </a>
      </motion.div>
    </section>
  );
};

export default Hero;
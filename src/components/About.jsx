// src/components/About.jsx
import { motion } from 'framer-motion';

const About = () => {
  const experiences = [
    {
      id: 1,
      role: 'Frontend Developer',
      company: 'Tech Corp',
      period: '2020 - Present',
      description: 'Building responsive web applications with React and modern JavaScript.'
    },
    {
      id: 2,
      role: 'UI Developer',
      company: 'Design Studio',
      period: '2018 - 2020',
      description: 'Created interactive user interfaces and collaborated with designers.'
    }
  ];

  return (
    <section id="about" className="about-section">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="section-header"
      >
        <h2>About Me</h2>
        <p>Get to know me better</p>
      </motion.div>

      <div className="about-content">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="about-text"
        >
          <h3>Who am I?</h3>
          <p>
            I'm a passionate frontend developer with 5+ years of experience creating
            modern web applications. I specialize in React, JavaScript, and CSS, and
            I'm always eager to learn new technologies.
          </p>
          <p>
            When I'm not coding, you can find me hiking, reading sci-fi novels, or
            experimenting with new recipes in the kitchen.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="experience"
        >
          <h3>Experience</h3>
          <div className="timeline">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                viewport={{ once: true }}
                className="timeline-item"
              >
                <div className="timeline-marker"></div>
                <div className="timeline-content">
                  <h4>{exp.role}</h4>
                  <p className="company">{exp.company} • {exp.period}</p>
                  <p>{exp.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
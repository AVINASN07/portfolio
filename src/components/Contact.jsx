// src/components/Contact.jsx
import { motion } from 'framer-motion';
import { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { FiSend, FiMail, FiMapPin, FiPhone } from 'react-icons/fi';

const Contact = () => {
  const formRef = useRef();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    emailjs.sendForm(
      'YOUR_SERVICE_ID',
      'YOUR_TEMPLATE_ID',
      formRef.current,
      'YOUR_PUBLIC_KEY'
    )
    .then((result) => {
      setSubmitMessage({ type: 'success', text: 'Message sent successfully! I will get back to you soon.' });
      setFormData({ name: '', email: '', message: '' });
    }, (error) => {
      setSubmitMessage({ type: 'error', text: 'Failed to send message. Please try again or email me directly.' });
    })
    .finally(() => {
      setIsSubmitting(false);
      setTimeout(() => setSubmitMessage(null), 5000);
    });
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="section-header"
        >
          <h2>Get In Touch</h2>
          <p>Have a project in mind or want to collaborate? Reach out and let's create something amazing together.</p>
        </motion.div>

        <div className="contact-content">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="contact-info glass"
          >
            <h3>Contact Information</h3>
            <p>Feel free to reach out for collaborations or just a friendly hello. I'm always open to discussing new projects and opportunities.</p>
            
            <div className="info-item">
              <h4>
                <FiMail className="icon" /> Email
              </h4>
              <a href="mailto:hello@example.com">hello@example.com</a>
            </div>
            
            <div className="info-item">
              <h4>
                <FiMapPin className="icon" /> Location
              </h4>
              <p>San Francisco, CA</p>
            </div>
            
            <div className="info-item">
              <h4>
                <FiPhone className="icon" /> Phone
              </h4>
              <p>+1 (555) 123-4567</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="contact-form glass"
          >
            <form ref={formRef} onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Your Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  required
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="email">Your Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  required
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="message">Your Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Hi there, I'd like to talk about..."
                  rows="6"
                  required
                />
              </div>
              
              <motion.button
                type="submit"
                className="btn primary"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Sending...' : (
                  <>
                    Send Message <FiSend className="icon" />
                  </>
                )}
              </motion.button>
            </form>

            {submitMessage && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className={`submit-message ${submitMessage.type}`}
              >
                {submitMessage.text}
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
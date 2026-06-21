import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Send, CheckCircle } from 'lucide-react';

const Github = ({ size = 24, className }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);

export default function Contact() {
  const [formState, setFormState] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const tempErrors = {};
    if (!formState.name.trim()) tempErrors.name = 'Name is required';
    else if (formState.name.length < 3) tempErrors.name = 'Name must be at least 3 characters';
    
    if (!formState.email.trim()) tempErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formState.email)) tempErrors.email = 'Please provide a valid email';
    
    if (!formState.message.trim()) tempErrors.message = 'Message is required';
    else if (formState.message.length < 10) tempErrors.message = 'Message must be at least 10 characters';
    
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      // Simulate API submit
      setSubmitted(true);
      setFormState({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setSubmitted(false), 5000);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormState({ ...formState, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Connect</span>
          <h2 className="section-title">Get In Touch</h2>
          <p className="section-subtitle">
            Hiring for an internship or want to talk backend architecture? Send a note, and let's start a conversation.
          </p>
        </div>

        <div className="contact-layout">
          {/* Left Column: Info Cards */}
          <motion.div 
            className="contact-info-col"
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="contact-method-card">
              <div className="contact-method-icon">
                <Mail size={20} />
              </div>
              <div className="contact-method-details">
                <h4>Email</h4>
                <a href="mailto:naitik.kumar2424@gmail.com">naitik.kumar2424@gmail.com</a>
              </div>
            </div>

            <div className="contact-method-card">
              <div className="contact-method-icon">
                <Github size={20} />
              </div>
              <div className="contact-method-details">
                <h4>GitHub</h4>
                <a href="https://github.com/naitik2424" target="_blank" rel="noopener noreferrer">github.com/naitik2424</a>
              </div>
            </div>

            <div className="contact-method-card">
              <div className="contact-method-icon">
                <MapPin size={20} />
              </div>
              <div className="contact-method-details">
                <h4>Location</h4>
                <p>Greater Noida, UP, India</p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Interactive Form */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            <div className="glass-card contact-form-card">
              {submitted ? (
                <motion.div 
                  className="form-success-alert"
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                >
                  <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '0.5rem' }}>
                    <CheckCircle size={36} />
                  </div>
                  <h3>Message Sent Successfully!</h3>
                  <p style={{ marginTop: '0.25rem', fontSize: '0.88rem', color: 'rgba(16, 185, 129, 0.8)' }}>
                    Thank you for reaching out. I will get back to you shortly.
                  </p>
                </motion.div>
              ) : (
                <form className="contact-form" onSubmit={handleSubmit}>
                  <div className="form-group-row">
                    <div className="form-group">
                      <label className="form-label" htmlFor="name">Name</label>
                      <input 
                        className="form-input" 
                        type="text" 
                        id="name"
                        name="name" 
                        value={formState.name}
                        onChange={handleChange}
                        placeholder="John Doe"
                      />
                      {errors.name && <span className="form-error">{errors.name}</span>}
                    </div>

                    <div className="form-group">
                      <label className="form-label" htmlFor="email">Email</label>
                      <input 
                        className="form-input" 
                        type="email" 
                        id="email"
                        name="email" 
                        value={formState.email}
                        onChange={handleChange}
                        placeholder="john@example.com"
                      />
                      {errors.email && <span className="form-error">{errors.email}</span>}
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="subject">Subject</label>
                    <input 
                      className="form-input" 
                      type="text" 
                      id="subject"
                      name="subject" 
                      value={formState.subject}
                      onChange={handleChange}
                      placeholder="Internship / Project Opportunity"
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="message">Message</label>
                    <textarea 
                      className="form-input" 
                      id="message"
                      name="message" 
                      value={formState.message}
                      onChange={handleChange}
                      placeholder="Hi Naitik, we reviewed your projects and would love to..."
                    />
                    {errors.message && <span className="form-error">{errors.message}</span>}
                  </div>

                  <button className="btn btn-primary" type="submit" style={{ alignSelf: 'flex-start' }}>
                    Send Message <Send size={16} />
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

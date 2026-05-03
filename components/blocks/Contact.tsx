"use client";
import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section className="contact-ultra-clean">
      <div className="contact-wrapper-new">
        
        {/* Visual Side */}
        <div className="contact-visual-side">
          <img src="/images/const-7.webp" alt="Construction Precision" />
          <div className="visual-overlay-text">
            <motion.div
               initial={{ opacity: 0, x: -30 }}
               whileInView={{ opacity: 1, x: 0 }}
               transition={{ duration: 0.8 }}
            >
                <p style={{ color: '#38bdf8', fontWeight: 900, letterSpacing: '4px', fontSize: '11px', marginBottom: '20px' }}>
                    GET IN TOUCH
                </p>
                <h2>Precision<br />Meets<br />Passion.</h2>
            </motion.div>
          </div>
        </div>

        {/* Clean Form Side */}
        <div className="clean-form-side">
          <div style={{ marginBottom: '50px' }}>
            <h3 style={{ fontSize: '2.2rem', fontWeight: 800, color: '#0f172a', letterSpacing: '-1px' }}>Start Your Journey</h3>
            <p style={{ color: '#64748b', marginTop: '10px', fontSize: '1.1rem' }}>Tell us about your project requirements and let's build together.</p>
          </div>

          <form>
            <input type="text" className="minimal-input" placeholder="Your Full Name" required />
            <input type="email" className="minimal-input" placeholder="Email Address" required />
            <input type="text" className="minimal-input" placeholder="Project Type (Industrial, Web, etc.)" required />
            <textarea rows={3} className="minimal-input" placeholder="Describe your vision..." required></textarea>

            <motion.button
              whileHover={{ scale: 1.05, backgroundColor: '#0ea5e9' }}
              whileTap={{ scale: 0.95 }}
              style={{
                background: '#0f172a',
                color: '#ffffff',
                padding: '22px 50px',
                borderRadius: '100px',
                fontWeight: 900,
                fontSize: '13px',
                textTransform: 'uppercase',
                letterSpacing: '2px',
                marginTop: '20px',
                cursor: 'pointer',
                border: 'none',
                boxShadow: '0 20px 40px rgba(15, 23, 42, 0.2)'
              }}
            >
              Send Message
            </motion.button>
          </form>
        </div>

      </div>
    </section>
  );
}
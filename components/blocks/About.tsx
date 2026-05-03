"use client";

import { content } from "@/data/content";
import { motion } from "framer-motion";

export default function About() {
  const { about } = content;

  return (
    <section id="about" className="about-section">
      <div className="about-container">
        
        {/* Left Side: Visuals */}
        <motion.div 
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="about-image-wrapper"
        >
          <img src={about.image} alt="Vantage Construction" className="about-main-img" />
          
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="about-experience-badge"
          >
            <h3 style={{ fontSize: '3rem', fontWeight: 900, margin: 0 }}>{about.floatingCard.value}</h3>
            <p style={{ fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '2px', opacity: 0.9 }}>
                {about.floatingCard.label}
            </p>
          </motion.div>
        </motion.div>

        {/* Right Side: Content */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <span className="about-badge">{about.badge}</span>
          <h2 className="about-heading" style={{ whiteSpace: 'pre-line' }}>{about.heading}</h2>
          <p className="about-text">{about.body}</p>

          <div className="about-points">
            {about.points.map((point, idx) => (
              <div key={idx} className="point-item">
                <span className="point-icon">✓</span>
                {point}
              </div>
            ))}
          </div>

          <a href={about.cta.href} className="btn-primary" style={{
            background: '#1f2937',
            color: 'white',
            padding: '18px 35px',
            borderRadius: '12px',
            display: 'inline-block',
            fontWeight: 700,
            textDecoration: 'none',
            transition: 'all 0.3s'
          }}>
            {about.cta.label} →
          </a>
        </motion.div>

      </div>
    </section>
  );
}
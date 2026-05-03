"use client";
import { motion } from "framer-motion";

export default function CTA() {
  return (
    <section className="cta-power-wrap">
      <motion.div 
        initial={{ y: 50, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="cta-power-card"
      >
        {/* Faded Watermark for Background Texture Only */}
        <div className="cta-watermark">VANTAGE</div>

        <div className="cta-content-box">
          <h2 style={{ 
            marginBottom: '20px', 
            fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', 
            fontWeight: 950,
            lineHeight: 1.1
          }}>
            LET'S CONSTRUCT <br/> THE FUTURE.
          </h2>
          
          <p style={{ 
            fontSize: '1.2rem', 
            maxWidth: '650px', 
            margin: '0 auto 50px auto',
            fontWeight: 500
          }}>
            Whether it’s a high-scale commercial project or a specialized structural design, 
            Vantage brings global standards to every square inch.
          </p>
          
          <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <motion.button 
              whileHover={{ scale: 1.05, background: '#ffffff', color: '#0ea5e9' }}
              style={{ 
                background: '#0ea5e9', 
                color: '#ffffff', 
                padding: '20px 50px', 
                borderRadius: '100px', 
                fontWeight: 900, 
                border: 'none', 
                cursor: 'pointer',
                boxShadow: '0 15px 30px rgba(14, 165, 233, 0.3)'
              }}
            >
              CONSULTATION
            </motion.button>

            <motion.button 
              whileHover={{ scale: 1.05, borderColor: '#ffffff' }}
              style={{ 
                border: '2px solid rgba(255,255,255,0.3)', 
                background: 'transparent',
                color: '#ffffff', 
                padding: '20px 50px', 
                borderRadius: '100px', 
                fontWeight: 900, 
                cursor: 'pointer' 
              }}
            >
              OUR WORK
            </motion.button>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
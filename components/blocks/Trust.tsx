"use client";

import { motion } from "framer-motion";

// 1. Interface define ki taake build fail na ho
interface TrustProps {
  data: {
    badge?: string;
    heading?: string;
    points?: { title: string; desc: string }[];
  };
}

export default function Trust({ data }: TrustProps) {
  // Default points agar data mein na hon
  const points = data?.points || [
    { title: "Safety Intelligence", desc: "AI-driven safety monitoring on all construction sites." },
    { title: "Zero Delay Policy", desc: "Precision scheduling that guarantees project completion." },
    { title: "Value Engineering", desc: "Optimizing costs without compromising structural integrity." }
  ];

  return (
    <section className="trust-section-light">
      <div className="trust-container">
        
        {/* Left: Image Side */}
        <motion.div 
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="trust-image-visual"
        >
          <img 
            className="main-project-img"
            src="/images/const-6.webp" 
            alt="Engineering Excellence" 
          />
          
          {/* Floating Glass Stat Card */}
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="glass-stat-card"
          >
            <div className="stat-circle">99%</div>
            <div>
              <p style={{ margin: 0, fontSize: '12px', fontWeight: 700, color: '#64748b', textTransform: 'uppercase' }}>Client</p>
              <h5 style={{ margin: 0, fontSize: '18px', fontWeight: 900, color: '#0f172a' }}>Retention Rate</h5>
            </div>
          </motion.div>
        </motion.div>

        {/* Right: Content Side */}
        <div className="trust-content-v2">
          <motion.span 
            style={{ 
              color: '#0ea5e9', 
              fontWeight: 900, 
              fontSize: '12px', 
              letterSpacing: '5px',
              textTransform: 'uppercase' 
            }}
          >
            {data?.badge || "CORE STRENGTHS"}
          </motion.span>
          
          <h2 style={{ fontFamily: 'var(--font-heading)', marginTop: '20px' }}>
            {data?.heading || "Building Beyond Expectations."}
          </h2>

          <div style={{ marginTop: '40px' }}>
            {points.map((p, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.2 }}
                className="trust-item"
              >
                <span className="trust-number">0{i + 1}</span>
                <div className="trust-info">
                  <h4>{p.title}</h4>
                  <p>{p.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Minimal Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-modern" // Apni CSS class use karna behtar hai
            style={{
              marginTop: '50px',
              padding: '18px 40px',
              background: '#0f172a',
              color: 'white',
              borderRadius: '100px',
              fontWeight: 700,
              border: 'none',
              cursor: 'pointer',
              fontSize: '14px'
            }}
          >
            Our Quality Standards
          </motion.button>
        </div>

      </div>
    </section>
  );
}
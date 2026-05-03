"use client";

import { content } from "@/data/content";
import { motion } from "framer-motion";

interface ServiceItem {
  icon: string;
  title: string;
  desc: string;
}

export default function Services() {
  const { services } = content;

  return (
    <section id="services" className="services-section">
      <div className="services-header">
        <motion.span 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          style={{ color: '#0ea5e9', fontWeight: 800, letterSpacing: '3px', fontSize: '12px', textTransform: 'uppercase' }}
        >
          {services.badge}
        </motion.span>
        {/* Heading restricted to 2 lines max */}
        <h2 className="about-heading" style={{ fontSize: '2.8rem' }}>
            {services.heading}
        </h2>
      </div>

      <div className="services-grid">
        {services.items.map((service: ServiceItem, idx: number) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            viewport={{ once: true }}
            className="service-card"
            // Framer motion hover for scaling the whole card
            whileHover={{ y: -10 }}
          >
            <span className="service-number">0{idx + 1}</span>
            
            <div className="service-icon-box">
              {/* Animation trigger icon */}
              <motion.div
                whileHover={{ rotate: [0, -10, 10, 0] }}
                transition={{ repeat: Infinity, duration: 0.5 }}
              >
                <span style={{ fontSize: '32px' }}>{service.icon}</span>
              </motion.div>
            </div>

            <h3>{service.title}</h3>
            <p>{service.desc}</p>
            
            {/* Animated Bottom Line */}
            <motion.div 
              className="accent-line"
              initial={{ width: 0 }}
              whileHover={{ width: '100%' }}
              style={{
                height: '3px',
                background: '#0ea5e9',
                marginTop: '20px',
                borderRadius: '2px',
                transition: 'width 0.4s ease'
              }}
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
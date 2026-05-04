"use client";

import { motion } from "framer-motion";

// 1. Interface define ki taake build fail na ho
interface ServiceItem {
  icon: any; // React Icon component
  title: string;
  desc: string;
}

interface ServicesProps {
  data: {
    badge: string;
    heading: string;
    items: ServiceItem[];
  };
}

export default function Services({ data }: ServicesProps) {
  // Check taake agar data na mile toh page crash na ho
  if (!data) return null;

  return (
    <section id="services" className="services-section">
      <div className="services-header">
        <motion.span 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          style={{ 
            color: '#0ea5e9', 
            fontWeight: 800, 
            letterSpacing: '3px', 
            fontSize: '12px', 
            textTransform: 'uppercase',
            fontFamily: 'var(--font-heading)'
          }}
        >
          {data.badge}
        </motion.span>
        
        <h2 className="about-heading" style={{ fontSize: '2.8rem', fontFamily: 'var(--font-heading)' }}>
            {data.heading}
        </h2>
      </div>

      <div className="services-grid">
        {data.items.map((service, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            viewport={{ once: true }}
            className="service-card"
            whileHover={{ y: -10 }}
          >
            <span className="service-number">0{idx + 1}</span>
            
            <div className="service-icon-box">
              <motion.div
                whileHover={{ rotate: [0, -10, 10, 0] }}
                transition={{ repeat: Infinity, duration: 0.5 }}
                style={{ fontSize: '32px', color: '#0ea5e9' }}
              >
                {/* React Icon render ho raha hai */}
                {service.icon}
              </motion.div>
            </div>

            <h3 style={{ fontFamily: 'var(--font-heading)' }}>{service.title}</h3>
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
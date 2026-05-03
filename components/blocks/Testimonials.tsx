"use client";

import { motion } from "framer-motion";

const reviews = [
  { name: "Zubair Ahmed", role: "Project Director", text: "Vantage's commitment to safety and deadlines is exemplary. Precision at its best.", img: "/images/const-3.webp" },
  { name: "Kamran Khan", role: "Real Estate Mogul", text: "The structural integrity they bring to the table is rare. Truly professional team.", img: "/images/complt-2.webp" },
  { name: "M. Siddiqui", role: "Commercial Client", text: "Value engineering at its best. Optimized our costs by 15% without quality loss.", img: "/images/complt-3.webp" },
  { name: "Arshad Malik", role: "Site Engineer", text: "Their handling of complex industrial blueprints is outstanding. Zero rework needed.", img: "/images/complt-4.webp" },
  { name: "Fatima Noor", role: "Interior Lead", text: "They bridge the gap between design and durability perfectly. Best in the market.", img: "/images/complt-5.webp" }
];

export default function Testimonials() {
  // Infinite loop ke liye array ko double kar rahe hain
  const duplicatedReviews = [...reviews, ...reviews];

  return (
    <section className="testimonials-wrapper">
      {/* Header Section */}
      <div style={{ textAlign: 'center', marginBottom: '50px', padding: '0 20px' }}>
         <motion.span 
           initial={{ opacity: 0 }}
           whileInView={{ opacity: 1 }}
           style={{ color: '#0ea5e9', fontWeight: 900, fontSize: '11px', letterSpacing: '5px', textTransform: 'uppercase' }}
         >
           Global Trust
         </motion.span>
         <h2 style={{ 
           fontSize: 'clamp(2.5rem, 5vw, 3.5rem)', 
           fontWeight: 900, 
           color: '#0f172a', 
           marginTop: '15px',
           lineHeight: 1.1 
         }}>
           Voice of Our Clients
         </h2>
      </div>

      {/* Sliding Marquee */}
      <div className="relative flex overflow-hidden">
        <motion.div
          className="marquee-container"
          animate={{
            x: ["0%", "-50%"],
          }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 35, // Smooth slow speed
              ease: "linear",
            },
          }}
          // Mobile par touch ya hover par animation slow ho jayegi taake banda parh sake
          whileHover={{ transition: { duration: 80, ease: "linear" } }}
          whileTap={{ transition: { duration: 80, ease: "linear" } }}
        >
          {duplicatedReviews.map((item, i) => (
            <div key={i} className="testimonial-card-premium">
              <div className="client-header">
                <img src={item.img} alt={item.name} className="client-img-circle" />
                <div className="client-meta-data">
                  <h5>{item.name}</h5>
                  <p>{item.role}</p>
                </div>
              </div>
              <p className="testimonial-quote">"{item.text}"</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
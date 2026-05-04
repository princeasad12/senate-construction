"use client";

import { motion } from "framer-motion";

// Interface define ki taake TypeScript error na de
interface TestimonialProps {
  data: {
    name: string;
    role: string;
    text: string;
    img: string;
  }[];
}

export default function Testimonials({ data }: TestimonialProps) {
  // Agar data na mile toh empty array use karein
  const reviewsList = data || [];
  
  // Infinite loop ke liye array ko double kar rahe hain
  const duplicatedReviews = [...reviewsList, ...reviewsList];

  // Agar list khali hai toh section render hi na ho
  if (reviewsList.length === 0) return null;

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
           lineHeight: 1.1,
           fontFamily: 'var(--font-heading)' // Humara custom font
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
              duration: 35,
              ease: "linear",
            },
          }}
          whileHover={{ transition: { duration: 80, ease: "linear" } }}
          whileTap={{ transition: { duration: 80, ease: "linear" } }}
          style={{ display: 'flex', whiteSpace: 'nowrap' }}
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
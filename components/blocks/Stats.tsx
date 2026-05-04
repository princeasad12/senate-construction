"use client";
import React, { useEffect, useRef } from "react";
import { motion, useInView, useSpring, useTransform } from "framer-motion";

// 1. Interface define ki
interface StatsProps {
  data: {
    value: number;
    suffix: string;
    label: string;
  }[];
}

function Counter({ value }: { value: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const spring = useSpring(0, { stiffness: 35, damping: 20 });
  const display = useTransform(spring, (current) => Math.floor(current));

  useEffect(() => {
    if (inView) spring.set(value);
  }, [inView, value, spring]);

  return <motion.span ref={ref}>{display}</motion.span>;
}

// 2. data ko as a prop receive kiya (Page.tsx se aane wala data)
export default function StatsBar({ data }: StatsProps) {
  // Agar prop khali ho toh crash na kare
  if (!data) return null;

  return (
    <section className="stats-container">
      <div className="stats-grid">
        {data.map((stat, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="stat-item"
          >
            {/* Watermark */}
            <div className="stat-watermark">0{index + 1}</div>

            <div style={{ display: 'flex', alignItems: 'baseline' }}>
              <h2 className="stat-value">
                <Counter value={stat.value} />
              </h2>
              <span className="stat-suffix">{stat.suffix}</span>
            </div>

            <p className="stat-label">{stat.label}</p>

            {/* Sky Blue Accent Line */}
            <motion.div 
              initial={{ width: 0 }}
              whileInView={{ width: '30px' }}
              transition={{ delay: 0.6, duration: 0.8 }}
              style={{
                height: '3px',
                background: '#0ea5e9',
                marginTop: '15px',
                borderRadius: '2px'
              }}
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
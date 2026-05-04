"use client";

import { motion, easeOut } from "framer-motion";

interface HeroProps {
  data: {
    badge: string;
    heading: string;
    headingAccent: string;
    subheading: string;
    cta1: { label: string; href: string };
    cta2: { label: string; href: string };
  };
}

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.8, ease: easeOut, delay },
});

export default function Hero({ data }: HeroProps) {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  if (!data) return null;

  return (
    <section style={{ position: "relative", width: "100%", height: "100vh", minHeight: "680px", overflow: "hidden" }}>
      <div className="hero__bg" />
      <div className="hero__overlay" />
      <div className="hero__tint" />

      <div className="hero__content container">
        <motion.div {...fadeUp(0.1)}>
          <span className="hero__badge" style={{ fontFamily: 'var(--font-heading)' }}>
            <span className="hero__badge-dot" />
            {data.badge}
          </span>
        </motion.div>

        <motion.h1 className="hero__heading" {...fadeUp(0.25)} style={{ fontFamily: 'var(--font-heading)' }}>
          {data.heading}
          <br />
          <span className="hero__heading-accent">{data.headingAccent}</span>
        </motion.h1>

        <motion.p className="hero__sub" {...fadeUp(0.4)}>
          {data.subheading}
        </motion.p>

        <motion.div className="hero__ctas" {...fadeUp(0.55)}>
          <button 
            className="hero__cta-primary" 
            onClick={() => scrollTo(data.cta1.href)}
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            {data.cta1.label}
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </button>
          <button 
            className="hero__cta-outline" 
            onClick={() => scrollTo(data.cta2.href)}
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            {data.cta2.label}
          </button>
        </motion.div>

        <motion.div className="hero__stats" {...fadeUp(0.7)}>
          {[
            { value: "320+", label: "Projects" },
            { value: "18yrs", label: "Experience" },
            { value: "98%", label: "Satisfaction" },
          ].map((s, i) => (
            <div key={i} className="hero__stat">
              <span className="hero__stat-value" style={{ fontFamily: 'var(--font-heading)' }}>{s.value}</span>
              <span className="hero__stat-label">{s.label}</span>
            </div>
          ))}
        </motion.div>
      </div>

      <motion.div className="hero__scroll" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}>
        <div className="hero__scroll-line" />
        <span className="hero__scroll-text">Scroll</span>
      </motion.div>
    </section>
  );
}
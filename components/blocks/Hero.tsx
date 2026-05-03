"use client";
// ============================================
// Hero Section — Vantage Construction
// Author: Asad Khan | Date: May 3, 2026
// Cinematic fullscreen — Pure CSS, no Tailwind
// ============================================

import { useEffect, useRef, useState } from "react";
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
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: easeOut, delay },
});

export default function Hero({ data }: HeroProps) {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section style={{ position: "relative", width: "100%", height: "100vh", minHeight: "680px", overflow: "hidden" }}>

      {/* ── Background Image ── */}
      <div className="hero__bg" />

      {/* ── Dark Gradient Overlay ── */}
      <div className="hero__overlay" />

      {/* ── Blue Accent Overlay ── */}
      <div className="hero__tint" />

      {/* ── Content ── */}
      <div className="hero__content container">

        {/* Badge */}
        <motion.div {...fadeUp(0.1)}>
          <span className="hero__badge">
            <span className="hero__badge-dot" />
            {data.badge}
          </span>
        </motion.div>

        {/* Heading */}
        <motion.h1 className="hero__heading" {...fadeUp(0.25)}>
          {data.heading}
          <br />
          <span className="hero__heading-accent">{data.headingAccent}</span>
        </motion.h1>

        {/* Subheading */}
        <motion.p className="hero__sub" {...fadeUp(0.4)}>
          {data.subheading}
        </motion.p>

        {/* CTAs */}
        <motion.div className="hero__ctas" {...fadeUp(0.55)}>
          <a
            href={data.cta1.href}
            className="hero__cta-primary"
            onClick={(e) => { e.preventDefault(); scrollTo(data.cta1.href); }}
          >
            {data.cta1.label}
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
          <a
            href={data.cta2.href}
            className="hero__cta-outline"
            onClick={(e) => { e.preventDefault(); scrollTo(data.cta2.href); }}
          >
            {data.cta2.label}
          </a>
        </motion.div>

        {/* Stats row */}
        <motion.div className="hero__stats" {...fadeUp(0.7)}>
          {[
            { value: "320+", label: "Projects" },
            { value: "18yrs", label: "Experience" },
            { value: "98%", label: "Satisfaction" },
          ].map((s, i) => (
            <div key={i} className="hero__stat">
              <span className="hero__stat-value">{s.value}</span>
              <span className="hero__stat-label">{s.label}</span>
            </div>
          ))}
        </motion.div>

      </div>

      {/* ── Scroll Indicator ── */}
      <motion.div
        className="hero__scroll"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
      >
        <div className="hero__scroll-line" />
        <span className="hero__scroll-text">Scroll</span>
      </motion.div>

      {/* ── Bottom accent bar ── */}
      <div className="hero__bottom-bar">
        <div className="hero__bottom-bar-fill" />
      </div>

    </section>
  );
}
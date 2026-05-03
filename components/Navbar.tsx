"use client";
// ============================================
// Navbar Component — Vantage Construction
// Author: Asad Khan | Date: May 3, 2026
// Pure CSS classes — no Tailwind
// ============================================

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

interface NavLink { label: string; href: string; }

interface NavbarProps {
  brand: { name: string; tagline: string };
  data: {
    links: NavLink[];
    cta: { label: string; href: string };
  };
}

export default function Navbar({ brand, data }: NavbarProps) {
  const [scrolled, setScrolled]    = useState(false);
  const [menuOpen, setMenuOpen]    = useState(false);
  const [activeSection, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); }),
      { threshold: 0.4 }
    );
    document.querySelectorAll("section[id]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollTo = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <motion.header
        className={`navbar ${scrolled ? "navbar--scrolled" : "navbar--transparent"}`}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="container">
          <div className="navbar__inner">

            {/* Logo */}
            <a className="navbar__logo" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
              <div className="navbar__logo-mark">
                <div className="navbar__logo-mark-bg" />
                <span className="navbar__logo-mark-letter">V</span>
              </div>
              <span className="navbar__logo-name">{brand.name}</span>
            </a>

            {/* Desktop Links */}
            <nav>
              <ul className="navbar__links">
                {data.links.map((link) => {
                  const id = link.href.replace("#", "");
                  return (
                    <li key={link.label}>
                      <button
                        onClick={() => scrollTo(link.href)}
                        className={`navbar__link ${activeSection === id ? "navbar__link--active" : ""}`}
                      >
                        {link.label}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* Actions */}
            <div className="navbar__actions">
              <a
                href={data.cta.href}
                onClick={(e) => { e.preventDefault(); scrollTo(data.cta.href); }}
                className="btn-primary"
              >
                {data.cta.label} <span>→</span>
              </a>
              <button
                className={`hamburger ${menuOpen ? "hamburger--open" : ""}`}
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Toggle menu"
              >
                <span className="hamburger__bar" />
                <span className="hamburger__bar" />
                <span className="hamburger__bar" />
              </button>
            </div>

          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${menuOpen ? "mobile-menu--open" : ""}`}>
        {data.links.map((link) => (
          <button
            key={link.label}
            onClick={() => scrollTo(link.href)}
            className="mobile-menu__link"
          >
            {link.label}
          </button>
        ))}
        <div className="mobile-menu__cta">
          <a
            href={data.cta.href}
            onClick={(e) => { e.preventDefault(); scrollTo(data.cta.href); }}
            className="btn-primary"
          >
            {data.cta.label} →
          </a>
        </div>
      </div>
    </>
  );
}
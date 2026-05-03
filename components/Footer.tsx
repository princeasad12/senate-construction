"use client";
// ============================================
// Footer Component — Vantage Construction
// Author: Asad Khan | Date: May 3, 2026
// Pure CSS classes — no Tailwind
// ============================================

import { motion } from "framer-motion";

interface FooterLink { label: string; href: string; }

interface FooterProps {
  brand: { name: string; tagline: string };
  data: {
    tagline: string;
    links: Record<string, FooterLink[]>;
    socials: FooterLink[];
    copyright: string;
    credit: string;
  };
}

export default function Footer({ brand, data }: FooterProps) {
  return (
    <footer className="footer">

      {/* Main Grid */}
      <div className="footer__main">
        <div className="container">
          <div className="footer__grid">

            {/* Brand Column */}
            <div>
              <div className="footer__brand-logo">
                <div className="navbar__logo-mark">
                  <div className="navbar__logo-mark-bg" />
                  <span className="navbar__logo-mark-letter">V</span>
                </div>
                <span className="footer__brand-name">{brand.name}</span>
              </div>
              <p className="footer__tagline">{data.tagline}</p>
              <div className="footer__socials">
                {data.socials.map((s) => (
                  <motion.a
                    key={s.label}
                    href={s.href}
                    className="footer__social"
                    whileHover={{ y: -3 }}
                    aria-label={s.label}
                  >
                    {s.label.slice(0, 2).toUpperCase()}
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Link Columns */}
            {Object.entries(data.links).map(([heading, links]) => (
              <div key={heading}>
                <h4 className="footer__col-heading">{heading}</h4>
                <ul className="footer__col-links">
                  {links.map((link) => (
                    <li key={link.label}>
                      <a href={link.href} className="footer__col-link">
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="footer__divider" />

      {/* Bottom Bar */}
      <div className="container">
        <div className="footer__bottom">
          <p className="footer__copyright">{data.copyright}</p>
          <p className="footer__credit">
            {data.credit.split("Zyvex Digital")[0]}
            <a href="https://zyvex.co" target="_blank" rel="noopener noreferrer">
              Zyvex Digital
            </a>
          </p>
        </div>
      </div>

    </footer>
  );
}
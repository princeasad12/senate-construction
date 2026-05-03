"use client";

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

// --- Types ---
interface Project {
  id: number;
  title: string;
  category: string;
  year: string;
  location: string;
  size: string;
  img: string; 
  tags: string[];
}

const projectData: Project[] = [
  { id: 1, title: "The Sky Atrium", category: "Commercial", year: "2026", location: "Dubai", size: "span-7", img: "/images/const-5.webp", tags: ["Steel Structure", "Eco-Glass"] },
  { id: 2, title: "Vantage Villas", category: "Residential", year: "2026", location: "Karachi", size: "span-5", img: "/images/const-4.webp", tags: ["Modern", "Luxury"] },
  { id: 3, title: "Industrial Hub", category: "Industrial", year: "2025", location: "Lahore", size: "span-5", img: "/images/complt-3.webp", tags: ["Logistics", "Solar Power"] },
  { id: 4, title: "Grand Plaza", category: "Commercial", year: "2025", location: "Islamabad", size: "span-7", img: "/images/complt-4.webp", tags: ["Retail", "Concrete"] },
  { id: 5, title: "Zenith Heights", category: "Urban", year: "2026", location: "London", size: "span-4", img: "/images/complt-5.webp", tags: ["Residential", "Tallest"] },
  { id: 6, title: "Tech Park 1.0", category: "Commercial", year: "2024", location: "California", size: "span-8", img: "/images/complt-6.webp", tags: ["Smart Building", "Aluminum"] }
];

const categories = ["All", "Commercial", "Residential", "Industrial", "Urban"];

export default function Projects() {
  const [filter, setFilter] = useState("All");

  const filteredProjects = useMemo(() => {
    return filter === "All" ? projectData : projectData.filter((p) => p.category === filter);
  }, [filter]);

  return (
    <section id="projects" className="projects-section">
      <div className="projects-container">
        
        {/* Header Block */}
        <div className="projects-top-bar">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="section-subtitle-v2">Engineering Excellence</span>
            <h2 className="project-main-heading">
              Our Global <br /> 
              <span className="heading-outline">Footprint.</span>
            </h2>
          </motion.div>

          {/* Filter UI */}
          <div className="project-filters-v2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`filter-btn-v2 ${filter === cat ? "active" : ""}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <motion.div layout className="projects-masonry">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5 }}
                className={`project-card-v3 ${project.size}`}
              >
                <Image 
                  src={project.img} 
                  alt={project.title} 
                  fill
                  className="project-img-v3"
                  priority={index < 2}
                />

                <div className="project-content-v3">
                  <div className="project-header-meta">
                    <span className="p-category">{project.category}</span>
                    <span className="p-year">{project.year}</span>
                  </div>
                  
                  <h3 className="p-title">{project.title}</h3>
                  
                  <div className="p-tags-container">
                    {project.tags.map(tag => (
                      <span key={tag} className="p-tag-item">#{tag}</span>
                    ))}
                  </div>
                </div>

                {/* Arrow Icon */}
                <div className="p-arrow-icon">
                   <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Footer */}
        <div className="projects-footer-v2">
            <div className="stats-group">
                <div className="stat-item">
                    <h4 className="stat-number">$2.4B+</h4>
                    <p className="stat-label">Portfolio Value</p>
                </div>
                <div className="stat-item">
                    <h4 className="stat-number">12</h4>
                    <p className="stat-label">Global Offices</p>
                </div>
            </div>
            
            <Link href="/projects" className="view-more-btn">
                View All Projects
                <span className="arrow-right">→</span>
            </Link>
        </div>
      </div>
    </section>
  );
}
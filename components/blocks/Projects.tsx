"use client";

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

// 1. Interface for Props (Build safe)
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

interface ProjectsProps {
  data: Project[];
}

const categories = ["All", "Commercial", "Residential", "Industrial", "Urban"];

export default function Projects({ data }: ProjectsProps) {
  const [filter, setFilter] = useState("All");

  // Agar data prop na mile toh empty array use karein
  const projectsList = data || [];

  const filteredProjects = useMemo(() => {
    return filter === "All" ? projectsList : projectsList.filter((p) => p.category === filter);
  }, [filter, projectsList]);

  if (projectsList.length === 0) return null;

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
            <h2 className="project-main-heading" style={{ fontFamily: 'var(--font-heading)' }}>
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
                style={{ fontFamily: 'var(--font-heading)' }}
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
                  sizes="(max-width: 768px) 100vw, 50vw"
                />

                <div className="project-content-v3">
                  <div className="project-header-meta">
                    <span className="p-category">{project.category}</span>
                    <span className="p-year">{project.year}</span>
                  </div>
                  
                  <h3 className="p-title" style={{ fontFamily: 'var(--font-heading)' }}>{project.title}</h3>
                  
                  <div className="p-tags-container">
                    {project.tags.map(tag => (
                      <span key={tag} className="p-tag-item">#{tag}</span>
                    ))}
                  </div>
                </div>

                <div className="p-arrow-icon">
                   <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Footer Stats Block */}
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
            
            <Link href="/projects" className="view-more-btn" style={{ fontFamily: 'var(--font-heading)' }}>
                View All Projects
                <span className="arrow-right">→</span>
            </Link>
        </div>
      </div>
    </section>
  );
}
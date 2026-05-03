"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const blogPosts = [
  {
    id: 1,
    date: "May 10, 2026",
    title: "How AI is Transforming Modern Engineering",
    excerpt: "Exploring the intersection of artificial intelligence and structural design in 2026.",
    img: "/images/const-4.webp",
    category: "Technology"
  },
  {
    id: 2,
    date: "May 05, 2026",
    title: "Sustainable Materials for Urban Architecture",
    excerpt: "A deep dive into eco-friendly glass and steel structures for the next decade.",
    img: "/images/const-2.webp",
    category: "Sustainability"
  },
  {
    id: 3,
    date: "April 28, 2026",
    title: "Scaling Digital Agencies in Emerging Markets",
    excerpt: "Insights from running a global agency across international borders.",
    img: "/images/const-8.webp",
    category: "Business"
  }
];

export default function BlogSection() {
  return (
    <section className="blog-section">
      <div className="blog-container">
        
        {/* Header */}
        <div className="blog-header">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="blog-subtitle">Industry Insights</span>
            <h2 className="blog-main-title">Latest <span className="text-blue">Articles.</span></h2>
          </motion.div>
          
          <Link href="/blog" className="view-all-link">
            See All Stories <span>→</span>
          </Link>
        </div>

        {/* Blog Grid */}
        <div className="blog-grid">
          {blogPosts.map((post, index) => (
            <motion.div 
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="blog-card"
            >
              <div className="blog-img-wrapper">
                <Image src={post.img} alt={post.title} fill className="blog-img" />
                <span className="blog-cat-badge">{post.category}</span>
              </div>
              
              <div className="blog-info">
                <span className="blog-date">{post.date}</span>
                <h3 className="blog-title-card">{post.title}</h3>
                <p className="blog-excerpt">{post.excerpt}</p>
                <Link href={`/blog/${post.id}`} className="read-more">
                  Read Article <span>+</span>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
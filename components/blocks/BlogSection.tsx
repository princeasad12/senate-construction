"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

interface BlogPost {
  id: number;
  date: string;
  title: string;
  excerpt: string;
  img: string;
  category: string;
}

interface BlogSectionProps {
  posts: BlogPost[];
}

export default function BlogSection({ posts }: BlogSectionProps) {
  const displayPosts = posts || [];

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
            <span className="blog-subtitle" style={{ fontFamily: 'var(--font-heading)' }}>Industry Insights</span>
            <h2 className="blog-main-title" style={{ fontFamily: 'var(--font-heading)' }}>
              Latest <span className="text-blue">Articles.</span>
            </h2>
          </motion.div>
          
          <Link href="/blog" className="view-all-link" style={{ fontFamily: 'var(--font-heading)' }}>
            See All Stories <span>→</span>
          </Link>
        </div>

        {/* Blog Grid */}
        <div className="blog-grid">
          {displayPosts.map((post, index) => (
            <motion.div 
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="blog-card"
            >
              <div className="blog-img-wrapper">
                <Image 
                  src={post.img} 
                  alt={post.title} 
                  fill 
                  className="blog-img" 
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <span className="blog-cat-badge">{post.category}</span>
              </div>
              
              <div className="blog-info">
                <span className="blog-date">{post.date}</span>
                <h3 className="blog-title-card" style={{ fontFamily: 'var(--font-heading)' }}>{post.title}</h3>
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
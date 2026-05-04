// ============================================
// AGOC ARCHITECTURE — PAGE ASSEMBLER
// Author: Asad Khan | Date: May 3, 2026
// ============================================

import { content } from "@/data/content";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Hero from "@/components/blocks/Hero";
import Stats from "@/components/blocks/Stats";
import About from "@/components/blocks/About";
import Services from "@/components/blocks/Services";
import Projects from "@/components/blocks/Projects";
import Trust from "@/components/blocks/Trust";
import Testimonials from "@/components/blocks/Testimonials";
import CTA from "@/components/blocks/CTA";
import Contact from "@/components/blocks/Contact";
import BlogSection from "@/components/blocks/BlogSection";

export default function Home() {
  return (
    <>
      <Navbar data={content.nav} brand={content.brand} />

      <main>
        {/* Hero — props: data={hero object} */}
        <Hero data={content.hero} />

        {/* Stats — props: data={stats array} */}
        <section id="stats">
          <Stats data={content.stats} />
        </section>

        {/* About — props: data={about object} */}
        <section id="about">
          <About data={content.about} />
        </section>

        {/* Services — props: data={services object} */}
        <section id="services">
          <Services data={content.services} />
        </section>

        {/* Projects — props: data={Project[]} direct array */}
        <section id="projects">
          <Projects data={content.projects} />
        </section>

        {/* Trust — props: data={badge, heading, points[]} */}
        <section id="trust">
          <Trust data={content.whyus} />
        </section>

        {/* Testimonials — props: data={name,role,text,img}[] direct array */}
        <Testimonials data={content.testimonials} />

        

        {/* Contact — no props needed, hardcoded */}
        <section id="contact">
          <Contact />
        </section>

        {/* BlogSection — props: posts={BlogPost[]} */}
        <section id="blog">
          <BlogSection posts={content.blogPosts} />
        </section>

        {/* CTA — no props needed, hardcoded */}
        <CTA />
      </main>

      <Footer data={content.footer} brand={content.brand} />
    </>
  );
}
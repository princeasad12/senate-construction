// ============================================
// AGOC ARCHITECTURE — PAGE ASSEMBLER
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
import Contact from "@/components/blocks/Contact"; 
import CTA from "@/components/blocks/CTA";
import BlogSection from "@/components/blocks/BlogSection";

export default function Home() {
  return (
    <>
      <Navbar data={content.nav} brand={content.brand} />

      <main>
        <Hero data={content.hero} />
        
        {/* Simple use without complex casting */}
        <Stats data={content.stats} />
        <About data={content.about} />
        <Services data={content.services} />
        <Projects data={content.projects} />
        <Trust data={content.trust} />
        <Testimonials />
                <BlogSection />

        <Contact />
        <CTA />
        {/* Future sections yahan add honge */}
      </main>

      <Footer data={content.footer} brand={content.brand} />
    </>
  );
}
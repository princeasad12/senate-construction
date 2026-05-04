// ============================================
// AGOC ARCHITECTURE — DATA LAYER
// Author: Asad Khan | Date: May 3, 2026
// WordPress pe switch = sirf fetch line badlo
// Interfaces matched to actual components
// ============================================

// ── Brand & Nav ──────────────────────────────
export const brand = {
  name: "VANTAGE",
  tagline: "Building Tomorrow, Today.",
};

export const nav = {
  links: [
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Projects", href: "#projects" },
    { label: "Why Us", href: "#trust" },
    { label: "Contact", href: "#contact" },
  ],
  cta: { label: "Get a Quote", href: "#contact" },
};

// ── Hero ─────────────────────────────────────
export const hero = {
  badge: "Premium Construction",
  heading: "We Build What",
  headingAccent: "Others Can't.",
  subheading:
    "From ground-breaking to ribbon-cutting — Vantage delivers commercial and residential construction with unmatched precision, speed, and quality.",
  cta1: { label: "Start Your Project", href: "#contact" },
  cta2: { label: "View Our Work", href: "#projects" },
};

// ── Stats ────────────────────────────────────
export const stats = [
  { value: 320, suffix: "+", label: "Projects Completed" },
  { value: 18, suffix: "yrs", label: "Years Experience" },
  { value: 98, suffix: "%", label: "Client Satisfaction" },
  { value: 45, suffix: "M+", label: "Sq Ft Built" },
];

// ── About ────────────────────────────────────
export const about = {
  badge: "Who We Are",
  heading: "Built on Trust,\nDelivered with Precision",
  body: "Vantage Construction has been transforming skylines and communities since 2006. We combine old-school craftsmanship with modern engineering to deliver projects that stand the test of time — on budget, on schedule, every time.",
  points: [
    "Licensed & Fully Insured",
    "ISO 9001 Certified Quality",
    "In-house Design Team",
    "24/7 Project Tracking",
  ],
  cta: { label: "Our Story", href: "#about" },
  floatingCard: { value: "18+", label: "Years of Excellence" },
  image: "/images/complt-3.webp",
};

// ── Services ─────────────────────────────────
// NOTE: Services component expects icon as React element
// We pass string emoji — Services.tsx renders it directly
export const services = {
  badge: "What We Do",
  heading: "End-to-End\nConstruction Services",
  items: [
    {
      icon: "🏗️",
      title: "General Contracting",
      desc: "Full-scale project management from foundation to finish, delivering on time and on budget.",
    },
    {
      icon: "🏢",
      title: "Commercial Construction",
      desc: "Office buildings, retail spaces, and industrial facilities built to the highest standards.",
    },
    {
      icon: "🏠",
      title: "Residential Projects",
      desc: "Custom homes and residential complexes crafted with precision and care.",
    },
    {
      icon: "🧱",
      title: "Masonry & Stonework",
      desc: "Expert brick, block, and stone installation for lasting structural integrity.",
    },
    {
      icon: "🔧",
      title: "Renovation & Retrofit",
      desc: "Breathing new life into existing structures with modern upgrades.",
    },
    {
      icon: "📐",
      title: "Design & Build",
      desc: "Integrated design and construction services for a seamless project experience.",
    },
  ],
};

// ── Projects ─────────────────────────────────
// MUST match: { id, title, category, year, location, size, img, tags }[]
export const projects = [
  {
    id: 1,
    title: "Kensington Office Tower",
    category: "Commercial",
    year: "2023",
    location: "New York, USA",
    size: "span-7",
    img: "/images/complt-5.webp",
    tags: ["Office", "Steel", "LEED"],
  },
  {
    id: 2,
    title: "Riverside Residences",
    category: "Residential",
    year: "2023",
    location: "Chicago, USA",
    size: "span-5",
    img: "/images/complt-4.webp",
    tags: ["Luxury", "Concrete"],
  },
  {
    id: 3,
    title: "Northgate Warehouse",
    category: "Industrial",
    year: "2022",
    location: "Dallas, USA",
    size: "span-4",
    img: "/images/complt-4.webp",
    tags: ["Industrial", "Structural"],
  },
  {
    id: 4,
    title: "Elmwood Shopping Centre",
    category: "Commercial",
    year: "2022",
    location: "Los Angeles, USA",
    size: "span-8",
    img: "/images/complt-5.webp",
    tags: ["Retail", "Facade"],
  },
  {
    id: 5,
    title: "Maple Grove Villas",
    category: "Residential",
    year: "2021",
    location: "Miami, USA",
    size: "span-5",
    img: "/images/complt-4.webp",
    tags: ["Villas", "Masonry"],
  },
  {
    id: 6,
    title: "Apex Distribution Hub",
    category: "Industrial",
    year: "2021",
    location: "Houston, USA",
    size: "span-7",
    img: "/images/complt-6.webp",
    tags: ["Logistics", "Steel"],
  },
];

// ── Trust / Why Us ───────────────────────────
// MUST match: { badge?, heading?, points?: {title, desc}[] }
export const whyus = {
  badge: "CORE STRENGTHS",
  heading: "Building Beyond\nExpectations.",
  points: [
    {
      title: "Safety Intelligence",
      desc: "AI-driven safety monitoring on all construction sites, zero incidents policy.",
    },
    {
      title: "Zero Delay Policy",
      desc: "Precision scheduling that guarantees project completion on or before deadline.",
    },
    {
      title: "Value Engineering",
      desc: "Optimizing costs without compromising structural integrity or design quality.",
    },
    {
      title: "Transparent Pricing",
      desc: "No hidden costs. Detailed quotes and real-time budget tracking throughout.",
    },
  ],
};

// ── Testimonials ─────────────────────────────
// MUST match: { name, role, text, img }[]
export const testimonials = [
  {
    name: "James Harrington",
    role: "CEO, Harrington Developments",
    text: "Vantage delivered our 42,000 sq ft office complex two weeks ahead of schedule. The quality is outstanding — our tenants couldn't be happier.",
    img: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    name: "Sarah Mitchell",
    role: "Director, Mitchell Properties",
    text: "From design to handover, the team was professional, transparent, and genuinely invested in getting every detail right.",
    img: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    name: "Robert Chen",
    role: "Owner, Chen Industrial Group",
    text: "We've worked with Vantage on three warehouse projects now. Consistent quality, fair pricing, zero surprises.",
    img: "https://randomuser.me/api/portraits/men/65.jpg",
  },
  {
    name: "Amanda Torres",
    role: "VP Operations, Torres Group",
    text: "The project manager was on-site every day. Communication was flawless and the build quality exceeded our expectations.",
    img: "https://randomuser.me/api/portraits/women/28.jpg",
  },
];

// ── Blog Posts ───────────────────────────────
// MUST match: { id, date, title, excerpt, img, category }[]
export const blogPosts = [
  {
    id: 1,
    date: "April 20, 2026",
    title: "The Future of Sustainable Commercial Buildings",
    excerpt: "How green building standards are reshaping the construction industry in 2026 and beyond.",
    img: "/images/complt-5.webp",
    category: "Sustainability",
  },
  {
    id: 2,
    date: "March 15, 2026",
    title: "Why Prefabrication Is Changing Construction Timelines",
    excerpt: "Prefab construction cuts build time by up to 40% — here's how Vantage is leading the shift.",
    img: "/images/complt-3.webp",
    category: "Innovation",
  },
  {
    id: 3,
    date: "February 8, 2026",
    title: "Masonry in Modern Architecture: Old Craft, New Vision",
    excerpt: "Brick and stone are making a design comeback — and here's why architects love them again.",
    img: "/images/complt-4.webp",
    category: "Design",
  },
];

// ── Footer ───────────────────────────────────
export const footer = {
  tagline: "Building tomorrow's landmarks, today.",
  links: {
    Company: [
      { label: "About Us", href: "#about" },
      { label: "Our Team", href: "#" },
      { label: "Careers", href: "#" },
      { label: "News", href: "#" },
    ],
    Services: [
      { label: "General Contracting", href: "#services" },
      { label: "Commercial", href: "#services" },
      { label: "Residential", href: "#services" },
      { label: "Renovation", href: "#services" },
    ],
    Contact: [
      { label: "+1 (800) 826-8437", href: "tel:+18008268437" },
      { label: "hello@vantageconstruction.com", href: "mailto:hello@vantageconstruction.com" },
      { label: "New York, NY 10001", href: "#" },
    ],
  },
  socials: [
    { label: "LinkedIn", href: "#" },
    { label: "Instagram", href: "#" },
    { label: "Facebook", href: "#" },
  ],
  copyright: "© 2026 Vantage Construction. All rights reserved.",
  credit: "Designed & Developed by Zyvex Digital",
};

// ── Default export (backward compat) ─────────
export const content = {
  brand,
  nav,
  hero,
  stats,
  about,
  services,
  projects,
  whyus,
  testimonials,
  blogPosts,
  footer,
};
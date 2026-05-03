// ============================================
// AGOC ARCHITECTURE — DATA LAYER
// WordPress pe switch = sirf fetch line badlo
// Components untouched rehte hain
// ============================================

export const content = {
  brand: {
    name: "VANTAGE",
    tagline: "Building Tomorrow, Today.",
  },

  nav: {
    links: [
      { label: "About", href: "#about" },
      { label: "Services", href: "#services" },
      { label: "Projects", href: "#projects" },
      { label: "Why Us", href: "#whyus" },
      { label: "Contact", href: "#contact" },
    ],
    cta: { label: "Get a Quote", href: "#contact" },
  },

  hero: {
    badge: "Premium Construction",
    heading: "We Build What",
    headingAccent: "Others Can't.",
    subheading:
      "From ground-breaking to ribbon-cutting — Vantage delivers commercial and residential construction with unmatched precision, speed, and quality.",
    cta1: { label: "Start Your Project", href: "#contact" },
    cta2: { label: "View Our Work", href: "#projects" },
  },

  stats: [
    { value: 320, suffix: "+", label: "Projects Completed" },
    { value: 18, suffix: "yrs", label: "Years Experience" },
    { value: 98, suffix: "%", label: "Client Satisfaction" },
    { value: 45, suffix: "M+", label: "Sq Ft Built" },
  ],

  about: {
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
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80",
  },

  services: {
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
        desc: "Breathing new life into existing structures with modern upgrades and refurbishments.",
      },
      {
        icon: "📐",
        title: "Design & Build",
        desc: "Integrated design and construction services for a seamless project experience.",
      },
    ],
  },

  projects: {
    badge: "Our Work",
    heading: "Projects That\nSpeak for Themselves",
    filters: ["All", "Commercial", "Residential", "Industrial"],
    items: [
      {
        title: "Kensington Office Tower",
        category: "Commercial",
        area: "42,000 sq ft",
        year: "2023",
        image: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=600&q=80",
      },
      {
        title: "Riverside Residences",
        category: "Residential",
        area: "18,500 sq ft",
        year: "2023",
        image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=600&q=80",
      },
      {
        title: "Northgate Warehouse",
        category: "Industrial",
        area: "75,000 sq ft",
        year: "2022",
        image: "https://images.unsplash.com/photo-1565008447742-97f6f38c985c?w=600&q=80",
      },
      {
        title: "Elmwood Shopping Centre",
        category: "Commercial",
        area: "33,000 sq ft",
        year: "2022",
        image: "https://images.unsplash.com/photo-1555636222-cae831e670b3?w=600&q=80",
      },
      {
        title: "Maple Grove Villas",
        category: "Residential",
        area: "12,000 sq ft",
        year: "2021",
        image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600&q=80",
      },
      {
        title: "Apex Distribution Hub",
        category: "Industrial",
        area: "90,000 sq ft",
        year: "2021",
        image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=600&q=80",
      },
    ],
  },

  whyus: {
    badge: "Why Vantage",
    heading: "The Vantage\nDifference",
    points: [
      {
        icon: "🏆",
        title: "Award-Winning Quality",
        desc: "Recognized by industry bodies for construction excellence and safety standards.",
      },
      {
        icon: "⏱️",
        title: "On-Time Delivery",
        desc: "96% of our projects delivered on or before the agreed deadline.",
      },
      {
        icon: "💰",
        title: "Transparent Pricing",
        desc: "No hidden costs. Detailed quotes and real-time budget tracking throughout.",
      },
      {
        icon: "👷",
        title: "Expert Team",
        desc: "200+ skilled professionals — engineers, architects, and certified tradespeople.",
      },
      {
        icon: "🌱",
        title: "Sustainable Builds",
        desc: "Eco-conscious materials and methods for a greener future.",
      },
      {
        icon: "📞",
        title: "Dedicated Support",
        desc: "Your personal project manager available 24/7 from start to finish.",
      },
    ],
    image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800&q=80",
  },

  testimonials: {
    badge: "Client Stories",
    heading: "What Our Clients\nSay About Us",
    items: [
      {
        name: "James Harrington",
        role: "CEO, Harrington Developments",
        quote:
          "Vantage delivered our 42,000 sq ft office complex two weeks ahead of schedule. The quality is outstanding — our tenants couldn't be happier.",
        rating: 5,
      },
      {
        name: "Sarah Mitchell",
        role: "Director, Mitchell Properties",
        quote:
          "From design to handover, the team was professional, transparent, and genuinely invested in getting every detail right.",
        rating: 5,
      },
      {
        name: "Robert Chen",
        role: "Owner, Chen Industrial Group",
        quote:
          "We've worked with Vantage on three warehouse projects now. Consistent quality, fair pricing, zero surprises.",
        rating: 5,
      },
    ],
  },

  cta: {
    heading: "Ready to Break Ground?",
    subheading: "Tell us about your project and we'll get back within 24 hours.",
    cta: { label: "Start Your Project", href: "#contact" },
  },

  contact: {
    badge: "Get In Touch",
    heading: "Let's Build\nSomething Great",
    subheading: "Fill out the form and our team will reach out within one business day.",
    phone: "+1 (800) 826-8437",
    email: "hello@vantageconstruction.com",
    address: "1200 Builder's Way, Suite 400, New York, NY 10001",
    form: {
      name: "Full Name",
      email: "Email Address",
      phone: "Phone Number",
      message: "Tell us about your project",
      submit: "Send Message",
    },
  },

  footer: {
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
    copyright: "© 2025 Vantage Construction. All rights reserved.",
    credit: "Designed & Developed by Zyvex Digital",
  },
};
import type { ResumeData } from "@/types";

export const resumeData: ResumeData = {
  contact: {
    name: "Mohammed Azzab",
    location: "Cairo, Egypt",
    email: "mouu7amed@gmail.com",
    phone: "(+20) 102 848 3696",
    linkedin: "linkedin.com/in/moe-hassanein",
    github: "github.com/mouu7amed",
  },

  summary:
    "Senior Software Engineer with 4+ years designing and shipping production systems across AI, SaaS, and B2B. Expertise in React, Next.js, TypeScript, and Node.js across the full stack, from database schema and API design to accessible, high-performance frontends. Consistent record of owning projects end-to-end, making sound architectural decisions, and collaborating across product, design, and engineering to deliver results.",

  skills: [
    {
      category: "Languages",
      items: ["TypeScript", "JavaScript", "Python", "Java", "C++"],
    },
    {
      category: "Frontend",
      items: [
        "React.js",
        "Next.js",
        "TailwindCSS",
        "Radix UI",
        "Material UI",
        "HTML5",
        "CSS3",
      ],
    },
    {
      category: "Backend",
      items: [
        "Node.js",
        "Express.js",
        "GraphQL",
        "Hasura",
        "RESTful APIs",
        "WebSockets",
      ],
    },
    {
      category: "Databases",
      items: ["PostgreSQL", "MySQL", "MongoDB", "Firebase / Firestore"],
    },
    {
      category: "Infrastructure",
      items: ["Git", "Docker", "Vercel", "Heroku", "CI/CD"],
    },
    {
      category: "Performance",
      items: [
        "Core Web Vitals (LCP, TTFB, CLS)",
        "Lighthouse",
        "Jest",
        "Integration Testing",
      ],
    },
    {
      category: "Integrations",
      items: [
        "OpenAI API",
        "VAPI (Voice AI)",
        "Airtable",
        "Lark",
        "Meta Pixel",
        "Reddit Pixel",
        "Hasura Cloud",
      ],
    },
  ],

  experience: [
    {
      title: "Senior Software Engineer",
      company: "Hivemind AI",
      location: "Remote",
      period: "Mar 2025 - Present",
      highlights: [
        "Architected the platform end-to-end — voice interview automation, candidate pipeline management, and skills-based assessments — working cross-functionally with product and design to ship a system serving multiple enterprise clients.",
        "Designed a multi-tenant backend (Node.js, Express, GraphQL, PostgreSQL) with real-time Hasura subscriptions and per-account access control, supporting isolated enterprise data across concurrent client workloads.",
        "Integrated OpenAI and VAPI to automate live voice interviews with real-time audio streaming, transcription, and structured scoring, eliminating a fully manual review process for hiring teams.",
        "Migrated high-traffic pages to Next.js server components and streaming, reducing TTFB by over 40% on the platform's busiest routes.",
        "Developed a shared component library (Next.js, TypeScript, TailwindCSS, Radix UI) used as the single design system across all product features, cutting new UI build time by over 50%.",
      ],
    },
    {
      title: "Software Engineer",
      company: "RocketDevs",
      location: "Remote",
      period: "Jun 2023 - Feb 2025",
      highlights: [
        "Embedded across 4+ product teams, building and maintaining Next.js / TypeScript applications in live production environments, while mentoring junior engineers and driving adoption of consistent code review standards.",
        "Reduced API response times by up to 60% by profiling slow GraphQL queries and Hasura subscriptions and resolving them through batching, response caching, and selective field projection.",
        "Engineered a B2B lead attribution system connecting Meta Pixel and Reddit Pixel to a custom analytics dashboard, giving marketing teams accurate full-funnel visibility across all paid channels.",
        "Standardized testing and CI/CD practices across all teams, reducing production regressions by an estimated 30% and shortening release cycles.",
      ],
    },
    {
      title: "Frontend Engineer",
      company: "Bit68",
      location: "Cairo, Egypt",
      period: "May 2023 - Feb 2024",
      highlights: [
        "Delivered 5+ production Next.js applications across e-commerce, SaaS, and marketing verticals, all scoped, estimated, and shipped on time with no major rework after client handoff.",
        "Introduced a shared React component library with TailwindCSS adopted across 5+ client projects, reducing per-project UI setup time by 40% and enforcing consistent design standards team-wide.",
      ],
    },
    {
      title: "Frontend Developer",
      company: "Creatorfy",
      location: "Remote",
      period: "Oct 2022 - Mar 2024",
      highlights: [
        "Shipped React.js / Next.js interfaces across 3+ core product flows connected to REST APIs, supporting thousands of concurrent user sessions with consistent cross-browser and cross-device behavior.",
        "Resolved all critical frontend bugs before launch across multiple device types and browsers, enabling a clean first week after release with zero blocking issues reported.",
      ],
    },
  ],

  education: {
    degree: "B.Sc. Computer Science",
    institution: "Menofia University, Egypt",
    period: "2016 - 2020",
  },

  certifications: [
    {
      name: "React Development Cross-Skilling Nanodegree",
      issuer: "Udacity",
      date: "Jun 2022",
    },
    {
      name: "Web Development Challenger Track",
      issuer: "Udacity / Egypt FWD Initiative",
      date: "Mar 2022",
    },
    {
      name: "The Complete React Developer Course",
      issuer: "Udemy",
      date: "Jan 2022",
    },
    {
      name: "Build Responsive Real-World Websites with HTML & CSS",
      issuer: "Udemy",
      date: "Apr 2022",
    },
    {
      name: "The Modern JavaScript Bootcamp",
      issuer: "Udemy",
      date: "Oct 2021",
    },
  ],

  languages: [
    { name: "Arabic", proficiency: "Native" },
    { name: "English", proficiency: "Full Professional Proficiency" },
    { name: "French", proficiency: "Elementary" },
    { name: "Spanish", proficiency: "Elementary" },
  ],
};

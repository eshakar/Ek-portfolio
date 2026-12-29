import {
  Code2,
  Server,
  LayoutPanelLeft,
  Database,
  ClipboardCheck,
  Wrench,
  Cloud,
  Radio,
  CreditCard,
  Brain,
  type LucideIcon,
} from "lucide-react";

export const contact = {
  name: "Esha Kar",
  role: "Senior Full Stack AI-Native Developer",
  location: "Kolkata, India",
  email: "esha.kar20@gmail.com",
  phone: "+91-9932275231",
  linkedin: "https://www.linkedin.com/in/esha-kar-52758922a/",
  github: "https://github.com/eshakar",
  youtube: "https://www.youtube.com/channel/UCl_ax72lz6rygo077WKb-Ag",
  resume: "/Esha_resume.pdf",
};

export type SkillGroup = {
  icon: LucideIcon;
  label: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    icon: Code2,
    label: "Languages",
    items: ["JavaScript (ES6+)", "TypeScript", "Python"],
  },
  {
    icon: LayoutPanelLeft,
    label: "Frontend",
    items: ["React.js", "Next.js", "Angular", "Tailwind CSS", "Three.js", "GSAP"],
  },
  {
    icon: Server,
    label: "Backend & APIs",
    items: ["Node.js", "Nest.js", "Express.js", "Django", "FastAPI", "REST", "JWT"],
  },
  {
    icon: Brain,
    label: "AI & Data",
    items: ["RAG Pipelines", "LangChain", "Gemini API", "ChatGPT API", "Vector DBs"],
  },
  {
    icon: Radio,
    label: "Real-time & SDKs",
    items: ["LiveKit SDK", "Amazon Chime SDK", "Firebase Realtime DB", "WebSockets"],
  },
  {
    icon: CreditCard,
    label: "Payments & Integrations",
    items: ["Razorpay", "Payment Gateway Integration", "Webhooks", "E-Commerce APIs"],
  },
  {
    icon: Database,
    label: "Databases",
    items: ["MongoDB", "PostgreSQL", "MySQL", "Redis"],
  },
  {
    icon: Cloud,
    label: "Cloud & DevOps",
    items: ["AWS (EC2, S3, RDS)", "VPS", "Cloudflare (CDN/DNS)", "Domain Management", "CI/CD Pipelines"],
  },
  {
    icon: ClipboardCheck,
    label: "Practices",
    items: ["TanStack Query", "Query Optimisation", "Component Architecture", "Production Debugging"],
  },
  {
    icon: Wrench,
    label: "Tools",
    items: ["Docker", "Git", "GitHub", "Postman", "Figma", "Netlify"],
  },
];

export type Project = {
  title: string;
  tagline: string;
  tags: string[];
  href: string;
  repo?: string;
  store?: string;
  video?: string;
  event?: string;
  certificate?: string;
  photo?: string;
};

export const projects: Project[] = [
  {
    title: "Jana Human Hair (House of Jana Ventures)",
    tagline:
      "Migrated the company site, domain and DNS off vendor hosting to Next.js on Vercel + Cloudflare, and now building its e-commerce store — Next.js storefront and admin, Nest.js API, PostgreSQL.",
    tags: ["Next.js", "Nest.js", "PostgreSQL", "Vercel", "Cloudflare"],
    href: "https://janahumanhair.com/",
    store: "https://shop.janahumanhair.com/",
  },
  {
    title: "Haircraft (House of Jana Ventures)",
    tagline:
      "E-commerce store for human hair extensions, toppers and wigs, built from scratch as sole full-stack owner — Next.js storefront, Angular admin panel and Nest.js API, with AI features across the platform. Self-hosted on a VPS behind Cloudflare CDN.",
    tags: ["Next.js", "Angular", "Nest.js", "VPS", "Cloudflare", "AI Integration"],
    href: "https://shop.haircraft.in/",
  },
  {
    title: "SaaSquatch Pro — AI Lead Intelligence",
    tagline:
      "Explainable 0–100 deal scoring plus an AI outreach copilot, grounded only in scraped facts. Dockerised with CI and 24 tests, deployed on AWS EC2.",
    tags: ["FastAPI", "PostgreSQL", "Next.js", "Docker", "AWS EC2"],
    href: "https://3-7-47-162.sslip.io/",
    repo: "https://github.com/eshakar/caprae-leading-tool-assignment",
  },
  {
    title: "Agent Eval — Agentic AI Evaluation",
    tagline:
      "An exam system for AI agents: benchmarks Claude and Gemini agents on their answers and tool use, recording latency and tokens, then scores them with rule-based checks and an LLM-as-judge. Ships with Docker and GitHub Actions CI.",
    tags: ["FastAPI", "Next.js", "Claude API", "Gemini API", "LLM-as-Judge", "Docker"],
    href: "https://agentic-ai-evaluation-web.vercel.app/",
    repo: "https://github.com/eshakar/agentic-ai-evaluation",
  },
  {
    title: "Supplier Chaser — Top 500 Finalist, Scaler × Wispr Flow Hackathon",
    tagline:
      "Top 500 finalist at the India Runs on Voice Grand Finale (Dec 2026): out of 10 lakh+ registrations, our team cleared round 1 (top 30k) and round 2 to reach the final 500. Voice-first assistant for small Indian manufacturers: one spoken request and it phones each supplier in their own language, logs dispatch dates and delays, sends WhatsApp confirmations and reads back a summary. Led the team, built with Himanshu Maurya.",
    tags: ["Next.js", "Claude API", "Gemini API", "Twilio", "Drizzle ORM", "Docker"],
    href: "https://supplier-chaser-production.up.railway.app/",
    repo: "https://github.com/eshakar/supplier-chaser",
    video: "https://youtu.be/7Q1gH7WZqeY",
    event: "https://hackos.scaler.com/wispr/",
    certificate: "/images/hackathon-certificate.png",
    photo: "/images/hackathon-finalist.jpeg",
  },
  {
    title: "CodeMentor AI",
    tagline:
      "AI interview-prep coach for DSA and system design: pick the right algorithm, write optimized code, visualize how it runs, and practise explaining it out loud.",
    tags: ["Next.js", "AI", "DSA", "System Design", "Vercel"],
    href: "https://codementor-ai-lilac.vercel.app/dashboard",
    repo: "https://github.com/eshakar/codementor-ai",
  },
  {
    title: "AI Resume Analyzer & Interview Prep",
    tagline:
      "Gemini API-powered app generating role-specific interview questions — cuts prep time by 60%. Scoring engine returns ranked skill gaps in under 3s, handling 300+ requests at sub-500ms.",
    tags: ["Gemini API", "Node.js", "Express", "MongoDB"],
    href: "https://resume-analyzer-taupe-five.vercel.app/",
  },
  {
    title: "MERN Notes App",
    tagline:
      "Handles 500+ daily requests — Redis caching cut server load by 30% and indexing cut response time by 20%.",
    tags: ["MongoDB", "Express", "React", "Node.js", "Redis"],
    href: "https://frontend-2-ih6w.onrender.com/",
  },
  {
    title: "Dogs Studio — 3D Interactive Experience",
    tagline:
      "Immersive Three.js + GSAP experience with ScrollTrigger-linked 3D animation sequences.",
    tags: ["Three.js", "GSAP", "ScrollTrigger", "React.js"],
    href: "https://react-dog-tau.vercel.app/",
  },
  {
    title: "Avatar Development",
    tagline:
      "Interactive avatar rendering app in React, exploring dynamic customization and real-time preview.",
    tags: ["React.js", "JavaScript"],
    href: "https://avatar-development.vercel.app/",
  },
  {
    title: "BridgeTalk (Alan AI Hackathon)",
    tagline:
      "Multilingual meeting assistant for English, Bengali and Hindi — Gemini translations, decisions, action items and grounded Q&A, with a rules-engine fallback when Gemini is unavailable.",
    tags: ["FastAPI", "Next.js", "MongoDB", "Gemini API"],
    href: "https://bridgetalk-gamma.vercel.app/",
    repo: "https://github.com/eshakar/bridgetalk",
  },
  {
    title: "LabNest (Freelance · In Progress)",
    tagline:
      "Lab management platform under active development — owning frontend architecture, component design, and API integration.",
    tags: ["Next.js", "React.js", "REST APIs"],
    href: "https://labnest-self.vercel.app/",
  },
];

export type ExperienceEntry = {
  role: string;
  company: string;
  type: string;
  period: string;
  duration: string;
  location: string;
  remote?: boolean;
  current?: boolean;
  logo?: string;
  extraLogo?: string;
  bullets: string[];
  skills: string[];
};

export const experience: ExperienceEntry[] = [
  {
    role: "Senior Full Stack AI-Native Developer",
    company: "House of Jana Ventures",
    type: "Full-time",
    period: "Sep 2026 — Present",
    duration: "2 mos",
    location: "India",
    current: true,
    bullets: [
      "Haircraft — built an e-commerce platform from scratch as sole full-stack owner.",
      "Owned the project end-to-end — architecture, hosting, domain, VPS, and Cloudflare CDN.",
      "Built the storefront in Next.js and the admin panel in Angular, backed by a Nest.js API layer, with AI capabilities integrated across the platform.",
      "Jana Human Hair — migrated the site, domain, and DNS off vendor hosting to Next.js on Vercel + Cloudflare.",
      "Building the Jana Human Hair e-commerce store: Next.js storefront and admin, Nest.js API, PostgreSQL.",
    ],
    skills: ["Next.js", "Angular", "Nest.js", "PostgreSQL", "Cloudflare", "AI Integration"],
  },
  {
    role: "Full Stack Developer",
    company: "AscentSpark Pvt. Ltd.",
    type: "Full-time",
    period: "Nov 2025 — Sep 2026",
    duration: "11 mos",
    location: "Kolkata, West Bengal, India",
    remote: true,
    logo: "/images/ascentspark_software_logo.jpeg",
    extraLogo: "/images/logo-tenyears.gif",
    bullets: [
      "Tutopia (ed-tech, 1M+ downloads) — designed the end-to-end subscription and KYC payout flow with Next.js and Laravel APIs, enabling tutor wallet operations for 1M+ users.",
      "Established Quick Live 1:1 tutoring sessions with real-time wallet-based booking and joining flow.",
      "Adopted Amazon Chime SDK for large-scale live classrooms — 99.9% session reliability with raise-hand and moderation features.",
      "Reduced redundant API calls by 35% and improved app performance by 30% via TanStack Query caching.",
      "AI Spoken Learning — integrated LiveKit SDK as the real-time layer for an AI spoken-English agent, cutting session join time by 40% vs the prior Chime approach.",
      "Built the live AI evaluation frontend — audio-level indicators, transcription display, and instant feedback scoring — plus the full session lifecycle from room creation to graceful teardown.",
      "SSEN Samsung TV — developed a React OTT app for Samsung Tizen Smart TVs with D-pad navigation and live football streaming pipelines.",
      "FreshFishBasket — integrated Razorpay end-to-end: order creation, payment capture, webhooks, and refund processing.",
    ],
    skills: ["Next.js", "TanStack Query", "LiveKit", "Amazon Chime", "Razorpay"],
  },
  {
    role: "Software Development Intern",
    company: "ITJOBXS",
    type: "Internship",
    period: "Jan 2025 — Oct 2025",
    duration: "10 mos",
    location: "India",
    remote: true,
    logo: "/images/itjobxs_logo.jpeg",
    bullets: [
      "Fixed 20+ API bugs, reducing average server response time by 25%.",
      "Implemented Redis rate limiting and session caching from scratch, cutting abuse by 40%.",
      "Optimised 5+ MongoDB queries with indexing and aggregation, saving 120ms per query.",
    ],
    skills: ["Redis", "MongoDB", "Node.js", "REST APIs"],
  },
  {
    role: "Frontend Developer",
    company: "People Maketh",
    type: "Full-time",
    period: "May 2024 — Dec 2024",
    duration: "8 mos",
    location: "Bengaluru, Karnataka, India",
    remote: true,
    logo: "/images/people_maketh_logo.jpeg",
    bullets: [
      "Internal Data Verification System — consolidated 10+ REST APIs into React dashboards, reducing manual verification time by 25%.",
      "Created a reusable component library, cutting UI rebuild time by 35% across the team.",
    ],
    skills: ["React", "REST APIs", "Component Library"],
  },
];

export const achievements = [
  "Top 500 finalist (from 10 lakh+ registrations), Scaler × Wispr Flow India Runs on Voice hackathon, Dec 2026.",
  "5-star HackerRank rating in algorithms & data structures — top percentile.",
];

export const education = [
  { degree: "BCA · 8.76 CGPA · alongside full-time work", school: "Amity University", period: "2024 – 2027" },
  { degree: "BA English · 7.5 CGPA", school: "University of Kalyani", period: "2020 – 2023" },
];

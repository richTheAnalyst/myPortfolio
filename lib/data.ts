// ─────────────────────────────────────────────────────────────
// EDIT ME: This file is the single place you need to update
// with your real information. Everything on the site is pulled
// from here.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "RICHARD KODAH",
  role: "Computer Science Student",
  subtitle: "HND Final Year · Software Engineering",
  location: "Accra, Ghana",
  tagline:
    "I plan, Engineer, Design, Build, Deploy and maintain. ",
  bio: `I'm a final-year HND Computer Science student with a focus on software engineering
   and problem solving. I like turning rough ideas into working
software, and I'm most comfortable in the space between a clear UI and a
well-structured backend. Currently looking for internship / entry-level
opportunities where I can keep learning and ship real things.`,
  email: "richardkodah2003@gmail.com",
  resumeUrl: "https://docs.google.com/document/d/1GhT4BzFT4C7eI7M0yV4qOk7_kqDAY3D-_8rPzjMtmxk/edit?usp=sharing", // link to your PDF resume
  socials: {
    github: "https://github.com/richTheAnalyst",
    linkedin: "https://www.linkedin.com/in/richard-kodah-726989304/",
    twitter: "https://x.com/yourusername",
  },
  availableForWork: true,
};

export const skills = {
  Languages: ["JavaScript", "TypeScript", "Python", "Java", "SQL"],
  "Frontend": ["React", "Next.js", "Tailwind CSS", "HTML5 / CSS3"],
  "Backend": ["Node.js", "Express", "REST APIs","Nestjs", "Laravel"],
  "Databases": ["MongoDB", "MySQL", "PostgreSQL"],
  "Tools": ["Git & GitHub", "Docker", "Linux", "Figma", "Postman"],
};

export type Project = {
  slug: string;
  name: string;
  description: string;
  tech: string[];
  githubUrl?: string;
  liveUrl?: string;
  status: "shipped" | "in-progress" | "archived";
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "taskflow",
    name: "ACADEMIC MANAGEMENT AND PERFORMANCE TRACKING SYSTEM",
    description:
      "An academic mangement and performacne tracking system with comprehansive auditing for educational institutions",
    tech: ["Nestjs", "React & vite", "PrismaORM & NEON", "Tailwind"],
    githubUrl: "https://github.com/richTheAnalyst/maais-frontend",
    liveUrl: "https://maais-frontend.vercel.app/",
    status: "shipped",
    featured: true,
  },
  {
    slug: "campusconnect",
    name: "sunnyLinkRentals",
    description:
      "An ecommence and rental site for chafing dishes and other occasional aparatus",
    tech: ["Nextjs", "Tailwind", "PostgreSQL"],
    githubUrl: "https://github.com/richTheAnalyst/xxshop",
    liveUrl: "https://xxshop-ina6ondvn-richtheanalysts-projects.vercel.app/",
    status: "shipped",
    featured: true,
  },
  /*{
    slug: "pixelsort",
    name: "pixelsort",
    description:
      "An interactive visualizer for sorting algorithms (quicksort, merge sort, heap sort) with adjustable speed and array size.",
    tech: ["JavaScript", "Canvas API"],
    githubUrl: "https://github.com/yourusername/pixelsort",
    liveUrl: "#",
    status: "shipped",
  },
  {
    slug: "invoicegen",
    name: "invoicegen",
    description:
      "A small tool for freelancers to generate and export professional PDF invoices from a simple form.",
    tech: ["React", "Node.js", "PDFKit"],
    githubUrl: "https://github.com/yourusername/invoicegen",
    status: "in-progress",
  },*/
];

export type LogEntry = {
  date: string; // e.g. "2024 — Present"
  title: string;
  place: string;
  detail: string;
  tag: "education" | "work" | "achievement";
};

export const timeline: LogEntry[] = [
  {
    date: "2026 — Present",
    title: "Final Year, HND Computer Science",
    place: "Accra Polytechnic",
    detail:
      "Specializing in software engineering and web development. Final project: Academic management and performance tracking system as a PWA",
    tag: "education",
  },
  {
    date: "2025",
    title: "Industrial Attachment — Software Developer Intern",
    place: "Npontu Technologies",
    detail:
      "Interned with the Platforms development team in Npontu Technologies, featured in the Hollad Asomdwe web app",
    tag: "work",
  },
  {
    date: "2024",
    title: "Industrial Attachment — Software Developer Intern",
    place: "Npontu Technologies",
    detail:
      "Interned with the Platforms development team in Npontu Technologies, featured in the Hollad Asomdwe web app",
    tag: "work",
  },
  {
    date: "2023",
    title: "HND in Computer Science — Completed",
    place: "Accra Technical Univeristy",
    detail:
      "Got admitted into Accra Technical University to study Computer Science",
    tag: "education",
  },
  /* {
    date: "2022",
    title: "1st Place — Inter-Department Hackathon",
    place: "Accra Polytechnic",
    detail:
      "Built a queue-management app for the school clinic with a team of three in 24 hours.",
    tag: "achievement",
  }, */
];

// ─────────────────────────────────────────────────────────────
// EDIT ME: This file is the single place you need to update
// with your real information. Everything on the site is pulled
// from here.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "RICHARD KODAH",
  role: "Computer Science Student",
  subtitle: "NSS · DATA SCIENCE/AI",
  location: "Accra, Ghana",
  tagline:
    "I plan, Engineer, Design, Build, Deploy and maintain. ",
  bio: `A NATIONAL SERVICE PERSONAL AT TOP CAPITAL GROUP(COMMUNICATIONS DEPARTMENT), i generate and plan ideas then build fast with AI tools. Currently studing DATA SCIENCE/AI ENGINEERING`,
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
  Languages: ["JavaScript", "Python", "SQL"],
  "Frontend": ["React", "Next.js", "Tailwind CSS", "HTML5 / CSS3"],
  "Backend": ["Node.js", "Express", "REST APIs","Nestjs", "Laravel"],
  "Databases": [ "MySQL", "PostgreSQL"],
  "Tools": ["Git & GitHub", "Docker", "Figma","stitch.google", "googleflow",".........."]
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
    slug: "search-validate-send-track",
    name: "OMNI MODEL",
    description:
      "A business development client search app used to search for businesses based on location and industry type, draft email letters, follow up letters, proposals, send to clients, then track conversations. THIS IS THE DEMO",
    tech: ["python", "React","openRouter","Neon","docker"],
    githubUrl: "https://github.com/richTheAnalyst/omni-model",
    liveUrl: "https://omni-model.vercel.app/",
    status: "shipped",
    featured: true,
  },
  {
    slug: "search-validate-send-track",
    name: "OMNI MODEL",
    description:
      "A business development client search app used to search for businesses based on location and industry type, draft email letters, follow up letters, proposals, send to clients, then track conversations. THIS IS THE MAIN IN HOUSE APP WITH EXTENDED AI FEATURES",
    tech: ["python", "React","openRouter","Neon","docker"],
    githubUrl: "https://github.com/richTheAnalyst/omni-model",
    liveUrl: "https://omni-model-tcg.vercel.app/",
    status: "shipped",
    featured: true,
  },
  {
    slug: "post-interview-recruite-track",
    name: "ttr-talenthub",
    description:
      "A job search and recruitment platform for TOP TALENT RESOURCES, a company under TOP CAPITAL GROUP",
    tech: ["Laravel", "bladeTemplates", "Neon",'openRouter',"docker"],
    githubUrl: "https://github.com/richTheAnalyst/ttr-talenthub",
    liveUrl: "https://ttr-talenthub.onrender.com/",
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
  tag: "education" | "work" | "achievement"|"service";
};

export const timeline: LogEntry[] = [
  {
    date: "2026 — Present",
    title: "NATIONAL SERVICE PERSONEL, HND Computer Science",
    place: "TOP CAPITAL ROU",
    detail:
      "",
    tag: "service",
  },
  {
    date: "2025",
    title: "Industrial Attachment — Learning new Technologies",
    place: "ATU Virtual Internship",
    detail:
      "Interned with the ATU virtual internship team learning new technologies suchs flutterflow,wordpress,etc.",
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
    title: "HND in Computer Science",
    place: "Accra Technical Univeristy",
    detail:
      "Got admitted into Accra Technical University to study Computer Science",
    tag: "education",
  },
  
];

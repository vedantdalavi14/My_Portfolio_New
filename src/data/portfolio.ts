export interface CredentialCard {
  id: string;
  title: string;
  subtitle: string;
  year: string;
  badge: string;
  certificateUrl?: string;
  image?: string;
  description: string;
}

export interface FeaturedProject {
  id: string;
  domain: string;
  title: string;
  tagline: string;
  description: string;
  image: string;
  roleBadge: string;
  statBadges: string[];
  githubUrl: string;
  liveUrl?: string;
  stack: string[];
}

export interface SelectedProject {
  id: string;
  title: string;
  categoryYear: string;
  description: string;
  image: string;
  githubUrl: string;
  liveUrl?: string;
  stack: string[];
}

export const PROFILE = {
  brandName: "vedant",
  fullName: "Vedant Dhanaji Dalavi",
  alias: "Vedya",
  heroHeading: "hey, i'm vedant.",
  heroSubheading:
    "cs undergrad, belagavi. i build full-stack web apps and python / ai tools.",
  email: "vedantdalavi14@gmail.com",
  location: "belagavi, india",
  github: "https://github.com/vedantdalavi14",
  linkedin: "https://www.linkedin.com/in/vedant-dalavi-175419331/",
  instagram: "https://www.instagram.com/vedant_dalavi14/",
  resumePdf: "/vedant_dalavi_resume.pdf",
  resumePreview: "/images/vedant_dalavi_resume.jpg",
  avatar: "/images/pixel-avatar.jpg",
};

export const CREDENTIALS: CredentialCard[] = [
  {
    id: "git-belagavi",
    title: "Gogte Institute of Technology",
    subtitle: "B.E. Computer Science & Eng.",
    year: "2023 – 2027",
    badge: "belagavi",
    description:
      "Pursuing Bachelor of Engineering in Computer Science and Engineering with focus on algorithms, databases, and full-stack software systems.",
  },
  {
    id: "cs50x",
    title: "Harvard · CS50x",
    subtitle: "Intro to Computer Science",
    year: "2024",
    badge: "verified",
    certificateUrl:
      "https://cs50.harvard.edu/certificates/1cbdfec4-2e1d-4b79-a59c-0a5ef6c5aefd",
    image: "/images/CS50x.png",
    description:
      "Completed Harvard/edX CS50x led by David J. Malan. Built strong foundations in C, Python, SQL, algorithms, data structures, and web development.",
  },
  {
    id: "cs50p",
    title: "Harvard · CS50P",
    subtitle: "Programming with Python",
    year: "2025",
    badge: "verified",
    certificateUrl:
      "https://cs50.harvard.edu/certificates/86301b9d-386c-4b96-9b27-ecaae05885fe",
    image: "/images/CS50P.png",
    description:
      "Completed CS50's Introduction to Programming with Python covering OOP, unit testing, file I/O, regex, and a final capstone project.",
  },
  {
    id: "cs50ai",
    title: "Harvard · CS50 AI",
    subtitle: "AI with Python",
    year: "2025",
    badge: "harvard / edx",
    description:
      "Explored foundational Artificial Intelligence concepts in Python including search, knowledge representation, optimization, and machine learning.",
  },
];

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: "snapshare",
    domain: "file-share-w2g2.onrender.com",
    title: "SnapShare Hybrid P2P",
    tagline: "real-time p2p + temporary cloud file sharing",
    description:
      "Three-mode file sharing platform featuring direct peer-to-peer WebRTC transfers, bidirectional sharing with live chat via Socket.IO, and 24-hour Supabase cloud storage.",
    image: "/images/ope_ope_no_mi1.png",
    roleBadge: "full-stack app",
    statBadges: ["webrtc + socket.io", "supabase storage", "react + ts"],
    githubUrl: "https://github.com/vedantdalavi14/File_Share",
    liveUrl: "https://file-share-w2g2.onrender.com",
    stack: ["TypeScript", "React", "Vite", "TailwindCSS", "Node.js", "WebRTC", "Socket.IO", "Supabase"],
  },
  {
    id: "csv-cleaner",
    domain: "github.com/vedantdalavi14/CSV",
    title: "Smart CSV Cleaner",
    tagline: "cli & web data cleaning with natural language",
    description:
      "Clean messy CSV datasets via traditional CLI flags or natural-language prompts. Combines deterministic Pandas transforms with OpenAI-powered column & cleaning logic.",
    image: "/images/csv.png",
    roleBadge: "python + ai tool",
    statBadges: ["cli + web ui", "pandas + argparse", "nlp + openai"],
    githubUrl: "https://github.com/vedantdalavi14/CSV",
    stack: ["Python", "Pandas", "argparse", "NLP", "OpenAI"],
  },
];

export const SELECTED_PROJECTS: SelectedProject[] = [
  {
    id: "resume-analyzer",
    title: "AI Resume Analyzer",
    categoryYear: "nlp & ats scoring · python, spacy, streamlit · 2025",
    description:
      "Extracts text from PDF/DOCX resumes, identifies skills via spaCy NLP, estimates experience, and scores job-description match with actionable feedback.",
    image: "/images/resume.png",
    githubUrl: "https://github.com/vedantdalavi14/Resume",
    stack: ["Python", "Streamlit", "spaCy", "PyPDF2", "scikit-learn", "OpenAI API"],
  },
  {
    id: "event-api",
    title: "Event Management API",
    categoryYear: "restful backend · node.js, express, postgresql · 2025",
    description:
      "RESTful API for creating events, managing attendee registrations, querying upcoming schedules, and serving real-time event statistics.",
    image: "/images/api.png",
    githubUrl: "https://github.com/vedantdalavi14/Event_Mannagement_API",
    stack: ["Node.js", "Express", "PostgreSQL", "Sequelize"],
  },
  {
    id: "git-tutor",
    title: "GIT-TUTOR Platform",
    categoryYear: "learning frontend · html, css, js, swiper.js · 2024",
    description:
      "My first responsive online learning platform featuring interactive course browsing across Blockchain, Design, and Finance with Formspree contact integration.",
    image: "/images/logo.png",
    githubUrl: "https://github.com/vedantdalavi14/Web-Project",
    stack: ["HTML", "CSS", "JavaScript", "Swiper.js", "Formspree"],
  },
];

export const RIGHT_NOW = [
  "pursuing b.e. in cse at git belagavi (2023–2027)",
  "completed harvard cs50x, cs50p & cs50 ai",
  "building full-stack web apps & python/nlp tools",
];

export const WHAT_I_USE = [
  "python",
  "typescript",
  "javascript",
  "c",
  "sql",
  "react",
  "next.js",
  "node.js",
  "express.js",
  "flask",
  "django",
  "tailwindcss",
  "postgresql",
  "mongodb",
  "supabase",
  "webrtc",
  "docker",
  "git",
  "linux",
  "figma",
];

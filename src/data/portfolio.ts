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

export type ProjectPreviewKind =
  | "image"
  | "chat-ui"
  | "n8n-flow"
  | "task-board";

export interface ProjectItem {
  id: string;
  title: string;
  categoryYear: string;
  description: string;
  previewKind: ProjectPreviewKind;
  image?: string;
  githubUrl: string;
  demoUrl?: string;
  demoLabel?: string;
  stack: string[];
}

export interface SkillGroup {
  id: string;
  title: string;
  items: string[];
}

export interface ExperienceCertificate {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  issuedBy: string;
  pdfUrl: string;
  summary: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  legalEntity: string;
  location: string;
  period: string;
  highlights: string[];
  stack: string[];
  certificates: ExperienceCertificate[];
}

export const PROFILE = {
  brandName: "vedant",
  fullName: "Vedant Dalavi",
  roleTitle: "Software & Full Stack Developer",
  heroHeading: "hey, i'm vedant.",
  heroSubheading:
    "software & full-stack developer. i build scalable web apps, mobile apps and python/ai tools.",
  email: "vedantdalavi14@gmail.com",
  location: "belagavi, india",
  github: "https://github.com/vedantdalavi14",
  linkedin: "https://www.linkedin.com/in/vedant-dalavi-175419331/",
  leetcode: "https://leetcode.com/u/vedantdalavi14/",
  instagram: "https://www.instagram.com/vedant_dalavi14/",
  resumePdf: "/Vedant_Resume.pdf",
  resumeFileName: "Vedant_Resume.pdf",
  avatar: "/images/pixel-avatar.jpg",
};

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "borngenius",
    role: "App Developer & Full Stack Intern",
    company: "BornGenius",
    legalEntity: "Vidyadya Labs Private Limited (Shivalik Technologies)",
    location: "Bengaluru, India",
    period: "Feb 2026 – Dec 2026",
    highlights: [
      "Played a pivotal role in building the technology ecosystem from the ground up — conceptualising and developing the Learning Management System (LMS), core technology engine, website, and mobile application.",
      "Built Android applications from scratch using React Native (Expo) and Flask, covering UI, feature development, APIs, authentication, and backend integration.",
      "Developed full-stack solutions with React, Node.js, Express.js, MongoDB, PostgreSQL, Firebase, and Supabase, deployed on AWS with performance and scalability optimization.",
    ],
    stack: [
      "react native (expo)",
      "flask",
      "react",
      "node.js",
      "express.js",
      "postgresql",
      "mongodb",
      "firebase",
      "supabase",
      "aws",
    ],
    certificates: [
      {
        id: "internship-certificate",
        title: "Certificate of Internship",
        subtitle: "Born Genius · Vidyadya Labs Pvt. Ltd.",
        date: "02 December 2026",
        issuedBy: "Rajeev Tamhankar (Co-Founder, Born Genius)",
        pdfUrl: "/Int%20Certificate%20-%20Vedant.pdf",
        summary:
          "Certifies successful completion of the internship at Born Genius, recognizing pivotal contributions to the LMS, core technology engine, website, and mobile app.",
      },
      {
        id: "letter-of-recommendation",
        title: "Letter of Recommendation",
        subtitle: "Born Genius · Vidyadya Labs Pvt. Ltd.",
        date: "2026",
        issuedBy: "Rajeev Tamhankar (Co-Founder, Born Genius)",
        pdfUrl: "/LOR%20-%20Vedant.pdf",
        summary:
          "Official LOR highlighting technical brilliance, design thinking, ownership, and systematic execution across Born Genius's web, mobile, and LMS ecosystem.",
      },
    ],
  },
];

export const CREDENTIALS: CredentialCard[] = [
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
      "Built strong foundations in algorithms, data structures, C, Python, SQL, and web development through hands-on projects.",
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
      "Learned Python fundamentals, object-oriented programming, testing, regex, and problem-solving with a final project.",
  },
  {
    id: "cs50ai",
    title: "Harvard · CS50 AI",
    subtitle: "Artificial Intelligence with Python",
    year: "2025",
    badge: "harvard / edx",
    description:
      "Studied core AI concepts in Python including search, optimization, knowledge representation, machine learning, and neural networks.",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "file-share",
    title: "File_Share (SnapShare)",
    categoryYear: "hybrid p2p + cloud · webrtc, socket.io, react, supabase",
    description:
      "Hybrid real-time file sharing platform supporting direct peer-to-peer WebRTC transfers, live chat via Socket.IO, and temporary 24-hour Supabase cloud storage.",
    previewKind: "image",
    image: "/images/ope_ope_no_mi1.png",
    githubUrl: "https://github.com/vedantdalavi14/File-Share",
    demoUrl: "https://file-share-w2g2.onrender.com/",
    demoLabel: "live demo",
    stack: [
      "WebRTC",
      "Socket.IO",
      "React",
      "TypeScript",
      "Supabase",
      "Node.js",
      "Express",
    ],
  },
  {
    id: "chat-app",
    title: "Real-Time Chat App",
    categoryYear: "messaging · node.js, socket.io, react native + expo",
    description:
      "Cross-platform real-time messaging app built with React Native (Expo) and a Node.js + Express + Socket.IO backend for instant socket-based conversations.",
    previewKind: "chat-ui",
    githubUrl: "https://github.com/vedantdalavi14/chat-app",
    demoUrl: "https://www.youtube.com/watch?v=LJjvXaUAH5U",
    demoLabel: "watch demo",
    stack: ["React Native", "Expo", "Node.js", "Express", "Socket.IO"],
  },
  {
    id: "resume-analyzer",
    title: "AI Resume Analyzer",
    categoryYear: "nlp & matching · python, flask, spacy, regex",
    description:
      "Extracts text from resumes, identifies technical skills using spaCy NLP and regex pipelines, estimates experience, and evaluates role alignment.",
    previewKind: "image",
    image: "/images/resume.png",
    githubUrl: "https://github.com/vedantdalavi14/Resume",
    stack: ["Python", "Flask", "spaCy", "Regex", "NLP"],
  },
  {
    id: "whatsapp-drive",
    title: "WhatsApp–Drive Assistant",
    categoryYear: "ai automation · n8n workflow, gpt, google drive apis",
    description:
      "Automated WhatsApp assistant powered by n8n workflows, GPT, and Google Drive APIs to search, summarize, and manage Drive files directly from chat.",
    previewKind: "n8n-flow",
    githubUrl: "https://github.com/vedantdalavi14/n8n-whatsapp-google-drive",
    demoUrl: "https://youtu.be/4kzTz2SnuIo?si=jw-ShBPl9NLjtabQ",
    demoLabel: "watch demo",
    stack: ["n8n", "GPT", "Google Drive API", "WhatsApp API", "Webhooks"],
  },
  {
    id: "csv-cleaner",
    title: "Smart CSV Cleaner",
    categoryYear: "cli automation · python, argparse, pandas",
    description:
      "Python CLI data-cleaning utility built with argparse and Pandas to automate deduplication, missing-value handling, and schema standardization on messy CSVs.",
    previewKind: "image",
    image: "/images/csv.png",
    githubUrl: "https://github.com/vedantdalavi14/CSV",
    stack: ["Python", "argparse", "Pandas", "CLI"],
  },
  {
    id: "task-manager",
    title: "VexoCore Task Manager",
    categoryYear: "cross-platform · react native + expo, react, mongodb",
    description:
      "Real-time cross-platform task management app syncing mobile (React Native + Expo) and desktop/web (React, Node.js, MongoDB) workspaces seamlessly.",
    previewKind: "task-board",
    githubUrl: "https://github.com/vedantdalavi14/vexocore-task-manager",
    demoUrl: "https://youtu.be/idIsiJ_bBQI",
    demoLabel: "watch demo",
    stack: ["React Native", "Expo", "React", "Node.js", "MongoDB"],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "languages",
    title: "languages",
    items: ["python", "c", "javascript", "typescript", "sql", "html", "css"],
  },
  {
    id: "python-ai",
    title: "python & automation",
    items: [
      "flask",
      "django",
      "argparse",
      "pandas",
      "numpy",
      "spacy",
      "scikit-learn",
      "selenium",
      "playwright",
    ],
  },
  {
    id: "web-app",
    title: "web & mobile apps",
    items: [
      "react",
      "next.js",
      "react native (expo)",
      "tailwindcss",
      "node.js",
      "express.js",
      "rest apis",
    ],
  },
  {
    id: "databases",
    title: "databases & cloud",
    items: [
      "postgresql",
      "mongodb",
      "supabase realtime",
      "firebase",
      "aws",
      "vercel",
      "render",
      "netlify",
    ],
  },
  {
    id: "devops-tools",
    title: "devops & tools",
    items: ["docker", "github actions", "git", "github", "figma", "notion", "discord"],
  },
];

export const RIGHT_NOW = [
  "completed app developer & full stack internship at borngenius",
  "shipping full-stack web apps, android apps & python automation",
  "open to software engineering & full-stack roles",
];

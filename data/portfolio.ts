import { additionalSkills } from "@/data/skillLogos";
import type { IconType } from "react-icons";

// ═══════════════════════════════════════════════════════════
//  CENTRAL DATA FILE — All portfolio content lives here.
//  Components import and map over these arrays/objects.
// ═══════════════════════════════════════════════════════════

export const personalInfo = {
  name: "Venuja Ranasinghe",
  title: "Data Science & AI Undergraduate",
  university: "SLIIT",
  degree: "B.Sc. (Hons) in Information Technology",
  specialization: "Data Science",
  location: "Sri Lanka",
  email: "venujaranasinghe26@gmail.com",
  github: "https://github.com/vranasinghe",
  linkedin: "https://www.linkedin.com/in/venuja-ranasinghe-522a63423/",
  instagram: "https://instagram.com/venujaranasinghe",
  whatsappNumber: "+94 70 682 7870",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "94706827870",
  resumeLink: process.env.NEXT_PUBLIC_RESUME_VERSION
    ? `/Resume.pdf?v=${process.env.NEXT_PUBLIC_RESUME_VERSION}`
    : "/Resume.pdf",
  bio: "Hello! My name is Venuja. I'm pursuing a B.Sc. (Hons) in Information Technology at SLIIT, specializing in Data Science. I enjoy building things that live on the web and training predictive models that turn raw data into something useful. I bridge complex machine learning architectures with user-centric design.",
  heroBio:
    "Third-year SLIIT undergraduate specializing in Data Science. I build full-stack web, mobile, and machine learning applications using Python, React, Node.js, and Java. Seeking a Data Science Internship.",
  typewriterPhrases: [
    "I build machine learning models.",
    "I build full-stack web apps.",
    "I build data-driven solutions.",
    "I deploy AI architectures.",
  ],
};

export const heroStats = [
  { value: "13", label: "Portfolio Projects" },
  { value: "3rd", label: "Year @ SLIIT" },
  { value: "Data Science", label: "Specialization" },
  { value: "LK", label: "Based in Sri Lanka" },
];

import { SiNextdotjs, SiExpress, SiExpo, SiVercel, SiGithub, SiTensorflow } from "react-icons/si";
import { FaNetworkWired } from "react-icons/fa";

// ─── SKILLS ────────────────────────────────────────────────
export interface SkillCategory {
  category: string;
  description?: string;
  color: string;
  icon: string;
  items: {
    name: string;
    href?: string;
    Icon?: IconType;
    iconUrl?: string;
    brandColor: string;
    darkBrandColor?: string;
    lightPlate?: boolean;
    /** Fit a supplied logo within a consistent square, without a backing. */
    squareIcon?: boolean;
    /** Full-strength icon. Used when a dark wordmark would vanish on the black band. */
    vivid?: boolean;
    bgColor: string;
    hoverGlow: string;
  }[];
}

const existingSkills: SkillCategory[] = [
  {
    category: "ML & Deep Learning",
    color: "bg-purple-50 border-purple-200",
    icon: "🧠",
    items: [
      { name: "PyTorch", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg", brandColor: "#EE4C2C", bgColor: "rgba(238, 76, 44, 0.12)", hoverGlow: "rgba(238, 76, 44, 0.25)" },
      { name: "TensorFlow", Icon: SiTensorflow, brandColor: "#FF6F00", bgColor: "rgba(255, 111, 0, 0.12)", hoverGlow: "rgba(255, 111, 0, 0.25)" },
      { name: "Scikit-learn", iconUrl: "/scikit-learn.svg", vivid: true, brandColor: "#F27F2C", bgColor: "rgba(242, 127, 44, 0.12)", hoverGlow: "rgba(242, 127, 44, 0.25)" },
      { name: "OpenCV", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/opencv/opencv-original.svg", brandColor: "#5C3EE8", bgColor: "rgba(92, 62, 232, 0.12)", hoverGlow: "rgba(92, 62, 232, 0.25)" },
    ],
  },
  {
    category: "Generative AI & RAG",
    color: "bg-purple-50 border-purple-200",
    icon: "✨",
    items: [
    ],
  },
  {
    category: "Agentic AI",
    color: "bg-purple-50 border-purple-200",
    icon: "🤖",
    items: [],
  },
  {
    category: "Data Engineering",
    color: "bg-purple-50 border-purple-200",
    icon: "📊",
    items: [
      { name: "Pandas", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg", lightPlate: true, brandColor: "#150E89", darkBrandColor: "#ffffff", bgColor: "rgba(21, 17, 136, 0.12)", hoverGlow: "rgba(21, 17, 136, 0.25)" },
      { name: "NumPy", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/numpy/numpy-original.svg", brandColor: "#4D77CF", bgColor: "rgba(77, 119, 207, 0.12)", hoverGlow: "rgba(77, 119, 207, 0.25)" },
      { name: "Matplotlib", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/matplotlib/matplotlib-original.svg", brandColor: "#1177BB", bgColor: "rgba(17, 119, 187, 0.12)", hoverGlow: "rgba(17, 119, 187, 0.25)" },
      { name: "Jupyter", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jupyter/jupyter-original.svg", brandColor: "#F07325", bgColor: "rgba(240, 115, 37, 0.12)", hoverGlow: "rgba(240, 115, 37, 0.25)" },
      { name: "SQL", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg", brandColor: "#00758F", bgColor: "rgba(0, 117, 143, 0.12)", hoverGlow: "rgba(0, 117, 143, 0.25)" },
      { name: "SQL Server", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/microsoftsqlserver/microsoftsqlserver-original.svg", brandColor: "#CC0000", bgColor: "rgba(204, 0, 0, 0.12)", hoverGlow: "rgba(204, 0, 0, 0.25)" },
    ],
  },
  {
    category: "Languages",
    color: "bg-blue-50 border-blue-200",
    icon: "💬",
    items: [
      { name: "Python", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg", brandColor: "#3776AB", bgColor: "rgba(55, 118, 171, 0.12)", hoverGlow: "rgba(55, 118, 171, 0.25)" },
      { name: "Java", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg", brandColor: "#F89820", bgColor: "rgba(248, 152, 32, 0.12)", hoverGlow: "rgba(248, 152, 32, 0.25)" },
      { name: "JavaScript", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg", brandColor: "#F7DF1E", bgColor: "rgba(247, 223, 30, 0.12)", hoverGlow: "rgba(247, 223, 30, 0.25)" },
      { name: "TypeScript", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg", brandColor: "#3178C6", bgColor: "rgba(49, 120, 198, 0.12)", hoverGlow: "rgba(49, 120, 198, 0.25)" },
      { name: "SQL", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg", brandColor: "#00758F", bgColor: "rgba(0, 117, 143, 0.12)", hoverGlow: "rgba(0, 117, 143, 0.25)" },
    ],
  },
  {
    category: "Frontend",
    color: "bg-orange-50 border-orange-200",
    icon: "🎨",
    items: [
      { name: "React", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg", brandColor: "#61DAFB", bgColor: "rgba(97, 218, 251, 0.12)", hoverGlow: "rgba(97, 218, 251, 0.25)" },
      { name: "Next.js", Icon: SiNextdotjs, brandColor: "#111827", darkBrandColor: "#ffffff", bgColor: "rgba(17, 24, 39, 0.08)", hoverGlow: "rgba(17, 24, 39, 0.2)" },
      { name: "Vite", iconUrl: "/tech/vite.svg", brandColor: "#646CFF", bgColor: "rgba(100, 108, 255, 0.12)", hoverGlow: "rgba(100, 108, 255, 0.25)" },
      { name: "Tailwind CSS", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg", brandColor: "#06B6D4", bgColor: "rgba(6, 182, 212, 0.12)", hoverGlow: "rgba(6, 182, 212, 0.25)" },
      { name: "HTML", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg", brandColor: "#E44D26", bgColor: "rgba(228, 77, 38, 0.12)", hoverGlow: "rgba(228, 77, 38, 0.25)" },
      { name: "CSS", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg", brandColor: "#1572B6", bgColor: "rgba(21, 114, 182, 0.12)", hoverGlow: "rgba(21, 114, 182, 0.25)" },
      { name: "JavaScript", iconUrl: "/tech/javascript-shield.svg", brandColor: "#F7DF1E", bgColor: "rgba(247, 223, 30, 0.12)", hoverGlow: "rgba(247, 223, 30, 0.25)" },
    ],
  },
  {
    category: "Backend & APIs",
    color: "bg-green-50 border-green-200",
    icon: "⚙️",
    items: [
      { name: "Node.js", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg", brandColor: "#68A063", bgColor: "rgba(104, 160, 99, 0.12)", hoverGlow: "rgba(104, 160, 99, 0.25)" },
      { name: "Express", Icon: SiExpress, brandColor: "#1a1a2e", darkBrandColor: "#ffffff", bgColor: "rgba(26, 26, 46, 0.09)", hoverGlow: "rgba(26, 26, 46, 0.2)" },
      { name: "Spring Boot", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg", brandColor: "#6DB33F", bgColor: "rgba(109, 179, 63, 0.12)", hoverGlow: "rgba(109, 179, 63, 0.25)" },
      { name: "REST APIs", Icon: FaNetworkWired, brandColor: "#007BFF", bgColor: "rgba(0, 123, 255, 0.12)", hoverGlow: "rgba(0, 123, 255, 0.25)" },
      { name: "JWT", iconUrl: "/Jwt-Icon--Streamline-Svg-Logos.svg", brandColor: "#FBB829", bgColor: "rgba(251, 184, 41, 0.12)", hoverGlow: "rgba(251, 184, 41, 0.25)" },
    ],
  },
  {
    category: "Mobile",
    color: "bg-teal-50 border-teal-200",
    icon: "📱",
    items: [
      { name: "React Native", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg", brandColor: "#61DAFB", bgColor: "rgba(97, 218, 251, 0.12)", hoverGlow: "rgba(97, 218, 251, 0.25)" },
      { name: "Expo", Icon: SiExpo, brandColor: "#374151", darkBrandColor: "#ffffff", bgColor: "rgba(55, 65, 81, 0.09)", hoverGlow: "rgba(55, 65, 81, 0.2)" },
    ],
  },
  {
    category: "Databases",
    color: "bg-yellow-50 border-yellow-200",
    icon: "🗄️",
    items: [
      { name: "PostgreSQL", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg", brandColor: "#336791", bgColor: "rgba(51, 103, 145, 0.12)", hoverGlow: "rgba(51, 103, 145, 0.25)" },
      { name: "Supabase", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/supabase/supabase-original.svg", brandColor: "#3ECF8E", bgColor: "rgba(62, 207, 142, 0.12)", hoverGlow: "rgba(62, 207, 142, 0.25)" },
      { name: "Neon", iconUrl: "/tech/neon.svg", brandColor: "#2FE39A", bgColor: "rgba(47, 227, 154, 0.12)", hoverGlow: "rgba(47, 227, 154, 0.25)" },
      { name: "Firebase", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-original.svg", brandColor: "#FFCA28", bgColor: "rgba(255, 202, 40, 0.12)", hoverGlow: "rgba(255, 202, 40, 0.25)" },
      { name: "MongoDB", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg", brandColor: "#47A248", bgColor: "rgba(71, 162, 72, 0.12)", hoverGlow: "rgba(71, 162, 72, 0.25)" },
      { name: "SQL Server", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/microsoftsqlserver/microsoftsqlserver-original.svg", brandColor: "#CC0000", bgColor: "rgba(204, 0, 0, 0.12)", hoverGlow: "rgba(204, 0, 0, 0.25)" },
      { name: "Mongoose", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongoose/mongoose-original.svg", brandColor: "#880000", bgColor: "rgba(136, 0, 0, 0.12)", hoverGlow: "rgba(136, 0, 0, 0.25)" },
    ],
  },
  {
    category: "DevOps",
    color: "bg-cyan-50 border-cyan-200",
    icon: "☁️",
    items: [
      { name: "Docker", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg", brandColor: "#0DB7ED", bgColor: "rgba(13, 183, 237, 0.12)", hoverGlow: "rgba(13, 183, 237, 0.25)" },
      { name: "Vercel", Icon: SiVercel, brandColor: "#000000", darkBrandColor: "#ffffff", bgColor: "rgba(0, 0, 0, 0.07)", hoverGlow: "rgba(0, 0, 0, 0.18)" },
      { name: "Maven", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/maven/maven-original.svg", brandColor: "#C23531", bgColor: "rgba(194, 53, 49, 0.12)", hoverGlow: "rgba(194, 53, 49, 0.25)" },
    ],
  },
  {
    category: "MLOps",
    color: "bg-indigo-50 border-indigo-200",
    icon: "📈",
    items: [],
  },
  {
    category: "Testing",
    color: "bg-pink-50 border-pink-200",
    icon: "🛡️",
    items: [
    ],
  },
  {
    category: "Dev Tools",
    color: "bg-rose-50 border-rose-200",
    icon: "🛠️",
    items: [
      { name: "Git", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg", brandColor: "#F05032", bgColor: "rgba(240, 80, 50, 0.12)", hoverGlow: "rgba(240, 80, 50, 0.25)" },
      { name: "GitHub", Icon: SiGithub, brandColor: "#24292e", darkBrandColor: "#ffffff", bgColor: "rgba(36, 41, 46, 0.09)", hoverGlow: "rgba(36, 41, 46, 0.2)" },
      { name: "VS Code", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg", brandColor: "#007ACC", bgColor: "rgba(0, 122, 204, 0.12)", hoverGlow: "rgba(0, 122, 204, 0.25)" },
      { name: "IntelliJ IDEA", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/intellij/intellij-original.svg", brandColor: "#FF0050", bgColor: "rgba(255, 0, 80, 0.10)", hoverGlow: "rgba(255, 0, 80, 0.22)" },
      { name: "PyCharm", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pycharm/pycharm-original.svg", brandColor: "#21D789", bgColor: "rgba(33, 215, 137, 0.10)", hoverGlow: "rgba(33, 215, 137, 0.22)" },
      { name: "Android Studio", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/androidstudio/androidstudio-original.svg", brandColor: "#3DDC84", bgColor: "rgba(61, 220, 132, 0.12)", hoverGlow: "rgba(61, 220, 132, 0.25)" },
    ],
  },
  {
    category: "Design Tools",
    color: "bg-rose-50 border-rose-200",
    icon: "🎨",
    items: [
      { name: "Figma", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg", brandColor: "#A259FF", bgColor: "rgba(162, 89, 255, 0.12)", hoverGlow: "rgba(162, 89, 255, 0.25)" },
      { name: "Premiere Pro", iconUrl: "/Adobe_Premiere_Pro_CC_icon.svg", brandColor: "#001489", bgColor: "rgba(0, 20, 137, 0.10)", hoverGlow: "rgba(0, 20, 137, 0.22)" },
      { name: "After Effects", iconUrl: "/Adobe_After_Effects_CC_icon.svg", brandColor: "#9999FF", bgColor: "rgba(153, 153, 255, 0.10)", hoverGlow: "rgba(153, 153, 255, 0.22)" },
      { name: "Canva", iconUrl: "/canva.svg", brandColor: "#00C4CC", bgColor: "rgba(0, 196, 204, 0.12)", hoverGlow: "rgba(0, 196, 204, 0.25)" },
      { name: "Photoshop", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/photoshop/photoshop-original.svg", brandColor: "#31A8FF", bgColor: "rgba(49, 168, 255, 0.12)", hoverGlow: "rgba(49, 168, 255, 0.25)" },
      { name: "Illustrator", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/illustrator/illustrator-original.svg", brandColor: "#FF9A00", bgColor: "rgba(255, 154, 0, 0.12)", hoverGlow: "rgba(255, 154, 0, 0.25)" },
    ],
  },
];

// Keep existing logo definitions and append the requested tools without duplicates.
export const skills: SkillCategory[] = existingSkills.map(group => ({
  ...group,
  items: [...group.items, ...(additionalSkills[group.category] ?? []).filter(
    item => !group.items.some(existing => existing.name === item.name)
  )],
}));

// ─── FEATURED PROJECTS ────────────────────────────────────
export interface ProjectMetadata {
  slug?: string;
  sourceStatus?: "unavailable";
  liveStatus?: "unavailable";
  linksCheckedAt?: string;
  projectType?: "individual" | "team";
  developmentStatus?: "in-development" | "prototype" | "maintained" | "completed" | "archived";
  projectRole?: string;
  personalContributions?: string[];
  problemStatement?: string;
  solutionSummary?: string;
  technicalHighlights?: string[];
  architectureImage?: { src: string; alt: string };
  screenshots?: { src: string; alt: string; caption?: string }[];
  demoVideo?: string;
  verifiedMetrics?: { name: string; value: string; method: string; evidence: string }[];
  evidence?: { url: string; supports: string; verifiedAt?: string }[];
  challenges?: string[];
  limitations?: string[];
  futureImprovements?: string[];
  caseStudyStatus?: "draft" | "published";
}

export interface FeaturedProject extends ProjectMetadata {
  id: number;
  title: string;
  description: string;
  longDescription: string;
  imageUrl: string;
  tags: string[];
  github: string;
  live?: string;
  role?: string;
  reversed?: boolean;
}

export const featuredProjects: FeaturedProject[] = [
  {
    id: 1,
    title: "ChestAI Diagnostics",
    description:
      "An educational chest X-ray analysis project exploring disease classification through a machine learning service and web interface.",
    longDescription:
      "The repository documents a PyTorch and FastAPI pipeline with a React/Vite frontend. Model evaluation and personal responsibilities have not yet been independently verified.",
    imageUrl: "/Chest X ray Diagnosis system.png",
    tags: ["PyTorch", "Python", "FastAPI", "React", "Research AI"],
    github: "https://github.com/vranasinghe/ChestAI_Diagnostics.git",
    live: "https://chest-ai-diagnostics.vercel.app",
    caseStudyStatus: "draft",
    projectType: "team",
    evidence: [{ url: "https://github.com/vranasinghe/ChestAI_Diagnostics", supports: "Documented architecture; execution and personal role unverified" }],
    reversed: false,
  },
  {
    id: 2,
    title: "Aura Space - Modern Real Estate Platform",
    description:
      "A premium, modern real estate marketplace platform built with React, Vite, Tailwind CSS, and a Supabase (PostgreSQL) backend.",
    longDescription:
      "Designed around property discovery and listing management. Authentication, database policies and deployment behavior still require source verification.",
    imageUrl: "/Real State Application.png",
    tags: ["React", "Vite", "Tailwind CSS", "Supabase", "PostgreSQL", "Property Listings"],
    github: "https://github.com/vranasinghe/Real-state-project.git",
    live: "https://real-state-project-gamma.vercel.app",
    reversed: true,
  },
  {
    id: 3,
    title: "Bright Future - Student Awards Voting Platform",
    projectType: "team",
    description:
      "A full-stack student awards voting platform with events, nominees, dashboards, notifications, and results reports.",
    longDescription:
      "Built with Spring Boot backend API and React/Vite UI frontend. Implements role-based dashboard access, automated notification triggers, student registration, and award voting workflows.",
    imageUrl: "/Bright Vote.png",
    tags: ["Spring Boot", "React", "Vite", "Java", "H2 Database", "REST APIs", "Docker"],
    github: "https://github.com/vranasinghe/web-voting-system",
    live: "https://web-voting-system.vercel.app/",
    reversed: false,
  },
  {
    id: 4,
    title: "Poth Library App",
    description: "A reading and book marketplace application for Sri Lanka.",
    longDescription: "Repository access and individual contribution details are not yet available for verification.",
    tags: ["React Native", "Expo", "Node.js", "MongoDB"],
    github: "https://github.com/vranasinghe",
    live: "https://poth-collective-frontend.vercel.app/",
    imageUrl: "/Libaray App.png",
    caseStudyStatus: "draft",
    reversed: true,
  },
];

// ─── MINOR PROJECTS ───────────────────────────────────────
export interface MinorProject extends ProjectMetadata {
  title: string;
  description: string;
  tags: string[];
  category: "AI / ML" | "Data & BI" | "Full-Stack Web" | "Mobile App" | "Design";
  categoryLabel?: string;
  statusLabel?: string;
  github?: string;
  live?: string;
  imageUrl?: string;
}

export const minorProjects: MinorProject[] = [
  {
    title: "CyberSentinel AI : Multi-Agent Cybersecurity Platform",
    description: "An evidence-driven multi-agent cybersecurity platform that coordinates threat detection, log analysis, risk assessment, human-approved simulated responses and automated incident reporting through persistent LangGraph workflows.",
    tags: ["Python", "LangGraph", "FastAPI", "Next.js", "TypeScript", "PostgreSQL", "Docker", "GitHub Actions"],
    category: "AI / ML",
    categoryLabel: "Agentic AI · Cybersecurity",
    statusLabel: "Active Development | 2026",
    developmentStatus: "in-development",
    github: "https://github.com/vranasinghe/CyberSentinel-AI",
    demoVideo: "https://youtu.be/EYDuKKZtfHc",
    imageUrl: "/cybersentinel-ai.png",
  },
  {
    title: "Multi-Tenant AI Customer Support Platform with RAG",
    description: "A multi-tenant SaaS platform for creating customized AI support chatbots from business knowledge sources. It features document and website ingestion, hybrid search, real-time response streaming, and embeddable chat widgets with tenant isolation.",
    tags: ["Next.js", "TypeScript", "FastAPI", "Python", "PostgreSQL", "pgvector", "Redis", "Celery", "Docker", "RAG"],
    category: "AI / ML",
    categoryLabel: "AI Engineering · Full-Stack Development",
    statusLabel: "Active Development | 2026",
    developmentStatus: "in-development",
    github: "https://github.com/vranasinghe/Multi-Tenant-AI-Customer-Support-Platform-with-RAG.git",
    demoVideo: "https://youtu.be/UW0GiOQAywc",
    imageUrl: "/ai-support-platform.png",
  },
  {
    title: "RetailOps AI - Retail Forecasting & MLOps Platform",
    description:
      "An end-to-end retail intelligence platform combining demand forecasting, inventory decision support, automated ML pipelines and model lifecycle management.",
    tags: ["Python", "LightGBM", "XGBoost", "MLflow", "Prefect", "FastAPI", "Next.js", "Docker"],
    category: "AI / ML",
    statusLabel: "Active Development | 2026",
    developmentStatus: "in-development",
    github: "https://github.com/vranasinghe/RetailOps",
    demoVideo: "https://youtu.be/eIvd9a2Jf7M",
    imageUrl: "/retailops-ai.jpg",
  },
  {
    title: "EduRisk Analytics - Student Performance & Statistical Modelling",
    description:
      "An interactive R Shiny academic analytics application built on synthetic student exam records for exploratory analysis, statistical hypothesis testing, mark prediction, failure risk modelling, and Bayesian analysis.",
    tags: ["R", "Shiny", "Stan", "ggplot2", "Statistical Modelling", "Bayesian Analysis"],
    category: "Data & BI",
    github: "https://github.com/vranasinghe/EduRisk-Analytics",
    demoVideo: "https://youtu.be/n38s4ypf9qI",
    imageUrl: "/edurisk-analytics.jpg",
  },
  {
    title: "DengueRisk - Outbreak Prediction Model",
    description:
      "Predictive model for dengue outbreak risk using geospatial data, weather patterns, and historical case records to identify high-risk transmission zones.",
    tags: ["Python", "Scikit-learn", "GeoPandas", "Folium", "Machine Learning", "Spatial Data Science"],
    category: "AI / ML",
    github: "https://github.com/vranasinghe/Dengue-Outbreak-Prediction-Model",
    sourceStatus: "unavailable",
    linksCheckedAt: "2026-11-25",
    live: "https://macromaster101.github.io/DengueRisk/dashboard/",
    imageUrl: "/Dengu Risk.png",
  },
  {
    title: "CommerceLens - E-Commerce Data Intelligence",
    description:
      "An e-commerce analytics project organized around Olist marketplace data, Python, SQL, SSIS and Power BI. Pipeline execution, evaluation and individual contributions remain to be verified.",
    tags: ["Python", "Pandas", "SQL Server", "SSIS", "Power BI", "DAX", "Data Warehousing", "ETL"],
    category: "Data & BI",
    github: "https://github.com/vranasinghe/Commerce_Lense",
    demoVideo: "https://www.youtube.com/watch?v=fqMp3b7j_TQ",
    sourceStatus: "unavailable",
    linksCheckedAt: "2026-11-25",
    imageUrl: "/CommerceLens.webp",
  },
  {
    title: "CarTrader - Premium Car Marketplace",
    description:
      "A modern car buying & selling marketplace platform utilizing a glassmorphic interface, client-side localStorage database simulation, and a full-stack Java Servlet backend.",
    tags: ["Java Servlets", "JavaServer Pages (JSP)", "Vanilla CSS", "ES6 JavaScript", "HTML5", "Apache Tomcat"],
    category: "Full-Stack Web",
    github: "https://github.com/vranasinghe/Second-Hand-Car-Sales-and-Purchase-Platform-",
    live: "https://vranasinghe.github.io/Second-Hand-Car-Sales-and-Purchase-Platform-/",
    imageUrl: "/Car Trader.png",
  },
  {
    title: "Tide & Trail - Travel Collective",
    description:
      "A responsive travel website design concept for hosted small-group adventures. An airplane-window hero and boarding-pass cards lead into destination previews, host storytelling, day-by-day itineraries, FAQs, and a booking enquiry form.",
    tags: ["UI/UX Design", "Responsive Web Design", "Interaction Design", "Travel & Hospitality"],
    category: "Design",
    developmentStatus: "prototype",
    linksCheckedAt: "2026-12-13",
    live: "https://next-site-x9tw.vercel.app/",
    imageUrl: "/tide-and-trail-travel-mockup.png",
  },
  {
    title: "Fruvella - Interactive Beverage Design",
    description:
      "An interactive beverage brand design study featuring a real-time 3D cup, four flavour-driven colour themes, ingredient storytelling, size and quantity controls, and a demo cart. Bold typography and playful product imagery carry the experience across desktop and mobile.",
    tags: ["UI/UX Design", "Three.js", "Lenis", "Responsive Web Design"],
    category: "Design",
    developmentStatus: "prototype",
    linksCheckedAt: "2026-12-13",
    live: "https://fruvella-ui-design-02.vercel.app/",
    imageUrl: "/fruvella-beverage-design-mockup.png",
  },
  {
    title: "Zedian - Responsive UI/UX Portfolio V2",
    description:
      "A premium, dark-themed personal portfolio design featuring sleek layout grids, clean typography, interactive components, and smooth scroll transitions.",
    tags: ["React", "Next.js", "Tailwind CSS", "Framer Motion", "UI/UX Design"],
    category: "Design",
    github: "https://github.com/vranasinghe/portfolio-v2",
    sourceStatus: "unavailable",
    linksCheckedAt: "2026-11-25",
    live: "https://portfolio-v2-lac-eight.vercel.app/",
    imageUrl: "/UI UX Portfolio.png",
  },
  {
    title: "Expense Tracker App",
    description:
      "A local-first expense and budget tracking application designed to help users manage their daily finances, monitor spending, set category-based budgets, and understand financial patterns through interactive analytics.",
    tags: ["React Native", "Expo SDK 54", "TypeScript", "Zustand", "Expo Router", "Async Storage"],
    category: "Mobile App",
    github: "https://github.com/vranasinghe/Expense_Tracking_Mobile_App.git",
    demoVideo: "https://youtube.com/shorts/Apv60kv37M8",
    imageUrl: "/Expense Trackin app.png",
  },
  {
    title: "E-Commerce Web System",
    description:
      "AURA is a fashion e-commerce project combining a web storefront and service backend. Shopping-assistant and virtual try-on workflows require further verification before being presented as working features.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Express", "PostgreSQL", "Prisma", "FastAPI", "Gemini"],
    category: "Full-Stack Web",
    github: "https://github.com/vranasinghe/E-Commerce-web-system",
    live: "https://e-commerce-web-system.vercel.app/",
    imageUrl: "/E-Commerce Web System.webp",
  },
  {
    title: "Dateza - Real-Time Social & Chat Platform",
    description:
      "A full-stack real-time social and dating platform with instant messaging, swipe-based matching, user profiles, stories, online status, and notifications. Socket.IO powers the live chat, Zustand manages state, and the interface runs on both web and mobile.",
    tags: ["React Native", "Expo Router", "Node.js", "Express.js", "Socket.IO", "PostgreSQL", "Zustand", "NativeWind"],
    category: "Mobile App",
    github: "https://github.com/vranasinghe/Real-Time-Chat-App",
    live: "https://real-time-chat-app-mobile-nu.vercel.app/",
    imageUrl: "/Dateza.webp",
  },
];

// ─── EXPERIENCE ───────────────────────────────────────────
export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  type: "seeking" | "education" | "work";
  description: string;
  bullets: string[];
  tags: string[];
}

export const experience: ExperienceItem[] = [
  {
    role: "Data Science / AI Intern",
    company: "Open to Opportunities",
    period: "Seeking · 2026",
    type: "seeking",
    description:
      "Looking for my first internship where I can contribute to a real engineering team. I've shipped 11+ end-to-end projects spanning web, mobile, and ML — ready from day one.",
    bullets: [
      "Project-tested skills across web, mobile, and ML domains",
      "Strong foundation in CNNs, NLP, and statistical modeling",
      "Comfortable with full-stack development (React, Node, Python)",
    ],
    tags: ["Data Science", "Machine Learning", "Full-Stack", "Remote-friendly"],
  },
];

// ─── EDUCATION ────────────────────────────────────────────
export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  description: string;
  tags: string[];
  /** School or university crest in /public, shown under the years. Optional. */
  logo?: string;
}

export const education: EducationItem[] = [
  {
    degree: "B.Sc. (Hons) in Information Technology",
    institution: "Sri Lanka Institute of Information Technology (SLIIT)",
    period: "2024 — Present",
    description:
      "Specializing in Artificial Intelligence & Data Science. Relevant coursework: OOP, Data Structures & Algorithms, Database Management, Software Engineering, Machine Learning Fundamentals, and Web Technologies.",
    tags: ["Data Science Specialization"],
    logo: "/sliit-logo.png",
  },
  {
    degree: "G.C.E. Advanced Level (A/L) - Physical Science Stream",
    institution: "Ananda College – Colombo 10",
    period: "2019 — 2022",
    description: "Combined Mathematics, Physics, and Chemistry stream.",
    tags: ["Combined Maths", "Physics", "Chemistry"],
    logo: "/ananda-college-crest.png",
  },
  {
    degree: "G.C.E. Ordinary Level (O/L)",
    institution: "Dharmapala Vidyalaya - Pannipitiya",
    period: "2017 — 2018",
    description: "Secondary school education including core subjects such as Mathematics, Science, and English.",
    logo: "/dharmapala-vidyalaya-crest.svg",
    tags: ["Mathematics", "Science", "English"],
  },
];

// ─── CERTIFICATIONS ───────────────────────────────────────
export interface Certification {
  title: string;
  link?: string;
  image?: string;
}

export const certifications: Certification[] = [
  {
    title: "Google AI Essentials",
    link: "https://coursera.org/verify/specialization/BUR24UZYUQWC",
    image: "/google-ai-essentials-certificate.jpg",
  },
  {
    title: "Generative AI for Everyone",
    link: "https://coursera.org/verify/FNBNBNCG0SL8",
    // The file names are swapped on disk: frontend-certificate.jpg.jpg is the
    // DeepLearning.AI "Generative AI for Everyone" certificate, and
    // genai-certificate.jpg.jpg is the Meta "Introduction to Front-End Development" one.
    image: "/frontend-certificate.jpg.jpg",
  },
  {
    title: "Introduction to Front-End Development",
    link: "https://coursera.org/verify/GV4S2WMWT1BU",
    image: "/genai-certificate.jpg.jpg",
  },
  {
    title: "Supervised Machine Learning: Regression and Classification",
    link: "https://coursera.org/verify/Z4G0EEWHYWDS",
    image: "/cetificate.jpg",
  },
];

// ── Achievements (competitions, hackathons, awards) ─────────────────────────
// The Achievements section and its nav link only appear once this list has at
// least one entry. Put certificate images in /public and reference them as "/file.jpg".
export interface Achievement {
  /** Competition or event name, e.g. "SLIIT CodeFest 2025" */
  title: string;
  /** Who ran it, e.g. "SLIIT FCSC" */
  organizer: string;
  /** Month and year, e.g. "Aug 2025" (optional: hidden when left out) */
  date?: string;
  /** Placing or outcome, e.g. "Winner", "1st Runner-up", "Finalist", "Participant" */
  result: string;
  /** Team name and/or size, e.g. "Team Nova · 4 members" */
  team?: string;
  /** One or two sentences on what you built or solved */
  description: string;
  /** Certificate image path in /public, e.g. "/codefest-2025.jpg" */
  certificate?: string;
  /** Optional links: GitHub, demo, competition page */
  links?: { label: string; url: string }[];
}

export const achievements: Achievement[] = [
  {
    title: "NASA Space Apps Challenge 2026",
    organizer: "NASA",
    date: "Nov 2026",
    result: "Galactic Problem Solver",
    description:
      "Took part in NASA's international Space Apps hackathon (November 14–15, 2026) and earned the Galactic Problem Solver certificate for outstanding participation and efforts to address challenges we face on Earth and in space.",
    certificate: "/nasa-space-apps-2026.jpg",
  },
  {
    title: "TensorForge 2.0",
    organizer: "IEEE Computer Society Student Branch Chapter, General Sir John Kotelawala Defence University",
    date: "Oct 2026",
    result: "Outstanding Performance",
    team: "Team Ascension",
    description:
      "Inter-university AI Engineering and MLOps Buildathon. Recognised for dedication, creativity, technical contribution and commitment throughout Phase 2 – MVP Development.",
    certificate: "/tensorforge-2-certificate.jpg",
  },
  // {
  //   title: "Competition name",
  //   organizer: "Organiser",
  //   date: "Mon YYYY",
  //   result: "Finalist",
  //   team: "Team name · 4 members",
  //   description: "What you built or solved.",
  //   certificate: "/competition-certificate.jpg",
  //   links: [{ label: "GitHub", url: "https://github.com/..." }],
  // },
];

// Site content. Edit this file to update projects, skills, and experience;
// App.jsx only handles layout.
import {
  SiPython,
  SiJavascript,
  SiTypescript,
  SiCplusplus,
  SiC,
  SiDotnet,
  SiR,
  SiMysql,
  SiSqlite,
  SiHtml5,
  SiReact,
  SiNextdotjs,
  SiNodedotjs,
  SiExpress,
  SiFastapi,
  SiTailwindcss,
  SiPostgresql,
  SiMongodb,
  SiPrisma,
  SiGit,
  SiGithub,
  SiVercel,
  SiRust,
  SiStreamlit,
  SiQiskit,
  SiJupyter,
} from "react-icons/si"
import {
  FiZap,
  FiClipboard,
  FiCpu,
  FiCode,
  FiSearch,
  FiCheckCircle,
  FiBookOpen,
} from "react-icons/fi"

export const HERO_WORDS = ["BUILDER", "PROGRAMMER", "DEVELOPER", "ENGINEER", "CREATOR"]
export const RESUME_PATH = "/resume.pdf"
export const GITHUB_URL = "https://github.com/Utopias187"
export const LINKEDIN_URL = "https://www.linkedin.com/in/francisco-jaimes-56431a238/"
export const EMAIL = "itzchoas@gmail.com"

export const navItems = [
  ["Projects", "#projects"],
  ["Expertise", "#expertise"],
  ["Skills", "#skills"],
  ["Persona", "#about"],
  ["Experience", "#education"],
  ["Contact", "#contact"],
]

export const heroOrbitTools = [
  { name: "React", icon: SiReact, position: "left-1/2 top-[2%] -translate-x-1/2", color: "text-cyan-400" },
  { name: "Python", icon: SiPython, position: "right-[8%] top-[55%]", color: "text-blue-400" },
  { name: "C# / .NET", icon: SiDotnet, position: "left-[6%] top-[38%]", color: "text-violet-400" },
  { name: "Node.js", icon: SiNodedotjs, position: "left-[7%] bottom-[22%]", color: "text-green-400" },
  { name: "Git", icon: SiGit, position: "left-1/2 bottom-[2%] -translate-x-1/2", color: "text-orange-400" },
  { name: "Rust", icon: SiRust, position: "right-[22%] bottom-[16%]", color: "text-orange-400" },
  { name: "TypeScript", icon: SiTypescript, position: "right-[5%] top-[30%]", color: "text-blue-400" },
]

export const skillCategories = {
  foundations: {
    label: "Foundations",
    title: "Programming Foundations",
    description:
      "Core concepts that underpin everything — applied across problem-solving, development, and system design.",
    skills: [
      "Object-Oriented Programming",
      "Data Structures",
      "Algorithms",
      "Complexity Analysis",
      "Linear Algebra",
      "Probability & Statistics",
      "Numerical Methods",
      "Computer Organization",
    ],
  },
  security: {
    label: "Security",
    title: "Security Engineering",
    description:
      "Defensive engineering practices from building a Windows endpoint-security platform end to end.",
    skills: [
      "Malware Detection",
      "Static PE Analysis",
      "Explainable Risk Scoring",
      "Code Signing (ECDSA P-256)",
      "Tamper-Evident Telemetry",
      "Anti-Rollback Updates",
      "Windows Services & ACLs",
      "ETW Behavioral Telemetry",
      "SBOMs & Signed Releases",
      "Threat Modeling",
    ],
  },
  languages: {
    label: "Languages",
    title: "Languages & Frameworks",
    description:
      "Languages and frameworks used across systems work, data, backend logic, and frontend interfaces.",
    skills: [
      { name: "C# / .NET", icon: SiDotnet, color: "text-violet-400" },
      { name: "Python", icon: SiPython, color: "text-blue-400" },
      { name: "Rust", icon: SiRust, color: "text-orange-400" },
      { name: "JavaScript", icon: SiJavascript, color: "text-yellow-400" },
      { name: "TypeScript", icon: SiTypescript, color: "text-blue-500" },
      { name: "C", icon: SiC, color: "text-blue-300" },
      { name: "C++", icon: SiCplusplus, color: "text-blue-400" },
      { name: "R", icon: SiR, color: "text-sky-400" },
      { name: "SQL", icon: SiMysql, color: "text-cyan-300" },
      { name: "HTML / CSS", icon: SiHtml5, color: "text-orange-400" },
      { name: "React", icon: SiReact, color: "text-cyan-400" },
      { name: "Next.js", icon: SiNextdotjs, color: "text-white" },
      { name: "Node.js", icon: SiNodedotjs, color: "text-green-400" },
      { name: "Express.js", icon: SiExpress, color: "text-zinc-300" },
      { name: "FastAPI", icon: SiFastapi, color: "text-emerald-400" },
      { name: "TailwindCSS", icon: SiTailwindcss, color: "text-cyan-400" },
      { name: "SQLite", icon: SiSqlite, color: "text-sky-300" },
      { name: "PostgreSQL", icon: SiPostgresql, color: "text-blue-400" },
      { name: "MongoDB", icon: SiMongodb, color: "text-green-400" },
      { name: "Prisma ORM", icon: SiPrisma, color: "text-zinc-200" },
    ],
  },
  ai: {
    label: "AI / Quantum",
    title: "AI, ML & Quantum",
    description:
      "Tools and concepts I use for AI-focused projects, data processing, optimization, and intelligent applications.",
    skills: [
      "Machine Learning",
      "NLP (spaCy)",
      "Quantum Optimization (QAOA)",
      "Qiskit",
      "Streamlit",
      "Data Processing",
      "Model Evaluation",
      "Prompt Engineering",
      "AI-Assisted Development",
    ],
  },
  tools: {
    label: "Tools",
    title: "Developer Tools",
    description:
      "Tools and frameworks I use to design, build, test, deploy, and maintain software projects.",
    skills: [
      { name: "Git", icon: SiGit, color: "text-orange-500" },
      { name: "GitHub", icon: SiGithub, color: "text-zinc-200" },
      { name: "Vercel", icon: SiVercel, color: "text-white" },
      { name: ".NET CLI", icon: SiDotnet, color: "text-violet-400" },
      { name: "Jupyter", icon: SiJupyter, color: "text-orange-400" },
      { name: "Qiskit", icon: SiQiskit, color: "text-violet-300" },
      { name: "Next.js", icon: SiNextdotjs, color: "text-white" },
      { name: "React", icon: SiReact, color: "text-cyan-400" },
      { name: "Node.js", icon: SiNodedotjs, color: "text-green-400" },
      { name: "FastAPI", icon: SiFastapi, color: "text-emerald-400" },
      { name: "Streamlit", icon: SiStreamlit, color: "text-red-400" },
      { name: "SQLite", icon: SiSqlite, color: "text-sky-300" },
      { name: "MongoDB", icon: SiMongodb, color: "text-green-400" },
    ],
  },
}

export const expertiseTools = [
  { name: "React", position: "left-[58%] top-[17%]", accent: "border-cyan-500/50 text-cyan-300" },
  { name: "Python", position: "left-[60%] top-[72%]", accent: "border-blue-500/50 text-blue-300" },
  { name: "Git", position: "left-[23%] top-[72%]", accent: "border-orange-500/50 text-orange-300" },
  { name: "C# / .NET", position: "left-[44%] top-[33%]", accent: "border-violet-500/50 text-violet-300" },
  { name: "MongoDB", position: "left-[18%] top-[38%]", accent: "border-green-500/50 text-green-300" },
  { name: "FastAPI", position: "left-[24%] top-[25%]", accent: "border-emerald-500/50 text-emerald-300" },
  { name: "GitHub", position: "left-[72%] top-[30%]", accent: "border-zinc-500/50 text-zinc-200" },
  { name: "Node.js", position: "left-[74%] top-[45%]", accent: "border-green-500/50 text-green-300" },
  { name: "Express", position: "left-[37%] top-[47%]", accent: "border-zinc-500/50 text-zinc-300" },
  { name: "JavaScript", position: "left-[39%] top-[62%]", accent: "border-yellow-500/50 text-yellow-300" },
  { name: "Rust", position: "left-[61%] top-[28%]", accent: "border-orange-500/50 text-orange-300" },
  { name: "Tailwind", position: "left-[66%] top-[40%]", accent: "border-cyan-500/50 text-cyan-300" },
  { name: "Vercel", position: "left-[30%] top-[18%]", accent: "border-zinc-500/50 text-zinc-300" },
  { name: "SQL / SQLite", position: "left-[36%] top-[56%]", accent: "border-blue-500/50 text-blue-300" },
  { name: "C / C++", position: "left-[27%] top-[58%]", accent: "border-indigo-500/50 text-indigo-300" },
  { name: "Qiskit", position: "left-[47%] top-[78%]", accent: "border-violet-500/50 text-violet-300" },
  { name: "AI Tools", position: "left-[58%] top-[61%]", accent: "border-red-500/50 text-red-300" },
]

// The first project with `featured: true` is shown as a full-width card.
export const projects = [
  {
    title: "UtoAegis",
    featured: true,
    status: "Active · 20 milestones",
    description:
      "A Windows endpoint-security platform built in C# on .NET 10: local malware detection, file integrity checks, real-time monitoring, and reversible quarantine.",
    scope:
      "Built milestone by milestone, from a SHA-256 file scanner to a supervised Windows service with signed, rollback-protected threat updates, tamper-evident telemetry, static PE analysis with explainable risk scoring, ETW behavioral detection, and an operator console. The source is private; the showcase repo documents the architecture.",
    highlights: [
      "Streaming hash + byte-signature detection",
      "ECDSA P-256 signed threat bundles",
      "Explainable PE risk scoring",
      "Signed releases with SBOMs",
    ],
    tech: ["C#", ".NET 10", "SQLite", "Windows Services", "ETW", "Next.js"],
    links: [
      { label: "Website", href: "https://uto-aegis.vercel.app" },
      { label: "Showcase", href: "https://github.com/Utopias187/UtoAegis-Showcase" },
    ],
  },
  {
    title: "Quantum Portfolio Optimizer",
    description:
      "Solves a small portfolio-selection problem with QAOA and compares the result against a classical brute-force baseline.",
    scope:
      "Builds a QUBO from asset return and risk data, runs it through Qiskit's QAOA, and checks the quantum answer against an exhaustive classical search.",
    tech: ["Python", "Qiskit", "QAOA", "Jupyter"],
    links: [{ label: "Code", href: "https://github.com/Utopias187/Quantum-portfolio-optimizer" }],
  },
  {
    title: "PII Redaction - Redactify",
    description:
      "Local-only PII redaction tool using regex and spaCy NER, with layout-preserving PDF redaction.",
    scope:
      "Designed to detect and redact sensitive information from documents while keeping processing local and privacy-focused.",
    tech: ["Python", "FastAPI", "Streamlit", "NLP"],
    links: [{ label: "Code", href: "https://github.com/Utopias187/PII-Redaction-Redactify" }],
  },
  {
    title: "File Hash Scanner",
    description:
      "Rust CLI that scans files and folders, computes SHA-256, SHA-1, and MD5 hashes, and checks them against known signatures.",
    scope:
      "Focused on file integrity, hash verification, and basic security scanning through a lightweight CLI workflow.",
    tech: ["Rust", "Cybersecurity", "Hashing"],
    links: [{ label: "Code", href: "https://github.com/Utopias187/File_hash_scanner" }],
  },
  {
    title: "NetCapRisk",
    description:
      "Python CLI tool that models network throughput, detects bottlenecks, and flags low-headroom risk points as traffic scales.",
    scope:
      "Built to help identify capacity issues, traffic limits, and infrastructure risk points through command-line analysis.",
    tech: ["Python", "Networking", "CLI"],
    links: [{ label: "Code", href: "https://github.com/Utopias187/NetCapRisk" }],
  },
  {
    title: "E-commerce Website",
    description:
      "Full-stack e-commerce platform with authentication, product management, Stripe checkout, and admin features.",
    scope:
      "Created as a full-stack shopping platform with user flows, backend routes, database storage, and admin features.",
    tech: ["React", "Node", "Express", "MongoDB", "Stripe"],
    links: [{ label: "Code", href: "https://github.com/Utopias187/E-commerce-Website-project" }],
  },
  {
    title: "Task Management System",
    description:
      "Command-line task manager written in C with a modular design that separates CLI handling, storage, and task logic.",
    scope:
      "Initializes a task database file, then adds and lists tasks, built with a Makefile.",
    tech: ["C", "CLI", "Make"],
    links: [{ label: "Code", href: "https://github.com/Utopias187/task-management-system" }],
  },
]

export const stats = [
  { value: "18", label: "Public GitHub Repositories" },
  { value: "7", label: "Featured Projects" },
  { value: "20", label: "UtoAegis Milestones" },
  { value: "TTU", label: "Computer Science" },
]

export const education = [
  {
    year: "2021 – 2026",
    school: "Texas Tech University",
    degree: "Bachelor of Science",
    field: "Computer Science",
    detail: "Minor in Mathematics",
    location: "Lubbock, Texas",
    image: "/ttu-campus.jpg",
  },
]

export const work = [
  {
    date: "Oct 2026 – Present",
    role: "Creator & Security Engineer",
    company: "UtoAegis (independent project)",
    location: "Houston, Texas",
    description:
      "Designing and building a Windows endpoint-security platform in C#/.NET 10, from detection engines and a supervised service to signed updates, release engineering, and a product website.",
    tags: ["C# / .NET", "Security Engineering", "Windows", "Release Engineering"],
  },
  {
    date: "Jun 2024 – Jul 2024",
    role: "Marketing & Content Creation Intern",
    company: "LokaLingo",
    location: "Tokyo, Japan",
    description:
      "Created and curated social media content, assisted with content strategy, blog posts, newsletters, and audience research.",
    tags: ["Content Strategy", "Marketing", "Research", "Communication"],
  },
  {
    date: "Oct 2023 – Feb 2024",
    role: "Student Services",
    company: "Texas Tech Hospitality",
    location: "Lubbock, Texas",
    description:
      "Delivered customer service in a fast-paced environment while resolving guest issues, maintaining service quality, and supporting health and safety procedures.",
    tags: ["Customer Service", "Operations", "Communication", "Teamwork"],
  },
]

export const workflow = [
  { label: "Idea", icon: FiZap, color: "text-yellow-400", border: "border-yellow-500/40", bg: "bg-yellow-500/10" },
  { label: "Plan", icon: FiClipboard, color: "text-orange-400", border: "border-orange-500/40", bg: "bg-orange-500/10" },
  { label: "AI Help", icon: FiCpu, color: "text-purple-400", border: "border-purple-500/40", bg: "bg-purple-500/10" },
  { label: "Code", icon: FiCode, color: "text-cyan-400", border: "border-cyan-500/40", bg: "bg-cyan-500/10" },
  { label: "Review", icon: FiSearch, color: "text-pink-400", border: "border-pink-500/40", bg: "bg-pink-500/10" },
  { label: "Test", icon: FiCheckCircle, color: "text-red-400", border: "border-red-500/40", bg: "bg-red-500/10" },
  { label: "Learn", icon: FiBookOpen, color: "text-zinc-300", border: "border-zinc-600/60", bg: "bg-zinc-800/40" },
]

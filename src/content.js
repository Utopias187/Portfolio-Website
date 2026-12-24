// Site content. Edit this file to update the text; App.jsx only handles layout.

export const site = {
  name: "Francisco Jaimes",
  role: "Software engineer",
  location: "Houston, Texas",
  email: "frjaimes187@gmail.com",
  github: "https://github.com/Utopias187",
  linkedin: "https://www.linkedin.com/in/frjaimes/",
  resume: "/resume.pdf",
  updated: "December 2026",
}

export const intro = [
  "I'm a software engineer in Houston. I finished my computer science degree, with a minor in math, at Texas Tech in 2026.",
  "Most of my time right now goes into UtoAegis, an endpoint-security product for Windows that I'm writing in C# on .NET 10. I also built and launched UtoFinance, a budgeting app that does its math in Rust. Before that I built smaller things: an online store, a PII redactor, a file hash scanner in Rust, a network capacity model, and a QAOA experiment in Qiskit.",
  "I'm looking for software and security engineering roles anywhere in the US, or remote.",
]

export const navItems = [
  ["About", "#about"],
  ["Work", "#work"],
  ["Skills", "#skills"],
  ["Experience", "#experience"],
  ["Contact", "#contact"],
]

export const stats = [
  ["8", "projects on this page"],
  ["180+", "automated tests in UtoFinance"],
  ["450+", "automated tests in UtoAegis"],
  ["2026", "Texas Tech CS grad"],
]

export const about = {
  paragraphs: [
    "I like software that does one job well and can explain itself. Most of what I build sits somewhere between security, data, and the web: tools that scan, check, redact, or model something, with an interface that doesn't get in the way.",
    "At Texas Tech I picked up the foundations: data structures, algorithms, linear algebra, probability, numerical methods. Since then I've been learning the parts school skips, like release engineering, signing, and writing documentation someone else can follow.",
  ],
  quote: "Build clean, useful software with a real-world purpose.",
  focus: [
    ["Growth", "I learn the most by building real projects, debugging them, and then explaining how they work."],
    ["Focus", "Security tooling, full-stack systems, and AI utilities that people can actually use."],
    ["Craft", "Clean interfaces, careful backend logic, readable code, and projects that are easy to explain."],
  ],
  location: {
    city: "Houston, Texas",
    coords: "29.7604° N, 95.3698° W",
    zone: "Central Time · United States",
  },
}

// Newest first. `current: true` marks ongoing work; `highlights` adds a bullet list.
export const projects = [
  {
    title: "UtoFinance",
    date: "Dec 2026",
    summary: [
      "A budgeting and financial planning web app. It turns income, bills, savings goals and investments into one monthly plan, then lets you test what-if scenarios. It's live and free to try.",
    ],
    highlights: [
      "Calculation engine in Rust, compiled to WebAssembly, using exact decimal arithmetic instead of floating point",
      "Keeps your data on your own device and works offline, with optional cloud sync on PostgreSQL",
      "180+ automated tests run on every pull request, with accessibility checks on all 10 pages",
    ],
    tech: ["TypeScript", "React", "Next.js", "Rust", "WebAssembly", "PostgreSQL"],
    links: [
      { label: "Live app", href: "https://utofinance.vercel.app" },
      { label: "Code", href: "https://github.com/Utopias187/utofinance" },
    ],
  },
  {
    title: "UtoAegis",
    date: "Oct 2026 – now",
    current: true,
    summary: [
      "Endpoint security for Windows, built over 20 milestones. It hashes and signature-matches files without ever running them, quarantines what it finds, and only accepts threat updates that are signed and newer than what it already has.",
      "The current version's code is private, but two earlier milestones are public, with their tests. The showcase repo walks through the architecture, and the product site documents what it does and doesn't do.",
    ],
    highlights: [
      "Streaming SHA-256 hashing against a versioned SQLite reputation store, plus exact-byte signature matching",
      "Integrity-verified quarantine and restore, with a supervised Windows service that is observe-only by default",
      "ECDSA P-256 signed, rollback-protected threat updates, swapped in live without a restart",
      "Static PE analysis with explainable risk scores and opt-in ETW behavioral detection",
      "Tamper-evident telemetry chains and signed dual-architecture releases with CycloneDX SBOMs",
    ],
    tech: ["C#", ".NET 10", "SQLite", "Windows services", "ETW", "Next.js"],
    links: [
      { label: "Website", href: "https://uto-aegis.vercel.app" },
      { label: "Showcase", href: "https://github.com/Utopias187/UtoAegis-Showcase" },
      { label: "Risk scoring code", href: "https://github.com/Utopias187/UtoAegis-Explainable-Risk-Scoring" },
      { label: "Behavioral detection code", href: "https://github.com/Utopias187/UtoAegis-Behavioral-Detection" },
    ],
  },
  {
    title: "Quantum portfolio optimizer",
    date: "May 2026",
    summary: [
      "A small portfolio-selection problem written as a QUBO, solved with QAOA in Qiskit, and checked against a brute-force search.",
      "Builds the QUBO from sample asset returns and risk, runs it on Qiskit's simulator, and compares the quantum answer with the exact classical one.",
    ],
    tech: ["Python", "Qiskit", "QAOA", "Jupyter"],
    links: [{ label: "Code", href: "https://github.com/Utopias187/Quantum-portfolio-optimizer" }],
  },
  {
    title: "File hash scanner",
    date: "Apr 2026",
    summary: [
      "A Rust CLI that walks files and folders, computes SHA-256, SHA-1 and MD5, and matches them against a signature list.",
      "Handles missing files, bad input, and unsupported signature formats with clear errors instead of panics.",
    ],
    tech: ["Rust", "CLI", "Hashing"],
    links: [{ label: "Code", href: "https://github.com/Utopias187/File_hash_scanner" }],
  },
  {
    title: "Task manager",
    date: "Mar 2026",
    summary: [
      "A command-line task manager in C, split into separate CLI, storage and task modules. It initializes a task file, then adds and lists tasks.",
    ],
    tech: ["C", "Make", "CLI"],
    links: [{ label: "Code", href: "https://github.com/Utopias187/task-management-system" }],
  },
  {
    title: "NetCapRisk",
    date: "Feb 2026",
    summary: [
      "Models end-to-end network throughput and flags the links that run out of headroom as traffic grows.",
      "Takes command-line arguments, prints structured JSON for scripting, and is packaged as a reusable Python module.",
    ],
    tech: ["Python", "Networking", "CLI", "JSON"],
    links: [{ label: "Code", href: "https://github.com/Utopias187/NetCapRisk" }],
  },
  {
    title: "E-commerce store",
    date: "Feb 2026",
    summary: [
      "A full-stack store with accounts, product search, a cart, order history, an admin dashboard and Stripe checkout.",
      "The server works out every price itself and checks with Stripe before marking an order paid, so nobody can change what they owe from the browser. 62 automated tests cover the site and its documented API.",
    ],
    tech: ["JavaScript", "React", "Node.js", "Express", "MongoDB", "Stripe"],
    links: [{ label: "Code", href: "https://github.com/Utopias187/E-commerce-Website-project" }],
  },
  {
    title: "Redactify",
    date: "Jan 2026",
    summary: [
      "Finds and redacts personal information in documents using regex and spaCy NER, entirely on the local machine.",
      "PDF redaction keeps the original layout. There's a Streamlit interface for people and a FastAPI endpoint for scripts.",
    ],
    tech: ["Python", "spaCy", "FastAPI", "Streamlit"],
    links: [{ label: "Code", href: "https://github.com/Utopias187/PII-Redaction-Redactify" }],
  },
]

export const skills = [
  {
    group: "Security",
    items: [
      "Malware detection",
      "Static PE analysis",
      "Explainable risk scoring",
      "Code signing (ECDSA P-256)",
      "Tamper-evident telemetry",
      "Anti-rollback updates",
      "Windows services and ACLs",
      "ETW telemetry",
      "SBOMs and signed releases",
      "Threat modeling",
    ],
  },
  {
    group: "Languages",
    items: ["C#", "TypeScript", "JavaScript", "Python", "Rust", "C", "SQL", "PowerShell", "HTML / CSS"],
  },
  {
    group: "Frameworks",
    items: [".NET", "React", "Next.js", "Node.js", "Express", "FastAPI", "Streamlit", "Tailwind CSS"],
  },
  {
    group: "Data",
    items: ["SQLite", "PostgreSQL", "MongoDB"],
  },
  {
    group: "AI and quantum",
    items: ["AI coding tools", "NLP with spaCy", "QAOA", "Qiskit"],
  },
  {
    group: "Foundations",
    items: [
      "Object-oriented programming",
      "Data structures",
      "Algorithms",
      "Complexity analysis",
      "Linear algebra",
      "Probability and statistics",
      "Numerical methods",
      "Computer organization",
    ],
  },
  {
    group: "Tools",
    items: ["Git", "GitHub Actions", "Playwright", "Vitest", "MSTest", "Linux", "VS Code", "Jupyter", "Vercel"],
  },
]

export const education = {
  date: "2021 – 2026",
  degree: "B.S. Computer Science, minor in Mathematics",
  school: "Texas Tech University",
  place: "Lubbock, Texas",
  image: "/ttu-campus.jpg",
}

export const experience = [
  {
    date: "Oct 2026 – now",
    role: "Creator",
    org: "UtoAegis",
    place: "Independent, Houston",
    note: "Designing and building the product, its release process and its website.",
    tags: ["C# / .NET", "Security engineering", "Release engineering"],
  },
  {
    date: "Sep 2026 – now",
    role: "Warehouse associate",
    org: "PrimeFlight Aviation Services",
    place: "Houston, Texas",
    note: "Full-time, on-site role handling shipping, receiving, and material handling equipment.",
    tags: ["Shipping and receiving", "Material handling equipment"],
  },
  {
    date: "Jun – Jul 2024",
    role: "Marketing & content intern",
    org: "LokaLingo",
    place: "Tokyo, Japan",
    note: "Made social content, newsletters and blog posts, and helped with content strategy and audience research.",
    tags: ["Content strategy", "Research", "Communication"],
  },
  {
    date: "Oct 2023 – Feb 2024",
    role: "Student services",
    org: "Texas Tech Hospitality",
    place: "Lubbock, Texas",
    note: "Front-line guest service in a busy dining operation, plus regular health and safety checks.",
    tags: ["Customer service", "Operations", "Teamwork"],
  },
]

export const workflow = [
  ["Idea", "Start from a real problem, usually one I've hit myself."],
  ["Plan", "Sketch the design and its failure modes, often talking it through with AI tools."],
  ["Build", "Small, working steps that each leave the project usable."],
  ["Review", "Read the diff like someone else wrote it."],
  ["Test", "Cover the failure paths, not just the happy path."],
  ["Learn", "Write down what changed and why, then pick the next step."],
]

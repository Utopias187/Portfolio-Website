// Site content. Edit this file to update the text; App.jsx only handles layout.

export const site = {
  name: "Francisco Jaimes",
  role: "Software engineer",
  location: "Houston, Texas",
  email: "itzchoas@gmail.com",
  github: "https://github.com/Utopias187",
  linkedin: "https://www.linkedin.com/in/frjaimes/",
  resume: "/resume.pdf",
  updated: "December 2026",
}

export const intro = [
  "I'm a software engineer in Houston. I finished my computer science degree, with a minor in math, at Texas Tech in 2026.",
  "Most of my time right now goes into UtoAegis, an endpoint-security product for Windows that I'm writing in C# on .NET 10. Before that I built smaller things: a PII redactor, a file hash scanner in Rust, a network capacity model, and a QAOA experiment in Qiskit.",
  "I'm looking for software and security engineering roles in Texas or remote.",
]

export const navItems = [
  ["Work", "#work"],
  ["Experience", "#experience"],
  ["Skills", "#skills"],
  ["Contact", "#contact"],
]

// Newest first. `current: true` marks ongoing work.
export const projects = [
  {
    title: "UtoAegis",
    date: "Oct 2026 – now",
    current: true,
    summary: [
      "Endpoint security for Windows, built over 20 milestones. It hashes and signature-matches files without ever running them, quarantines what it finds, and only accepts threat updates that are signed and newer than what it already has.",
      "Later milestones added static PE analysis with risk scores that show their reasoning, opt-in ETW behavioral detection, tamper-evident telemetry, and signed releases with SBOMs. The code is private; the showcase repo walks through the architecture.",
    ],
    stack: "C# · .NET 10 · SQLite · Windows services",
    links: [
      { label: "Website", href: "https://uto-aegis.vercel.app" },
      { label: "Showcase", href: "https://github.com/Utopias187/UtoAegis-Showcase" },
    ],
  },
  {
    title: "Quantum portfolio optimizer",
    date: "May 2026",
    summary: [
      "A small portfolio-selection problem written as a QUBO, solved with QAOA in Qiskit, and checked against a brute-force search.",
    ],
    stack: "Python · Qiskit · Jupyter",
    links: [{ label: "Code", href: "https://github.com/Utopias187/Quantum-portfolio-optimizer" }],
  },
  {
    title: "File hash scanner",
    date: "Apr 2026",
    summary: [
      "A Rust CLI that walks files and folders, computes SHA-256, SHA-1 and MD5, and matches them against a signature list.",
    ],
    stack: "Rust",
    links: [{ label: "Code", href: "https://github.com/Utopias187/File_hash_scanner" }],
  },
  {
    title: "Task manager",
    date: "Mar 2026",
    summary: [
      "A command-line task manager in C, split into separate CLI, storage and task modules.",
    ],
    stack: "C · Make",
    links: [{ label: "Code", href: "https://github.com/Utopias187/task-management-system" }],
  },
  {
    title: "NetCapRisk",
    date: "Feb 2026",
    summary: [
      "Models end-to-end network throughput and flags the links that run out of headroom as traffic grows. Outputs JSON so it can be scripted.",
    ],
    stack: "Python",
    links: [{ label: "Code", href: "https://github.com/Utopias187/NetCapRisk" }],
  },
  {
    title: "E-commerce store",
    date: "Feb 2026",
    summary: ["A full-stack store with accounts, a cart, admin tools and Stripe checkout."],
    stack: "React · Node · Express · MongoDB · Stripe",
    links: [{ label: "Code", href: "https://github.com/Utopias187/E-commerce-Website-project" }],
  },
  {
    title: "Redactify",
    date: "Jan 2026",
    summary: [
      "Finds and redacts personal information in documents using regex and spaCy NER, entirely on the local machine. PDF redaction keeps the original layout.",
    ],
    stack: "Python · spaCy · FastAPI · Streamlit",
    links: [{ label: "Code", href: "https://github.com/Utopias187/PII-Redaction-Redactify" }],
  },
]

export const experience = [
  {
    date: "Oct 2026 – now",
    role: "Creator",
    org: "UtoAegis",
    place: "Independent, Houston",
    note: "Designing and building the product, its release process and its website.",
  },
  {
    date: "2021 – 2026",
    role: "B.S. Computer Science, minor in Mathematics",
    org: "Texas Tech University",
    place: "Lubbock",
  },
  {
    date: "Jun – Jul 2024",
    role: "Marketing & content intern",
    org: "LokaLingo",
    place: "Tokyo",
    note: "Made social content, newsletters and blog posts, and helped with audience research.",
  },
  {
    date: "Oct 2023 – Feb 2024",
    role: "Student services",
    org: "Texas Tech Hospitality",
    place: "Lubbock",
    note: "Front-line guest service and health and safety checks.",
  },
]

export const skills = [
  ["Languages", "C#, Python, Rust, C, C++, JavaScript, TypeScript, SQL"],
  ["Frameworks", ".NET, React, Next.js, Node and Express, FastAPI, Tailwind"],
  ["Data", "SQLite, PostgreSQL, MongoDB"],
  ["Security", "Malware detection, PE analysis, code signing, Windows services and ACLs, ETW"],
  ["Also", "Qiskit, spaCy, Git, Linux, Vercel"],
]

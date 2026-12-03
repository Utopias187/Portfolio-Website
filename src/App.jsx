import { useEffect, useState } from "react"
import { FiMail, FiGithub, FiLinkedin, FiBriefcase, FiArrowUpRight } from "react-icons/fi"
import {
  HERO_WORDS,
  RESUME_PATH,
  GITHUB_URL,
  LINKEDIN_URL,
  EMAIL,
  navItems,
  heroOrbitTools,
  skillCategories,
  expertiseTools,
  projects,
  stats,
  education,
  work,
  workflow,
} from "./content"

function SectionHeader({ eyebrow, title, description }) {
  return (
    <div className="text-center">
      <p className="text-sm uppercase tracking-[0.35em] text-red-400">
        {eyebrow}
      </p>

      <h2 className="mt-4 text-5xl font-bold tracking-tight md:text-7xl">
        {title}
      </h2>

      {description && (
        <p className="mx-auto mt-5 max-w-2xl text-zinc-400">{description}</p>
      )}
    </div>
  )
}

function ProjectLinks({ links }) {
  return (
    <div className="mt-6 flex flex-wrap gap-5 border-t border-zinc-800 pt-5">
      {links.map((link) => (
        <a
          key={link.href}
          href={link.href}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-1 text-sm font-medium text-zinc-300 transition hover:text-red-300"
        >
          {link.label}
          <FiArrowUpRight aria-hidden="true" />
        </a>
      ))}
    </div>
  )
}

function TechTags({ tech }) {
  return (
    <div className="mt-4 flex flex-wrap gap-2">
      {tech.map((item) => (
        <span
          key={item}
          className="rounded-full border border-zinc-800 bg-zinc-950 px-3 py-1 text-xs text-zinc-300"
        >
          {item}
        </span>
      ))}
    </div>
  )
}

function FeaturedProjectCard({ project }) {
  return (
    <article className="group overflow-hidden rounded-3xl border border-red-500/40 bg-zinc-900/90 shadow-[0_0_45px_rgba(220,38,38,0.16)] transition-all duration-300 hover:-translate-y-2 hover:border-red-500/70 lg:col-span-2">
      <div className="grid lg:grid-cols-[1.15fr_1fr]">
        <div className="p-8">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-red-600 px-4 py-1 text-xs font-semibold uppercase tracking-wide text-white">
              Featured
            </span>
            <span className="flex items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3 py-1 font-mono text-xs text-emerald-300">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              {project.status}
            </span>
          </div>

          <h3 className="mt-6 text-4xl font-bold tracking-tight">{project.title}</h3>

          <p className="mt-4 text-lg leading-8 text-zinc-300">{project.description}</p>

          <p className="mt-4 leading-7 text-zinc-400">{project.scope}</p>

          <TechTags tech={project.tech} />
          <ProjectLinks links={project.links} />
        </div>

        <div className="relative border-t border-zinc-800 bg-zinc-950/80 p-8 lg:border-l lg:border-t-0">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(220,38,38,0.22),transparent_55%)]" />

          <div className="relative font-mono text-sm">
            <div className="flex gap-2">
              <span className="h-3 w-3 rounded-full bg-red-500/70" />
              <span className="h-3 w-3 rounded-full bg-yellow-500/70" />
              <span className="h-3 w-3 rounded-full bg-green-500/70" />
            </div>

            <p className="mt-6 text-zinc-500">$ utoaegis --highlights</p>

            <ul className="mt-4 space-y-3">
              {project.highlights.map((item) => (
                <li key={item} className="flex gap-3 text-zinc-300">
                  <span className="text-red-400">▸</span>
                  {item}
                </li>
              ))}
            </ul>

            <p className="mt-6 text-zinc-500">
              <span className="text-emerald-400">✓</span> observe-only by default · never executes scanned files
            </p>
          </div>
        </div>
      </div>
    </article>
  )
}

function ProjectCard({ project }) {
  return (
    <article className="group overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900/90 shadow-2xl transition-all duration-300 hover:-translate-y-2 hover:border-red-500/70 hover:shadow-[0_0_35px_rgba(220,38,38,0.18)]">
      <div className="relative h-40 overflow-hidden bg-zinc-950 md:h-48">
        <div className="flex h-full items-center justify-center bg-[radial-gradient(circle_at_center,rgba(220,38,38,0.28),transparent_40%)]">
          <p className="px-6 text-center text-3xl font-bold text-zinc-700 transition duration-500 group-hover:text-zinc-500">
            {project.title}
          </p>
        </div>

        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/30 to-transparent" />
      </div>

      <div className="p-6">
        <h3 className="text-2xl font-bold">{project.title}</h3>

        <p className="mt-3 leading-7 text-zinc-300">{project.description}</p>

        <div className="mt-5 flex flex-wrap gap-2">
          <span className="rounded-full bg-red-600 px-4 py-1 text-xs font-semibold uppercase tracking-wide text-white">
            Scope
          </span>

          <span className="rounded-full bg-zinc-800 px-4 py-1 text-xs font-semibold uppercase tracking-wide text-zinc-300">
            Tech
          </span>
        </div>

        <p className="mt-4 leading-7 text-zinc-400">{project.scope}</p>

        <TechTags tech={project.tech} />
        <ProjectLinks links={project.links} />
      </div>
    </article>
  )
}

function App() {
  const [activeSkillCategory, setActiveSkillCategory] = useState("foundations")
  const [activeHeroWord, setActiveHeroWord] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveHeroWord((current) => (current + 1) % HERO_WORDS.length)
    }, 2200)

    return () => clearInterval(interval)
  }, [])


  return (
    <main className="min-h-screen overflow-hidden bg-zinc-950 bg-[radial-gradient(circle_at_top_left,rgba(220,38,38,0.18),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(127,29,29,0.2),transparent_35%)] text-white">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle,rgba(255,255,255,0.14)_1px,transparent_1px)] bg-[length:42px_42px] opacity-20" />

      <div className="relative z-10">
        <header className="sticky top-0 z-50 mx-auto max-w-6xl px-6 py-5">
          <nav className="flex items-center justify-between rounded-3xl border border-zinc-800/80 bg-zinc-950/70 px-5 py-4 shadow-2xl shadow-black/40 backdrop-blur-xl">
            <a
              href="#home"
              className="text-lg font-bold tracking-tight text-red-400 transition hover:text-red-300"
            >
              francisco.dev
            </a>

            <div className="hidden items-center gap-2 text-sm text-zinc-300 md:flex">
              {navItems.map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  className="rounded-full px-4 py-2 transition hover:bg-red-500/10 hover:text-red-300"
                >
                  {label}
                </a>
              ))}
            </div>

            <a
              href={RESUME_PATH}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-red-500/60 px-4 py-2 text-sm font-medium text-red-300 transition hover:bg-red-500/10 hover:shadow-[0_0_20px_rgba(220,38,38,0.35)]"
            >
              Resume
            </a>
          </nav>
        </header>

        <section
          id="home"
          className="relative mx-auto flex min-h-[760px] max-w-6xl items-center justify-center px-6 py-20 text-center"
        >
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-[720px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-zinc-800/80" />
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-zinc-800/70" />
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-[320px] w-[320px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-zinc-800/60" />

          {heroOrbitTools.map((tool) => {
            const Icon = tool.icon

            return (
              <div
                key={tool.name}
                className={`absolute ${tool.position} hidden flex-col items-center gap-2 md:flex`}
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-950/80 shadow-xl backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-red-500/60">
                  <Icon className={`text-xl ${tool.color}`} />
                </div>

                <p className="text-sm text-zinc-500">{tool.name}</p>
              </div>
            )
          })}

          <div className="relative z-10 mx-auto max-w-5xl">
            <p className="text-sm uppercase tracking-[0.45em] text-zinc-500">
              Hello! I&apos;m
            </p>

            <h1 className="mt-6 text-5xl font-bold tracking-tight md:text-7xl">
              Francisco Jaimes
            </h1>

            <p className="mt-5 text-xl text-zinc-400 md:text-2xl">
              A security-minded{" "}
              <span className="text-red-400">Software Engineer</span> building
              across <span className="text-red-300">AI</span>,{" "}
              <span className="text-red-300">cybersecurity</span>, and{" "}
              <span className="text-red-300">full-stack development</span>.
            </p>

            <div className="mt-8 min-h-[90px] md:min-h-[120px]">
              <h2
                key={HERO_WORDS[activeHeroWord]}
                className="animate-fade-word bg-gradient-to-r from-red-500 via-orange-300 to-red-400 bg-clip-text text-6xl font-black tracking-tight text-transparent md:text-8xl"
              >
                {HERO_WORDS[activeHeroWord]}
              </h2>
            </div>

            <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-zinc-400">
              I build practical tools that solve real problems — most recently{" "}
              <a
                href="#projects"
                className="text-red-300 underline decoration-red-500/40 underline-offset-4 transition hover:text-red-200"
              >
                UtoAegis
              </a>
              , a Windows endpoint-security platform in C#/.NET, alongside
              quantum optimization, privacy tools, and full-stack apps.
            </p>

            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <a
                href="#projects"
                className="rounded-full border border-red-500/40 bg-red-500/10 px-6 py-3 font-medium text-red-300 transition hover:-translate-y-1 hover:bg-red-500/20 hover:shadow-[0_0_25px_rgba(220,38,38,0.25)]"
              >
                View Projects
              </a>

              <a
                href={RESUME_PATH}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-zinc-700 bg-zinc-900/70 px-6 py-3 font-medium text-zinc-200 transition hover:-translate-y-1 hover:border-red-500/60 hover:text-white"
              >
                Resume & CV
              </a>

              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-zinc-700 bg-zinc-900/70 px-6 py-3 font-medium text-zinc-200 transition hover:-translate-y-1 hover:border-red-500/60 hover:text-white"
              >
                GitHub
              </a>
            </div>
          </div>
        </section>

        <section
          id="expertise"
          className="mx-auto max-w-6xl px-6 py-24 scroll-mt-24"
        >
          <SectionHeader
            eyebrow="Expertise"
            title="Technical Expertise"
            description="A visual map of the tools, languages, and systems I use to build practical software."
          />

          <div className="relative mx-auto mt-16 h-[620px] max-w-5xl overflow-hidden rounded-3xl border border-zinc-900 bg-zinc-950/40">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle,rgba(255,255,255,0.16)_1px,transparent_1px)] bg-[length:36px_36px] opacity-20" />

            <div className="absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-red-500/25 shadow-[0_0_80px_rgba(220,38,38,0.18)] md:h-[520px] md:w-[520px]">
              <div className="absolute inset-8 rounded-full border border-red-500/20" />
              <div className="absolute inset-20 rounded-full border border-red-500/15" />
              <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-red-500/20" />
              <div className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-red-500/20" />
              <div className="absolute left-1/2 top-1/2 h-[90%] w-[35%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-red-500/20" />
              <div className="absolute left-1/2 top-1/2 h-[90%] w-[65%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-red-500/20" />
              <div className="absolute left-1/2 top-1/2 h-[35%] w-[95%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-red-500/20" />
              <div className="absolute left-1/2 top-1/2 h-[65%] w-[95%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-red-500/15" />
              <div className="absolute left-1/2 top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-red-400 shadow-[0_0_30px_rgba(248,113,113,0.9)]" />
            </div>

            {expertiseTools.map((tool) => (
              <div
                key={tool.name}
                className={`absolute ${tool.position} whitespace-nowrap rounded-full border bg-zinc-950/90 px-3 py-1.5 text-xs font-semibold shadow-xl backdrop-blur transition-all duration-300 hover:z-20 hover:-translate-y-1 hover:bg-zinc-900 sm:px-4 sm:py-2 sm:text-sm ${tool.accent}`}
              >
                {tool.name}
              </div>
            ))}

            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-xs text-zinc-600">
              Core tools and technologies I use to build projects
            </div>
          </div>
        </section>

        <section
          id="skills"
          className="mx-auto max-w-6xl px-6 py-20 scroll-mt-24"
        >
          <SectionHeader
            eyebrow="Toolkit"
            title="Skills"
            description="A categorized view of the foundations, languages, AI concepts, and tools I work with."
          />

          <div className="mt-12 flex flex-wrap gap-3">
            {Object.entries(skillCategories).map(([key, category]) => (
              <button
                key={key}
                type="button"
                onClick={() => setActiveSkillCategory(key)}
                className={`rounded-full border px-5 py-3 text-sm font-medium transition-all duration-300 ${
                  activeSkillCategory === key
                    ? "border-red-500 bg-red-500/10 text-red-300 shadow-[0_0_25px_rgba(220,38,38,0.25)]"
                    : "border-zinc-800 bg-zinc-950/70 text-zinc-400 hover:-translate-y-1 hover:border-red-500/50 hover:text-white"
                }`}
              >
                <span className="mr-2">•</span>
                {category.label}
              </button>
            ))}
          </div>

          <div className="mt-6 overflow-hidden rounded-3xl border border-red-500/30 bg-zinc-900/80 shadow-[0_0_45px_rgba(220,38,38,0.16)] backdrop-blur">
            <div className="border-b border-zinc-800 p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="h-3 w-3 rounded-full bg-red-400 shadow-[0_0_18px_rgba(248,113,113,0.9)]" />

                    <h2 className="text-2xl font-bold">
                      {skillCategories[activeSkillCategory].title}
                    </h2>
                  </div>

                  <p className="mt-3 max-w-3xl font-mono text-sm leading-6 text-zinc-400">
                    {skillCategories[activeSkillCategory].description}
                  </p>
                </div>

                <span className="rounded-full border border-red-500/50 bg-red-500/10 px-4 py-2 text-xs font-semibold text-red-300">
                  {skillCategories[activeSkillCategory].skills.length} skills
                </span>
              </div>
            </div>

            <div className="p-6">
              <div className="flex flex-wrap gap-3">
                {skillCategories[activeSkillCategory].skills.map((skill) => {
                  const Icon = skill.icon

                  return (
                    <span
                      key={skill.name || skill}
                      className="flex items-center gap-2 rounded-xl border border-zinc-800 bg-zinc-950/80 px-4 py-2 font-mono text-sm text-zinc-300 transition-all duration-300 hover:-translate-y-1 hover:border-red-500/60 hover:bg-zinc-900 hover:text-white"
                    >
                      {Icon ? (
                        <Icon className={`text-base ${skill.color}`} />
                      ) : (
                        <span className="text-zinc-600">•</span>
                      )}

                      {skill.name || skill}
                    </span>
                  )
                })}
              </div>
            </div>
          </div>
        </section>

        <section
          id="projects"
          className="mx-auto max-w-6xl px-6 py-24 scroll-mt-24"
        >
          <SectionHeader
            eyebrow="Portfolio"
            title="Selected Works"
            description="Projects focused on cybersecurity, AI, networking, full-stack development, and practical engineering."
          />

          <div className="mt-14 grid gap-8 lg:grid-cols-2">
            {projects.map((project) =>
              project.featured ? (
                <FeaturedProjectCard key={project.title} project={project} />
              ) : (
                <ProjectCard key={project.title} project={project} />
              ),
            )}
          </div>
        </section>

        <section
          id="about"
          className="mx-auto max-w-6xl px-6 py-24 scroll-mt-24"
        >
          <p className="text-sm uppercase tracking-[0.45em] text-zinc-500">
            Who I Am
          </p>

          <h2 className="mt-4 text-5xl font-bold tracking-tight md:text-7xl">
            About Me
          </h2>

          <div className="mt-14 grid gap-6 lg:grid-cols-2">
            <div className="group relative overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900/80 p-8 shadow-2xl backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-red-500/60 hover:shadow-[0_0_35px_rgba(220,38,38,0.16)]">
              <img
                src="/houston.jpg"
                alt="Houston skyline"
                className="absolute inset-0 h-full w-full object-cover opacity-0 grayscale transition duration-700 group-hover:scale-105 group-hover:opacity-60"
              />

              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(220,38,38,0.22),transparent_45%),linear-gradient(135deg,rgba(24,24,27,0.9),rgba(9,9,11,0.95))] transition duration-700 group-hover:bg-[linear-gradient(180deg,rgba(9,9,11,0.25),rgba(9,9,11,0.85))]" />

              <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:34px_34px] opacity-30" />

              <div className="relative z-10">
                <p className="font-mono text-sm uppercase tracking-[0.25em] text-zinc-500">
                  Location · Hover to Explore
                </p>

                <div className="mt-16">
                  <h3 className="text-4xl font-bold tracking-tight">
                    Houston, Texas
                  </h3>

                  <p className="mt-4 font-mono text-sm text-zinc-400">
                    29.7604° N, 95.3698° W
                  </p>

                  <p className="mt-1 font-mono text-sm text-zinc-500">
                    Central Time · United States
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-zinc-800 bg-zinc-900/80 p-8 shadow-2xl backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-red-500/60 hover:shadow-[0_0_35px_rgba(220,38,38,0.16)]">
              <p className="font-mono text-sm uppercase tracking-[0.25em] text-zinc-500">
                / About
              </p>

              <p className="mt-8 leading-8 text-zinc-300">
                I&apos;m Francisco Jaimes — a Computer Science graduate from
                Texas Tech University with a minor in Mathematics. I build
                practical software across cybersecurity, AI, and full-stack
                development, with a focus on tools that solve real problems.
              </p>

              <div className="my-6 h-px bg-zinc-800" />

              <p className="italic text-zinc-500">
                “Building clean, useful software with real-world purpose.”
              </p>
            </div>
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {[
              ["Growth", "Constantly learning through projects, debugging, and improving how I design and explain technical systems.", "purple"],
              ["Focus", "Deep interest in cybersecurity tools, full-stack systems, AI utilities, and software that is practical to use.", "red"],
              ["Craft", "I care about clean interfaces, useful backend logic, readable code, and projects that are easy to explain.", "orange"],
            ].map(([title, text, color]) => (
              <div
                key={title}
                className={`rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1 ${
                  color === "purple"
                    ? "border-purple-500/30 bg-purple-500/5 hover:border-purple-400/60"
                    : color === "red"
                      ? "border-red-500/30 bg-red-500/5 hover:border-red-400/60"
                      : "border-orange-500/30 bg-orange-500/5 hover:border-orange-400/60"
                }`}
              >
                <p
                  className={`font-mono text-sm uppercase tracking-[0.25em] ${
                    color === "purple"
                      ? "text-purple-300"
                      : color === "red"
                        ? "text-red-300"
                        : "text-orange-300"
                  }`}
                >
                  {title}
                </p>

                <p className="mt-5 leading-7 text-zinc-300">{text}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex justify-center">
            <a
              href="#education"
              className="rounded-full border border-red-500/50 bg-red-500/10 px-6 py-3 font-medium text-red-300 transition hover:-translate-y-1 hover:bg-red-500/20 hover:shadow-[0_0_25px_rgba(220,38,38,0.25)]"
            >
              View Experience →
            </a>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-zinc-800 bg-zinc-900/80 p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-red-500 hover:shadow-[0_0_25px_rgba(220,38,38,0.16)]"
              >
                <p className="text-4xl font-bold text-red-400">{stat.value}</p>
                <p className="mt-2 text-sm text-zinc-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        <section
          id="education"
          className="mx-auto max-w-6xl px-6 py-24 scroll-mt-24"
        >
          <p className="text-sm uppercase tracking-[0.45em] text-zinc-500">
            Education & Work
          </p>

          <h2 className="mt-4 text-5xl font-bold tracking-tight md:text-7xl">
            Experience
          </h2>

          <div className="mt-16 grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-start">
            <div className="lg:sticky lg:top-32">
              {education.map((item) => (
                <div key={item.school}>
                  <div className="flex gap-5">
                    <div className="flex flex-col items-center">
                      <span className="h-3 w-3 rounded-full bg-red-400 shadow-[0_0_18px_rgba(248,113,113,0.9)]" />
                      <span className="mt-2 h-24 w-px bg-zinc-800" />
                    </div>

                    <div>
                      <p className="font-mono text-sm font-semibold tracking-[0.2em] text-red-400">
                        {item.year}
                      </p>

                      <h3 className="mt-4 text-2xl font-bold">
                        {item.degree}
                      </h3>

                      <p className="mt-2 text-zinc-300">{item.field}</p>

                      <p className="mt-1 text-sm text-zinc-500">
                        {item.school} · {item.location}
                      </p>

                      <p className="mt-1 text-sm text-zinc-400">
                        {item.detail}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/80 shadow-2xl transition-all duration-300 hover:-translate-y-1 hover:border-red-500/60 hover:shadow-[0_0_35px_rgba(220,38,38,0.16)]">
                    <img
                      src={item.image}
                      alt={`${item.school} campus`}
                      className="h-44 w-full object-cover opacity-60 grayscale transition duration-500 hover:scale-105 hover:opacity-80"
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-6">
              {work.map((job) => (
                <article
                  key={`${job.company}-${job.role}`}
                  className="rounded-3xl border border-red-500/30 bg-zinc-900/80 p-7 shadow-2xl backdrop-blur transition-all duration-300 hover:-translate-y-2 hover:border-red-500/70 hover:shadow-[0_0_35px_rgba(220,38,38,0.18)]"
                >
                  <div className="flex items-start justify-between gap-6">
                    <div>
                      <p className="font-mono text-sm uppercase tracking-[0.2em] text-red-400">
                        {job.date}
                      </p>

                      <h3 className="mt-4 text-2xl font-bold">{job.role}</h3>

                      <p className="mt-3 font-semibold text-red-300">
                        {job.company}
                      </p>

                      <p className="mt-1 text-sm text-zinc-500">
                        {job.location}
                      </p>
                    </div>

                    <div className="hidden h-12 w-12 items-center justify-center rounded-xl border border-red-500/40 bg-red-500/10 text-red-300 md:flex">
                      <FiBriefcase className="text-xl" />
                    </div>
                  </div>

                  <p className="mt-6 leading-7 text-zinc-300">
                    {job.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {job.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-red-500/30 bg-red-500/10 px-3 py-1 font-mono text-xs text-red-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="contact"
          className="mx-auto max-w-6xl px-6 py-24 scroll-mt-24"
        >
          <p className="text-sm uppercase tracking-[0.45em] text-zinc-500">
            Skills · Workflow · Identity
          </p>

          <h2 className="mt-4 text-5xl font-bold tracking-tight md:text-7xl">
            Reach Out
          </h2>

          <div className="mt-14 rounded-3xl border border-zinc-800 bg-zinc-900/80 p-8 shadow-2xl backdrop-blur transition-all duration-300 hover:border-red-500/60 md:p-10">
            <p className="font-mono text-sm uppercase tracking-[0.35em] text-zinc-500">
              Workflow
            </p>

            <div className="mt-8 flex flex-col gap-6 md:flex-row md:items-start">
              {workflow.map((step, index) => {
                const Icon = step.icon

                return (
                  <div
                    key={step.label}
                    className="flex flex-1 items-start gap-4"
                  >
                    <div className="flex flex-col items-center">
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-xl border ${step.border} ${step.bg} ${step.color} shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_25px_rgba(220,38,38,0.18)]`}
                      >
                        <Icon className="text-xl" />
                      </div>

                      <p className="mt-3 text-center text-xs font-semibold uppercase tracking-wide text-zinc-500">
                        {step.label}
                      </p>
                    </div>

                    {index < workflow.length - 1 && (
                      <div className="mt-6 hidden h-px flex-1 bg-gradient-to-r from-zinc-800 via-red-500/30 to-zinc-800 md:block" />
                    )}
                  </div>
                )
              })}
            </div>

            <div className="my-8 h-px bg-zinc-800" />

            <p className="font-mono text-sm uppercase tracking-[0.35em] text-zinc-500">
              Hit Me Up
            </p>

            <div className="mt-6 flex flex-wrap gap-4">
              <a
                href={`mailto:${EMAIL}`}
                className="flex items-center gap-2 rounded-full border border-red-500/40 bg-red-500/10 px-5 py-3 text-sm font-medium text-red-300 transition hover:-translate-y-1 hover:bg-red-500/20 hover:shadow-[0_0_25px_rgba(220,38,38,0.25)]"
              >
                <FiMail />
                Mail
              </a>

              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 rounded-full border border-zinc-700 bg-zinc-800/60 px-5 py-3 text-sm font-medium text-zinc-300 transition hover:-translate-y-1 hover:border-zinc-500 hover:text-white"
              >
                <FiGithub />
                GitHub
              </a>

              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 rounded-full border border-blue-500/40 bg-blue-500/10 px-5 py-3 text-sm font-medium text-blue-300 transition hover:-translate-y-1 hover:bg-blue-500/20"
              >
                <FiLinkedin />
                LinkedIn
              </a>
            </div>
          </div>
        </section>

        <footer className="border-t border-zinc-900 px-6 py-8 text-center text-sm text-zinc-500">
          © 2026 Francisco Jaimes. Built with React, Tailwind CSS, and Vite.
        </footer>
      </div>
    </main>
  )
}

export default App
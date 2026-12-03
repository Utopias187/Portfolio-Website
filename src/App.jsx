import { site, intro, navItems, projects, experience, skills } from "./content"

const linkClass =
  "underline decoration-stone-600 underline-offset-4 transition-colors hover:text-white hover:decoration-red-500"

function ExternalLink({ href, children }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className={linkClass}>
      {children}
    </a>
  )
}

function Section({ id, label, children }) {
  return (
    <section
      id={id}
      className="grid scroll-mt-8 gap-4 border-t border-stone-800 py-12 md:grid-cols-[10rem_1fr] md:gap-10"
    >
      <h2 className="font-mono text-xs uppercase tracking-widest text-stone-400">{label}</h2>
      <div>{children}</div>
    </section>
  )
}

function Header() {
  return (
    <header className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3 py-8">
      <a href="#top" className="font-medium text-stone-100">
        {site.name}
      </a>
      <nav aria-label="Main" className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-stone-400">
        {navItems.map(([label, href]) => (
          <a key={href} href={href} className="transition-colors hover:text-white">
            {label}
          </a>
        ))}
        <a
          href={site.resume}
          target="_blank"
          rel="noreferrer"
          className="text-red-400 transition-colors hover:text-red-300"
        >
          Resume
        </a>
      </nav>
    </header>
  )
}

function Intro() {
  return (
    <div id="top" className="pb-14 pt-10 md:pt-20">
      <h1 className="text-4xl font-medium tracking-tight text-stone-100 md:text-6xl">{site.name}</h1>
      <p className="mt-3 font-mono text-sm text-stone-400">
        {site.role} · {site.location}
      </p>

      <div className="mt-10 max-w-[38rem] space-y-4 text-lg leading-relaxed text-stone-300">
        {intro.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      <p className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-stone-300">
        <a href={`mailto:${site.email}`} className={linkClass}>
          Email
        </a>
        <ExternalLink href={site.github}>GitHub</ExternalLink>
        <ExternalLink href={site.linkedin}>LinkedIn</ExternalLink>
        <ExternalLink href={site.resume}>Resume (PDF)</ExternalLink>
      </p>

      <figure className="mt-14">
        <img
          src="/houston.jpg"
          alt="Houston skyline"
          className="h-48 w-full object-cover grayscale md:h-64"
          loading="lazy"
        />
        <figcaption className="mt-2 font-mono text-xs text-stone-500">Houston, where I live.</figcaption>
      </figure>
    </div>
  )
}

function Project({ project }) {
  return (
    <li className="border-b border-stone-800 py-7 first:pt-0 last:border-b-0">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3 className="text-xl font-medium text-stone-100">
          {project.title}
          {project.current && (
            <span className="ml-3 align-middle font-mono text-xs font-normal text-red-400">current</span>
          )}
        </h3>
        <span className="font-mono text-xs text-stone-400">{project.date}</span>
      </div>

      <div className="mt-3 max-w-[40rem] space-y-3 leading-relaxed text-stone-300">
        {project.summary.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      <div className="mt-3 flex flex-wrap items-baseline gap-x-5 gap-y-1 text-sm">
        <span className="font-mono text-stone-400">{project.stack}</span>
        {project.links.map((link) => (
          <ExternalLink key={link.href} href={link.href}>
            {link.label}
          </ExternalLink>
        ))}
      </div>
    </li>
  )
}

function Experience() {
  return (
    <ul className="space-y-7">
      {experience.map((item) => (
        <li key={`${item.org}-${item.date}`} className="grid gap-1 sm:grid-cols-[9.5rem_1fr] sm:gap-6">
          <span className="font-mono text-xs leading-6 text-stone-400">{item.date}</span>
          <div>
            <p className="text-stone-100">
              {item.role}, <span className="text-stone-400">{item.org}</span>
            </p>
            <p className="text-sm text-stone-400">{item.place}</p>
            {item.note && <p className="mt-2 max-w-[36rem] leading-relaxed text-stone-400">{item.note}</p>}
          </div>
        </li>
      ))}
    </ul>
  )
}

function Skills() {
  return (
    <dl className="space-y-3">
      {skills.map(([group, list]) => (
        <div key={group} className="grid gap-1 sm:grid-cols-[9.5rem_1fr] sm:gap-6">
          <dt className="font-mono text-xs leading-7 text-stone-400">{group}</dt>
          <dd className="leading-7 text-stone-300">{list}</dd>
        </div>
      ))}
    </dl>
  )
}

function App() {
  return (
    <div className="min-h-screen bg-[#111110] text-stone-300 antialiased">
      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:bg-stone-100 focus:px-3 focus:py-2 focus:text-stone-900"
      >
        Skip to work
      </a>

      <div className="mx-auto max-w-4xl px-6">
        <Header />

        <main>
          <Intro />

          <Section id="work" label="Work">
            <ul>
              {projects.map((project) => (
                <Project key={project.title} project={project} />
              ))}
            </ul>
          </Section>

          <Section id="experience" label="Experience">
            <Experience />
          </Section>

          <Section id="skills" label="Skills">
            <Skills />
          </Section>

          <Section id="contact" label="Contact">
            <p className="max-w-[36rem] text-lg leading-relaxed text-stone-300">
              The fastest way to reach me is email:{" "}
              <a href={`mailto:${site.email}`} className={linkClass}>
                {site.email}
              </a>
              . I&apos;m also on <ExternalLink href={site.linkedin}>LinkedIn</ExternalLink> and{" "}
              <ExternalLink href={site.github}>GitHub</ExternalLink>.
            </p>
          </Section>
        </main>

        <footer className="flex flex-wrap justify-between gap-2 border-t border-stone-800 py-8 font-mono text-xs text-stone-500">
          <span>© 2026 {site.name}</span>
          <span>Built with React and Vite. Updated {site.updated}.</span>
        </footer>
      </div>
    </div>
  )
}

export default App

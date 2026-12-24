import {
  site,
  intro,
  navItems,
  stats,
  about,
  projects,
  smallProjects,
  skills,
  education,
  experience,
  workflow,
} from "./content"

const linkClass =
  "underline decoration-red-500/50 underline-offset-4 transition-colors hover:text-white hover:decoration-red-400"

function ExternalLink({ href, children }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className={linkClass}>
      {children}
    </a>
  )
}

function Tags({ items }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li
          key={item}
          className="border border-red-500/30 bg-red-500/[0.07] px-2 py-0.5 font-mono text-xs text-red-200"
        >
          {item}
        </li>
      ))}
    </ul>
  )
}

function Section({ id, label, children }) {
  return (
    <section
      id={id}
      className="grid scroll-mt-8 gap-5 border-t border-stone-800 py-14 md:grid-cols-[10rem_1fr] md:gap-10"
    >
      <h2 className="font-mono text-xs uppercase tracking-widest text-red-400">{label}</h2>
      <div className="min-w-0">{children}</div>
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
          <a key={href} href={href} className="transition-colors hover:text-red-300">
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
      <h1 className="text-4xl font-medium tracking-tight text-stone-100 md:text-6xl">
        {site.name}
        <span className="text-red-500">.</span>
      </h1>
      <p className="mt-3 font-mono text-sm text-red-300">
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

      <ul className="mt-12 grid grid-cols-2 border-y border-stone-800 sm:grid-cols-4">
        {stats.map(([value, label]) => (
          <li key={label} className="border-stone-800 py-5 pr-4 sm:border-r sm:pl-4 sm:first:pl-0 sm:last:border-r-0">
            <p className="text-3xl font-medium text-red-400">{value}</p>
            <p className="mt-1 text-sm text-stone-400">{label}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}

function About() {
  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_15rem]">
      <div>
        <div className="max-w-[38rem] space-y-4 leading-relaxed text-stone-300">
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <blockquote className="mt-6 border-l-2 border-red-500 pl-4 text-stone-400 italic">
          “{about.quote}”
        </blockquote>

        <dl className="mt-10 space-y-5">
          {about.focus.map(([title, text]) => (
            <div key={title} className="grid gap-1 sm:grid-cols-[6rem_1fr] sm:gap-6">
              <dt className="font-mono text-xs uppercase leading-7 tracking-widest text-red-300">{title}</dt>
              <dd className="max-w-[32rem] leading-7 text-stone-300">{text}</dd>
            </div>
          ))}
        </dl>
      </div>

      <figure className="self-start">
        <img
          src="/houston.jpg"
          alt="Houston skyline"
          className="aspect-[4/5] w-full object-cover grayscale"
          loading="lazy"
        />
        <figcaption className="mt-3 border-l-2 border-red-500 pl-3">
          <span className="block text-stone-100">{about.location.city}</span>
          <span className="block font-mono text-xs text-stone-400">{about.location.coords}</span>
          <span className="block font-mono text-xs text-stone-400">{about.location.zone}</span>
        </figcaption>
      </figure>
    </div>
  )
}

function Project({ project }) {
  return (
    <li className="border-b border-stone-800 py-8 first:pt-0 last:border-b-0">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3 className="text-xl font-medium text-stone-100">
          {project.title}
          {project.current && (
            <span className="ml-3 bg-red-600 px-1.5 py-0.5 align-middle font-mono text-[0.65rem] font-normal uppercase tracking-wider text-white">
              Current
            </span>
          )}
        </h3>
        <span className="font-mono text-xs text-stone-400">{project.date}</span>
      </div>

      {project.image && (
        <img
          src={project.image.src}
          alt={project.image.alt}
          width="1200"
          height="750"
          className="mt-5 h-auto w-full max-w-[40rem] border border-stone-800"
          loading="lazy"
        />
      )}

      <div className="mt-3 max-w-[40rem] space-y-3 leading-relaxed text-stone-300">
        {project.summary.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      {project.highlights && (
        <ul className="mt-4 max-w-[40rem] space-y-1.5 text-stone-300">
          {project.highlights.map((item) => (
            <li key={item} className="flex gap-3 leading-relaxed">
              <span aria-hidden="true" className="text-red-500">
                –
              </span>
              {item}
            </li>
          ))}
        </ul>
      )}

      <div className="mt-5">
        <Tags items={project.tech} />
      </div>

      <p className="mt-4 flex flex-wrap gap-x-5 text-sm text-stone-300">
        {project.links.map((link) => (
          <ExternalLink key={link.href} href={link.href}>
            {link.label} ↗
          </ExternalLink>
        ))}
      </p>
    </li>
  )
}

function SmallProjects() {
  return (
    <div className="mt-6 border-t border-stone-800 pt-8">
      <h3 className="text-xl font-medium text-stone-100">Smaller projects</h3>
      <ul className="mt-5 max-w-[40rem] space-y-5">
        {smallProjects.map((project) => (
          <li key={project.href} className="leading-relaxed text-stone-300">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4">
              <ExternalLink href={project.href}>{project.title} ↗</ExternalLink>
              <span className="font-mono text-xs text-stone-400">
                {project.tech} · {project.date}
              </span>
            </div>
            <p className="mt-1">{project.summary}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}

function Skills() {
  return (
    <dl className="space-y-6">
      {skills.map(({ group, items }) => (
        <div key={group} className="grid gap-2 sm:grid-cols-[8rem_1fr] sm:gap-6">
          <dt className="font-mono text-xs leading-6 text-stone-400">{group}</dt>
          <dd>
            <Tags items={items} />
          </dd>
        </div>
      ))}
    </dl>
  )
}

function Experience() {
  return (
    <div className="space-y-10">
      <div className="grid gap-5 sm:grid-cols-[1fr_14rem]">
        <div>
          <p className="font-mono text-xs text-red-300">{education.date}</p>
          <p className="mt-2 text-lg text-stone-100">{education.degree}</p>
          <p className="text-stone-400">
            {education.school} · {education.place}
          </p>
        </div>
        <img
          src={education.image}
          alt={`${education.school} campus`}
          className="h-32 w-full object-cover grayscale"
          loading="lazy"
        />
      </div>

      <ul className="space-y-8 border-t border-stone-800 pt-10">
        {experience.map((item) => (
          <li key={`${item.org}-${item.date}`} className="grid gap-1 sm:grid-cols-[9.5rem_1fr] sm:gap-6">
            <span className="font-mono text-xs leading-6 text-red-300">{item.date}</span>
            <div>
              <p className="text-stone-100">
                {item.role}, <span className="text-stone-400">{item.org}</span>
              </p>
              <p className="text-sm text-stone-400">{item.place}</p>
              <p className="mt-2 max-w-[36rem] leading-relaxed text-stone-300">{item.note}</p>
              <div className="mt-3">
                <Tags items={item.tags} />
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

function Workflow() {
  return (
    <ol className="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
      {workflow.map(([step, text], index) => (
        <li key={step} className="border-t border-red-500/40 pt-3">
          <span className="font-mono text-xs text-red-400">{String(index + 1).padStart(2, "0")}</span>
          <p className="mt-1 text-stone-100">{step}</p>
          <p className="mt-1 text-sm leading-relaxed text-stone-400">{text}</p>
        </li>
      ))}
    </ol>
  )
}

function App() {
  return (
    <div className="min-h-screen border-t-4 border-red-600 bg-[#111110] text-stone-300 antialiased">
      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:bg-stone-100 focus:px-3 focus:py-2 focus:text-stone-900"
      >
        Skip to work
      </a>

      <div className="mx-auto max-w-5xl px-6">
        <Header />

        <main>
          <Intro />

          <Section id="about" label="About">
            <About />
          </Section>

          <Section id="work" label="Work">
            <ul>
              {projects.map((project) => (
                <Project key={project.title} project={project} />
              ))}
            </ul>
            <SmallProjects />
          </Section>

          <Section id="skills" label="Skills">
            <Skills />
          </Section>

          <Section id="experience" label="Experience">
            <Experience />
          </Section>

          <Section id="process" label="How I work">
            <Workflow />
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

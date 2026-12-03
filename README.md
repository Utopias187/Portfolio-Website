# Francisco Jaimes — Portfolio

Personal portfolio of Francisco Jaimes, a security-minded software engineer and Texas Tech
Computer Science graduate building across cybersecurity, AI, and full-stack development.

**Live site:** [franciscojaimesportfolio.vercel.app](https://franciscojaimesportfolio.vercel.app)

## What's on the site

- **Selected Works** — project cards led by [UtoAegis](https://uto-aegis.vercel.app), a Windows
  endpoint-security platform in C#/.NET 10, followed by a quantum portfolio optimizer
  (Qiskit/QAOA), a local PII redaction tool, a Rust file hash scanner, a network capacity risk
  CLI, a full-stack e-commerce store, and a C task manager
- **Technical Expertise** — a visual map of the languages and tools I use
- **Skills** — tabbed view of foundations, security engineering, languages and frameworks,
  AI/quantum, and developer tools
- **About & Experience** — background, education, and work history
- **Contact** — workflow overview plus email, GitHub, and LinkedIn links
- **Resume** — downloadable PDF at [`/resume.pdf`](https://franciscojaimesportfolio.vercel.app/resume.pdf)

## Tech stack

- [React 19](https://react.dev) with [Vite](https://vite.dev)
- [Tailwind CSS 4](https://tailwindcss.com) via `@tailwindcss/vite`
- [React Icons](https://react-icons.github.io/react-icons/) for tech and UI icons
- Deployed on [Vercel](https://vercel.com); every push to `main` redeploys the live site

## Project structure

```text
public/            Static assets: resume PDF, images, favicon
src/content.js     All site content: projects, skills, experience, links
src/App.jsx        Page layout and section components
src/index.css      Tailwind import and global styles
index.html         Page shell with SEO and social preview meta tags
```

## Updating content

Site text and data live in [`src/content.js`](src/content.js), so most updates don't touch
the layout:

- **Add a project:** append an object to `projects` with `title`, `description`, `scope`,
  `tech`, and `links`. Set `featured: true` (plus `status` and `highlights`) to show it as the
  full-width card.
- **Skills, experience, stats:** edit `skillCategories`, `work`, `education`, or `stats`.
- **Resume:** replace `public/resume.pdf` and `public/Francisco_Jaimes_Resume.pdf`.

## Running locally

Requires Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev      # start the dev server at http://localhost:5173
npm run lint     # run ESLint
npm run build    # production build into dist/
npm run preview  # serve the production build locally
```

## Contact

- GitHub: [@Utopias187](https://github.com/Utopias187)
- LinkedIn: [linkedin.com/in/frjaimes](https://www.linkedin.com/in/frjaimes/)

© 2026 Francisco Jaimes. All rights reserved.

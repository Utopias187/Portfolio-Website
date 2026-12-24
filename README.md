# Francisco Jaimes — Portfolio

Personal portfolio of Francisco Jaimes, a software engineer in Houston and a Texas Tech
computer science graduate.

**Live site:** [franciscojaimesportfolio.vercel.app](https://franciscojaimesportfolio.vercel.app)

## What's on the site

A single page with a short intro and a few numbers at a glance, then:

- **About**: background, what I focus on, and where I'm based
- **Work**: four main projects, led by [UtoFinance](https://utofinance.vercel.app), a budgeting
  app with a Rust engine, and [UtoAegis](https://uto-aegis.vercel.app), a Windows
  endpoint-security product in C#/.NET 10. Then an e-commerce store, a local PII redactor, and
  a short list of smaller projects
- **Skills**: security, languages, frameworks, data, AI and quantum, foundations, and tools
- **Experience**: education and work history
- **How I work**: the steps I follow on a project
- **Contact**: email, GitHub, and LinkedIn
- **Resume**: PDF at [`/resume.pdf`](https://franciscojaimesportfolio.vercel.app/resume.pdf)

## Tech stack

- [React 19](https://react.dev) with [Vite](https://vite.dev)
- [Tailwind CSS 4](https://tailwindcss.com) via `@tailwindcss/vite`
- [IBM Plex Sans and Mono](https://www.ibm.com/plex/), self-hosted via Fontsource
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

- **Add a project:** add an object to `projects` with `title`, `date`, `summary` (a list of
  paragraphs), `tech`, and `links`. Add `highlights` for a bullet list and `current: true`
  for ongoing work, and `image` with a `src` and `alt` for a screenshot (1200 x 750, in
  `public/projects/`). Smaller ones go in `smallProjects`.
- **Everything else:** edit `intro`, `stats`, `about`, `skills`, `education`, `experience`,
  or `workflow`.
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

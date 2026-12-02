# Harsha Bullavar — Portfolio

A responsive personal portfolio built with React 19, Vite, Tailwind CSS 4, and Motion. The site is a static frontend; no backend is required to run or deploy it.

## Run locally

Requires Node.js 20+ and pnpm.

```bash
pnpm install
pnpm dev
```

Create a production build with `pnpm build` (output in `dist/`) and preview it with `pnpm preview`.

## Structure

- `src/sections/` contains the navigation, hero, about, skills, projects, certifications, education, exploring, contact, and footer sections.
- `src/components/` contains shared visual components, including the welcome intro and 3D shield.
- `src/index.css` defines the color theme, responsive utilities, and motion styles.
- `public/` contains the favicon, social preview image, manifest, and other static assets.
- `server/` is unused starter code and is not needed by this portfolio.

The hero checks for `public/resume/Harry_Resume.pdf` before showing its resume download. Project and certification entries should be added only when verified information is available.

Commit and push from the repository already associated with this project folder; do not initialize a separate repository.

# Harsha Bullavar — Personal Portfolio

A modern, responsive personal portfolio showcasing my background, technical interests, skills, projects, education, and learning journey.

**Live Website:** https://harsha-portfolio-seven-rho.vercel.app/

## Tech Stack

- **Frontend:** React 19, TypeScript, JavaScript
- **Build Tool:** Vite
- **Styling:** Tailwind CSS 4
- **Animations:** Motion
- **Deployment:** Vercel

## Features

- Responsive design for desktop, tablet, and mobile
- Animated welcome introduction
- Dedicated sections for About, Skills, Projects, Certifications, and Education
- Project and certification showcases
- Resume download option
- Contact section
- Smooth animations and transitions

## Project Structure

```text
├── public/             # Static assets and public files
│   └── resume/         # Resume PDF
├── src/
│   ├── components/     # Reusable UI components
│   ├── sections/       # Portfolio sections
│   └── index.css       # Global styles and theme
├── server/             # Unused starter code
├── index.html
├── package.json
└── vite.config.ts
```

## Getting Started

### Prerequisites

- Node.js 20 or later
- pnpm

### Installation

```bash
git clone https://github.com/harsha-bullavar/harsha-portfolio.git
cd harsha-portfolio
pnpm install
```

### Run Development Server

```bash
pnpm dev
```

### Production Build

```bash
pnpm build
```

### Preview Production Build

```bash
pnpm preview
```

The production build is generated in the `dist/` directory.

## Resume

The portfolio checks for the following file before displaying the resume download option:

`public/resume/Harry_Resume.pdf`

## Deployment

The portfolio is deployed using **Vercel**. Updates pushed to the connected production branch are automatically deployed.

## Future Updates

New projects, certifications, and improvements will be added as they are completed and verified.

---

<p align="center">
  Designed and developed by <strong>Harsha Bullavar</strong>
</p>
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

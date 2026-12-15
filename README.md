# Harsha Bullavar — Personal Portfolio V2

[Live portfolio](https://harsha-portfolio-seven-rho.vercel.app/) · [View CV (PDF)](public/resume/Harsha_Resume.pdf) · [GitHub](https://github.com/harsha-bullavar) · [LinkedIn](https://www.linkedin.com/in/harsha-bullavar)

![React 19](https://img.shields.io/badge/React-19-087EA4) ![TypeScript 5](https://img.shields.io/badge/TypeScript-5-3178C6) ![Vite 6](https://img.shields.io/badge/Vite-6-4169E1) ![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4-0369A1) ![Vercel](https://img.shields.io/badge/Hosted_on-Vercel-111827)

I'm Harsha Bullavar, a Computer Science Engineering student specializing in Information Security at GM University. I build tools for investigating suspicious sign-ins and full-stack applications that make data easier to understand. My goal is to work in security operations.

![Desktop homepage with Harsha wearing sunglasses and a yellow shirt, his career interests and links to projects, CV and contact](docs/screenshots/desktop-hero.jpg)

## Portfolio overview

The portfolio connects eight technical skill categories to the projects where I used those skills. Each project includes a screenshot gallery, my contributions, testing notes and limitations.

| Selected work | What I built | Core technologies |
| --- | --- | --- |
| [SENTINEL](https://github.com/harsha-bullavar/sentinel-security) | An SSH authentication log analyzer with rule-based detection, alert investigation and source IP analysis. A synthetic demo of 104 events surfaced six alerts across three flagged source IPs. | Python, FastAPI, Pandas, React, TypeScript |
| [EcoTrack 2.0](https://github.com/harsha-bullavar/Eco-Track) | A carbon footprint tracker that grew out of a team hackathon. I worked on the interface, backend, emissions calculations, security controls and automated tests. | Python, Flask, SQLite, React, TypeScript |

## Key features

- **Midnight Cyber Blue** uses a dark technical grid, responsive layouts and local fonts. The hero name vibrates subtly without a glow. Animated corner brackets highlight navigation links, and buttons respond to pointer position and keyboard focus.
- **Ghost Protocol** transforms the portrait into a hooded character with a scanning beam and animated status graphics. Hover over the portrait, tap it, or focus the Hacker Mode button and press Enter or Space. The sequence is purely decorative and never scans a visitor's device.
- **Interaction and accessibility** include an electric-blue fluid cursor for fine pointers, keyboard navigation, visible focus indicators and reduced-motion support. Touch-only devices retain standard touch controls.
- **Skills and projects** include category tabs, project filters and galleries with keyboard controls and zoom.
- **Education and experience** include an academic timeline, professional milestones, certificate previews and competition participation records.
- **Search and sharing** use a canonical URL, Person structured data, Open Graph and Twitter card metadata, a sitemap and a web manifest.

## Screenshots

Captured in Chrome from the local production build.

### Ghost Protocol active

![The portrait transforms into a blue hooded character surrounded by holographic rings and decorative labels](docs/screenshots/ghost-protocol.jpg)

### Projects

![Project filters and the SENTINEL card with its dashboard, synthetic results and technical details](docs/screenshots/projects.jpg)

<details>
<summary>Mobile layout · 390px viewport</summary>

![Mobile homepage with the navigation menu, introduction and stacked actions above the portrait](docs/screenshots/mobile.jpg)

</details>

## Technology stack

| Area | Implementation |
| --- | --- |
| Frontend | React 19, TypeScript 5.7 |
| Styling | Tailwind CSS 4, CSS custom properties and keyframes |
| Interaction | Motion for React, Lenis, Canvas 2D and SVG |
| Icons and typography | Lucide React, Space Grotesk, Inter and JetBrains Mono |
| Build and hosting | Vite 6, pnpm and Vercel |

## Performance and quality assurance

Final local Lighthouse 13.8.0 measurements against the production build. Results vary by device, network and browser.

| Metric | Desktop | Mobile |
| --- | ---: | ---: |
| Performance | 100 | 98 |
| Accessibility | 100 | 100 |
| Best Practices | 100 | 100 |
| SEO | 100 | 100 |

- Responsive checks passed at nine widths from 320px to 1920px.
- Automated axe-core scans detected zero violations. Browser checks recorded zero application console errors.
- TypeScript checks and the production build passed.
- Short local Chrome animation samples measured 59–60 FPS.

## Project structure

```text
docs/screenshots/       Portfolio screenshots for this README
public/
  certifications/       Public certificate PDFs and previews
  fonts/                Local fonts and their licenses
  projects/             SENTINEL and EcoTrack gallery images
  resume/               Sanitized Harsha_Resume.pdf
src/
  assets/               Portrait and Ghost Protocol character
  components/           Welcome sequence, fluid cursor and project gallery
  data/                 Profile, skills, projects, certificates and milestones
  lib/                  Hover and scrolling utilities
  sections/             Page sections and their styles
  App.tsx               Page composition
  main.tsx              React entry point
  index.css             Global styles and design tokens
  hover.css             Shared interaction styles
index.html              Document metadata and structured data
package.json            Dependencies and scripts
vite.config.ts          Vite configuration
```

## Run locally

Use Node.js and pnpm. The local QA environment used Node.js 24 and pnpm 12. The public portfolio runs without a separate backend.

```sh
git clone https://github.com/harsha-bullavar/harsha-portfolio.git
cd harsha-portfolio
pnpm install --frozen-lockfile
pnpm dev
```

Open the local URL printed by Vite, typically `http://127.0.0.1:5173/`.

### Production build and preview

```sh
pnpm build
pnpm preview
```

The build runs `tsc -b` followed by `vite build`. The preview command serves the generated `dist/` directory locally.

## Deployment

Vercel hosts the [live portfolio](https://harsha-portfolio-seven-rho.vercel.app/) as a static Vite application. The build command is `pnpm build` and the output directory is `dist/`.

## Author

**Harsha Bullavar** · Information Security, GM University

[GitHub](https://github.com/harsha-bullavar) · [LinkedIn](https://www.linkedin.com/in/harsha-bullavar) · [Contact me](https://harsha-portfolio-seven-rho.vercel.app/#contact)

# Tejas Keerthi — Portfolio

A responsive portfolio for software engineering and applied AI, with a midnight-blue and electric-blue visual identity. Built with React 19, Vite 7, CSS-based project illustrations and accessible native interactions.

Existing live site: https://portfolio-five-neon-54.vercel.app/

## Run locally

Use Node.js 22 or later.

```bash
npm ci
npm run dev
```

Create a production build:

```bash
npm run build
npm run preview
```

## Deploy on Vercel

The existing Vercel project can continue using this repository. Select the Vite framework preset, use `npm run build` for the build command and `dist` for the output directory. If the repository is already connected, a push to the configured production branch should trigger deployment.

## Content and features

- Curated project case studies linked to TejasKeerthi's GitHub, with repository scope and prototype limitations.
- Project search, domain filters, A–Z sorting, interactive workflow detail panels, and technology-based browsing.
- Public repository index with a cached snapshot and optional live GitHub refresh. Rate limiting or network failure preserves the existing list.
- Cinematic kinetic typography, a lightweight pointer-reactive canvas network, an animated project spotlight with 3D pointer tilt and optional autoplay, scroll-linked hero parallax, scroll-triggered project cards, reading progress, and a back-to-top shortcut.
- Responsive navigation, persistent dark/light themes (dark by default), reduced-motion support and a printable profile.
- CSS diagrams are conceptual illustrations, not screenshots or measured live product data.
- No external analytics or paid services required.

Update `src/content.js` to maintain case studies, skills, project links, and repository snapshot. The refreshed content is based on the repository documentation and the December 18, 2026 profile snapshot.

## Contact configuration

The site defaults to a verified GitHub profile link and does not collect messages or claim a form submission succeeded. To enable public email or LinkedIn links, copy `.env.example` to `.env.local` and set:

```env
VITE_CONTACT_EMAIL=your-public-email@example.com
VITE_LINKEDIN_URL=https://www.linkedin.com/in/your-public-profile/
```

These values are public browser-side variables. On Vercel configure the same names as environment variables before building.

## Repository

[TejasKeerthi/portfolio](https://github.com/TejasKeerthi/portfolio)

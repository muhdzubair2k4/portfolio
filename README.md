# Muhammad Zubair — Portfolio

Personal portfolio website of **Muhammad Zubair** — graphic designer, computer science student and IT instructor. The header uses the **MZ Solutions** logo and brand mark.

This repository keeps each portfolio version in its own folder so older designs remain available to view and compare.

## Live versions

| Version | Status | Live link |
|---|---|---|
| **v2 — Responsive** | Current design | <https://muhdzubair2k4.github.io/portfolio/v2/> |
| **v1 — Original** | Archived, original design preserved | <https://muhdzubair2k4.github.io/portfolio/v1/> |
| **Original folder** | Untouched original files | <https://muhdzubair2k4.github.io/portfolio/HTML/> |

> The repository root has no `index.html`, so `https://muhdzubair2k4.github.io/portfolio/` itself returns 404. Use the version links above.

## Repository layout

```text
portfolio/
├── HTML/          # Original site, kept untouched
├── v1/            # Archived copy of the original site (version 1)
├── v2/            # Current responsive portfolio (version 2)
└── README.md
```

## Version 2 highlights

- Responsive single-page layout for desktop, tablet and mobile.
- Mobile slide-out navigation with keyboard support and active-section highlighting.
- Reworked hero, services, projects, skills, experience/education timelines and contact sections.
- "About" section featuring a second portrait and factual highlights from the original portfolio.
- All site assets are local; fonts and icons load from public CDNs, with system font fallbacks.
- Gentle scroll-reveal and rotating-role animations that respect `prefers-reduced-motion`.
- Contact form retains the original Google Apps Script endpoint.

### Built with

- HTML5
- Modern CSS (custom properties, grid, `clamp()`, backdrop filters)
- Vanilla JavaScript (no framework or build step)
- Font Awesome icons, Google Fonts (Inter and Poppins)

## Versioning

- Each new version of the site lives in its own `vN/` folder.
- Older version folders are kept unchanged so they stay available as live archives.
- Git history and version tags record what changed in each release:
  - `v1.0.0` — original portfolio design
  - `v2.0.0` — responsive redesign

## Run locally

No build step is required. From the repository root, serve the folder:

```bash
# Python 3
python -m http.server 8000

# or with Node.js
npx serve .
```

Then open:

- v2: <http://localhost:8000/v2/>
- v1: <http://localhost:8000/v1/>
- original: <http://localhost:8000/HTML/>

## Deployment

The site is published with **GitHub Pages** from the `main` branch root. Each `vN/` folder becomes its own live URL automatically.

## Licence

© 2026 Muhammad Zubair. All rights reserved. The written content, photographs, logo and personal information may not be reused without permission.

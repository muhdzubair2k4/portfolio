# Muhammad Zubair — Portfolio

Personal portfolio website of **Muhammad Zubair** — graphic designer, computer science student and IT instructor.

This repository keeps each portfolio version in its own folder so older designs remain available to view and compare.

## Live versions

| Version | Status | Live link |
|---|---|---|
| **v1 — Original** | Archived, original design preserved | <https://muhdzubair2k4.github.io/portfolio/v1/> |
| **Original folder** | Untouched original files | <https://muhdzubair2k4.github.io/portfolio/HTML/> |

> The repository root has no `index.html`, so `https://muhdzubair2k4.github.io/portfolio/` itself returns 404. Use the version links above.

## Repository layout

```text
portfolio/
├── HTML/          # Original site, untouched
├── v1/            # Archived copy of the original site (version 1)
└── README.md
```

## Versioning

- Each new version of the site lives in its own `vN/` folder.
- Older version folders are kept unchanged so they stay available as live archives.
- Git history and version tags record what changed in each release.

## Run locally

No build step is required. From the repository root, serve the folder:

```bash
# Python 3
python -m http.server 8000

# or with Node.js
npx serve .
```

Then open:

- v1: <http://localhost:8000/v1/>
- original: <http://localhost:8000/HTML/>

## Deployment

The site is published with **GitHub Pages** from the `main` branch root. Each `vN/` folder becomes its own live URL automatically.

## Licence

© 2026 Muhammad Zubair. All rights reserved. The written content, photographs, logo and personal information may not be reused without permission.

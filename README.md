# Thabo Mngoma — portfolio

My portfolio site: https://phiwecode.github.io/phiweCodePortfolio/

Built with React 18 and Vite on the **Thabo Portfolio** design system (deep teal structure, one coral spark;
Bricolage Grotesque, Instrument Sans and Geist Mono), with light and dark themes.

## Pages

| URL | Source |
| --- | --- |
| `/` | `index.html` → `src/pages/Home.jsx` |
| `/work/dpm-academy/` | `work/dpm-academy/index.html` → `src/pages/CaseStudy.jsx` |
| `/contact/` | `contact/index.html` → `src/pages/Contact.jsx` |

It's a multi-page Vite build, so each page has a real URL on GitHub Pages and in-page anchors (`#work`) just work.

## Editing content

All copy, links and project data live in [`src/content.js`](src/content.js). To:

- **Add a CV download**: put the PDF in `public/` and set `profile.cvUrl`.
- **Add a case-study screenshot**: set `caseStudy.screenshot` to an image path (16:10 or 16:9).
- **Give a project card a screenshot**: add `image` and `imageAlt` to the project.

## Structure

- `src/design-system/`: the design system's components (Button, Icon, Tag, NavBar, SectionHeader,
  ProjectCard, ExperienceItem, TextField), ported from its React bundle.
- `src/styles/tokens.css`: design tokens and `@font-face` rules (generated from the system's `tokens.json`).
- `src/styles/components.css`: component styles. `src/styles/site.css` holds the page layouts.
- `src/layout/Layout.jsx`: nav, theme toggle and the three footer variants.

## Scripts

```bash
npm install
npm run dev      # http://localhost:3000/phiweCodePortfolio/
npm run lint
npm run build    # outputs dist/
```

Pushing to `main` lints, builds and deploys `dist/` to the `gh-pages` branch (`.github/workflows/deploy.yml`).

The contact form has no server: it checks the fields, then opens the visitor's email app with the message written.

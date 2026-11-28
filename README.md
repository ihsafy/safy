# Iqbal Hossain Safy — Portfolio

Personal portfolio site for **Iqbal Hossain Safy** — Software Engineer at Logic Software Limited · Web Developer · Machine Learning · Computer Vision.

Built with **React 19 + Vite**. The design is intentionally minimal: one Inter family, warm white, near-black text, neutral hairlines, and a single blue accent for links and focus states. Layout uses a 12-column container, generous whitespace, plain typography, and no gradients, shadows, glass, badges, charts, or decorative effects.

Content is centralised in `src/data/siteContent.js`. The experience section lists exactly two roles: the current Logic Software Limited role and the East West University Science Club volunteer role.

## Run locally

```bash
npm install
npm run dev       # dev server
npm run build     # production build → dist/
npm run preview   # serve the production build
```

## Structure

```
index.html              # Vite entry + SEO metadata + JSON-LD
public/assets/          # favicons, portrait, project screenshot, certificate
scripts/
  capture-shots.mjs     # Playwright screenshot + geometry audit
src/
  main.jsx              # React entry
  data/siteContent.js   # all site content in one place
  site/AppShell.jsx     # section composition
  site/components/      # Header, Hero, Work, About, Research, Experience,
                        # Education, Skills, Contact, Footer
  site/hooks/           # reveal (fail-safe), scroll-spy, scroll state
  site/styles/          # tokens, base, layout, components, responsive
```

Edit `src/data/siteContent.js` to update projects, experience, skills, research, and contact details.

### Reveal system

Content is visible by default. JavaScript only arms the reveal animation for elements below the initial viewport, and a 2.5s failsafe reveals anything still hidden. `prefers-reduced-motion` skips the animation entirely.

### Missing material

No CV file was supplied, so the site has no CV link. Project screenshots are only available for the Factory Traffic Management System; the thesis, RORA Luxe, Book Seekers, and EWU Food Hub are presented as text-only project rows. Thesis figures and publication links/DOIs were not supplied and are not invented.

## Deploy (Vercel)

- Framework: **Vite** (auto-detected)
- Build command: `npm run build`
- Output directory: `dist`
- No server, database, or paid services required — static build, Vercel Hobby compatible.

Canonical URL: <https://ihsafy.vercel.app>

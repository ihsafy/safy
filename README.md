# Iqbal Hossain Safy — Portfolio

Personal portfolio site for **Iqbal Hossain Safy** — Software Engineer at Logic Software Limited · Web Developer · Machine Learning · Computer Vision.

Built with **React 19 + Vite**. Design direction: Contemporary Swiss Grid × Modern Digital Editorial × Premium Technology Portfolio. The layout uses modular asymmetric grids, a white/light-neutral base, deep charcoal text, neutral secondary surfaces, and a cobalt accent. Two sans-serif typefaces carry the hierarchy: Space Grotesk for display and Inter for body text. Motion is limited to short opacity and colour transitions; there is no 3D, no WebGL, and no animation library.

Content is centralised in `src/data/content.js`. The experience section lists exactly two roles: the current Logic Software Limited role and the East West University Science Club volunteer role.

## Run locally

```bash
npm install
npm run dev       # dev server
npm run build     # production build → dist/
npm run preview   # serve the production build
```

## Structure

```
index.html            # Vite entry + SEO metadata + JSON-LD
public/assets/        # favicons, portrait, project screenshot, certificate
src/
  App.jsx             # section composition
  hooks.js            # reveal (fail-safe), scroll-spy, Dhaka clock
  styles.css          # design system — tokens + all component styles
  components/         # Header, Hero, About, Experience, Education, Skills,
                      # Work, AiVision, Research, Achievements,
                      # ResearchProfiles, CertificateModal, Contact, Footer
  data/content.js     # ALL site content in one place
```

Edit `src/data/content.js` to update projects, experience, skills, research, and contact details.

### Reveal system (why the hero can no longer go blank)

Content is **visible by default**. JavaScript measures which elements are already on screen and only then adds `reveal-armed` to `<html>`, which is the sole switch that lets CSS hide below-the-fold elements for their entrance animation. If the script never runs, throws, or the observer never fires, everything stays visible; a 2.5 s timer also reveals anything still hidden. `prefers-reduced-motion` skips the animation entirely.

### Certificate image

The ICIDA 2025 certificate is stored as `.jpg` (not `.jfif`) so it is served with the correct `image/jpeg` content type. The original file is preserved outside the repository and was not modified. The lightbox opens from a real button, traps focus, closes on Escape or backdrop click, and restores focus on close.

### Research profiles

`ResearchProfiles` renders the two academic links (Google Scholar, ResearchGate) in the Research section. Both open in a new tab with `rel="noopener noreferrer"`. No citation counts, publication counts, or other metrics are displayed, because none were supplied.

### Mobile portability

The layout is responsive from 320px up. Standalone controls use 44px minimum touch targets, long strings use `overflow-wrap`, and the mobile menu closes on link selection or Escape. `color-scheme: light` keeps native controls readable.

## Deploy (Vercel)

- Framework: **Vite** (auto-detected)
- Build command: `npm run build`
- Output directory: `dist`
- No server, database, or paid services required — static build, Vercel Hobby compatible.

Canonical URL: <https://ihsafy.vercel.app>

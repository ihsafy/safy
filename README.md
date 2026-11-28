# Iqbal Hossain Safy — Portfolio

Personal portfolio site for **Iqbal Hossain Safy** — Software Engineer at Logic Software Limited · Web Developer · Machine Learning · Computer Vision · App Testing.

Built with **React 19 + Vite**. Design direction: restrained editorial — deep ink surfaces frame the page, warm paper surfaces carry long-form reading, one muted brick accent marks status and navigation, and two typefaces (Fraunces for display, Inter for text and labels) carry the hierarchy. Motion is limited to short opacity and color transitions; there is no 3D, no WebGL, and no animation library.

Content is centralised in `src/data/content.js`. The experience section lists the current Logic Software Limited role first, the preserved four-month software testing internship, and the East West University Science Club volunteer role.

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
                      # ResearchProfiles, CertificateModal, Contact, Footer,
                      # SecHead, TechIcon
  data/content.js     # ALL site content in one place
```

Edit `src/data/content.js` to update projects, experience, skills, research, and contact details.

### Reveal system (why the hero can no longer go blank)

Content is **visible by default**. JavaScript measures which elements are already
on screen and only then adds `reveal-armed` to `<html>`, which is the sole switch
that lets CSS hide below-the-fold elements for their entrance animation. If the
script never runs, throws, or the observer never fires, everything stays visible;
a 2.5 s timer also reveals anything still hidden. `prefers-reduced-motion` skips
the animation entirely.

### Technology icons

Logos come from [`simple-icons`](https://simpleicons.org) (CC0-1.0) as inline SVG.
Only named imports are used so Vite tree-shakes them, and every slug is verified
to exist in the installed version. Rows without a verified official mark render
as plain labels rather than substitute images.

### Certificate image

The ICIDA 2025 certificate is stored as `.jpg` (not `.jfif`) so it is served with
the correct `image/jpeg` content type. The original file is preserved outside the
repository and was not modified.

### Hero accent image

The image beneath the portrait in the hero is the file supplied by Iqbal, copied
unchanged into `public/assets/images/hero-car.avif`. It is a 3392×1908 (16:9)
AVIF; the markup declares those intrinsic dimensions and the CSS uses
`aspect-ratio` plus `object-fit: contain`, so the picture is never cropped or
stretched. It shares the right column's width with the portrait card, sitting at
a constant 340px maximum on desktop and scaling down with the viewport. The
earlier inline-SVG racing-car illustration and its frame have been removed.

### Research profiles

`ResearchProfiles` renders the two academic links (Google Scholar, ResearchGate)
as a compact panel inside the Research section. Both open in a new tab with
`rel="noopener noreferrer"`. No citation counts, publication counts, or other
metrics are displayed, because none were supplied.

### Mobile portability

The layout is responsive from 320px up, and the mobile experience is hardened
for touch browsers:

- `viewport-fit=cover` plus `env(safe-area-inset-*)` padding keeps the header,
  menu and footer clear of notches, rounded corners and the home indicator.
- The "MOBILE PORTABILITY" block in `styles.css` gives every standalone control
  (menu toggle, nav links, buttons, project links, footer links) a 44px minimum
  touch target. The rules are gated behind `max-width: 1000px`, so desktop
  sizing is unchanged.
- `-webkit-tap-highlight-color: transparent` removes the grey flash box on
  tapped links; `touch-action: manipulation` prevents double-tap zoom jumps.
- The mobile menu is capped at `min(32rem, calc(100dvh - 4.25rem))` and scrolls,
  so it can never clip on short or landscape phones.
- `overflow-wrap` guards on long strings keep URLs and titles from forcing a
  horizontal scroll; `color-scheme: light` keeps native controls readable in the
  paper sections.
- The web manifest uses the dark `#11161f` theme/background so the Android
  status bar and splash screen match the site.

## Deploy (Vercel)

- Framework: **Vite** (auto-detected)
- Build command: `npm run build`
- Output directory: `dist`
- No server, database, or paid services required — static build, Vercel Hobby compatible.

Canonical URL: <https://ihsafy.vercel.app>

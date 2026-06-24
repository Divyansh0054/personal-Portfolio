# Divyansh Sharma — Developer Portfolio

Personal portfolio website built to showcase my projects, skills, and experience as I prepare for Software Development Engineer roles in 2026.

**Live site:** [your-live-url.com](https://your-live-url.com)

---

## Built with

- **React + Vite** — component-based architecture with fast HMR in development
- **Tailwind CSS** — utility-first styling with a fully custom design token system
- **Framer Motion** — scroll-triggered animations, layout transitions, and micro-interactions

## Features

- Animated build terminal in the hero section with a live typewriter sequence
- Orbiting tech stack chips and floating code snippets around the hero visual
- Canvas-based particle field with `requestAnimationFrame` loop
- Dark / light mode toggle persisted to `localStorage`
- Cursor spotlight effect using `mousemove` + `requestAnimationFrame`
- Scroll progress indicator driven by Framer Motion spring physics
- Scroll-spy navigation with active section highlighting
- Fully responsive — mobile, tablet, desktop
- `prefers-reduced-motion` respected globally
- Contact form that opens Gmail compose with pre-filled subject and body

## Sections

Hero · About · Experience · Skills · Projects · Certifications · Achievements · Contact

---

## Architecture
src/

├── data/

│   └── content.js          # single source of truth for all content

├── context/

│   ├── ThemeContext.jsx     # ThemeProvider component

│   └── theme-context.js    # useTheme hook (split for fast refresh)

├── hooks/

│   ├── useScrollSpy.js     # active section detection on scroll

│   └── TypingRoles.jsx     # cycling typewriter effect

└── components/

├── Navbar.jsx           # sticky glass nav, scroll-spy, mobile menu

├── Hero.jsx             # headline, CTAs, socials

├── Terminal.jsx         # animated build-log typewriter

├── FloatingCode.jsx     # orbiting syntax-highlighted snippets

├── TechOrbit.jsx        # CSS orbit animation ring

├── Particles.jsx        # canvas particle field

├── About.jsx            # bio, fact grid, engineer ID card

├── Experience.jsx       # vertical timeline

├── Skills.jsx           # categorised interactive chip grid

├── Projects.jsx         # glassmorphism project cards

├── ProjectCover.jsx     # abstract icon-based cover art

├── Certifications.jsx   # certification cards

├── Achievements.jsx     # highlight cards

├── Contact.jsx          # form → Gmail compose

├── Footer.jsx

├── ScrollProgress.jsx   # spring-physics top progress bar

├── CursorSpotlight.jsx  # mouse-follow radial glow

├── BackgroundGrid.jsx   # animated CSS grid + blur overlay

├── BackToTop.jsx        # scroll-triggered floating button

└── SectionHeading.jsx   # shared heading with kicker label

## Design system

| Token | Value | Usage |
|---|---|---|
| `void` | `#0A0A0B` | Base background |
| `carbon` | `#131316` | Card/surface fill |
| `ash` | `#1E1E22` | Borders, dividers |
| `signal` | `#FF7733` | Accent, CTAs, active states |
| `ember` | `#FFA366` | Hover state for signal |
| `fog` | `#A1A1AA` | Muted/secondary text |
| `paper` | `#F5F5F4` | Primary text |

**Typography:** Space Grotesk (display), Inter (body), JetBrains Mono (code/labels)

All tokens are defined in `tailwind.config.js` and used as Tailwind utility classes throughout.

## Running locally

```bash
git clone https://github.com/divyansh0054/portfolio.git
cd portfolio
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

## Deploying

Static Vite build — deploy `dist/` to Vercel, Netlify, or GitHub Pages.

```bash
npm run build    # outputs to dist/
npm run preview  # preview production build locally
```

For Vercel or Netlify, point them at this repo with build command `npm run build` and output directory `dist` — it works out of the box.

---

## Connect

- **GitHub:** [github.com/divyansh0054](https://github.com/divyansh0054)
- **LinkedIn:** [linkedin.com/in/divyansh-sharma-6a9651290](https://www.linkedin.com/in/divyansh-sharma-6a9651290)
- **Email:** sharma.divyansh2005@gmail.com
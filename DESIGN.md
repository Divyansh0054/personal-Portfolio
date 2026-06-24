# Design strategy — why it's built this way

## 1. The core problem with the old version

The previous site used percentage skill bars, generic glass cards, and emoji-driven section headers — the exact visual language recruiters scan past instantly because every bootcamp portfolio template uses it. The fix isn't "more animation," it's a **signature element** that's specific to *this* candidate: a software + ML engineer.

## 2. Signature element

The hero replaces the old "animated coding monitor" with a **live build terminal** — a typed sequence (`whoami` → `cat stack.json` → `npm run build` → success) with real syntax-highlighted code snippets (a Flask route, a React hook, a model-scoring function) floating around it, and a thin ring of tech-stack chips orbiting at a slow, restrained speed. It's the one thing on the page that says "this person ships code" instead of "this person used a portfolio generator."

## 3. Color palette

| Token | Hex | Use |
|---|---|---|
| Void | `#0A0A0B` | Base background |
| Carbon | `#131316` | Card/surface fill |
| Ash | `#1E1E22` | Borders, dividers |
| Signal (accent) | `#FF7733` | CTAs, active states, glow — your original orange, kept |
| Ember | `#FFA366` | Hover state for Signal |
| Fog | `#A1A1AA` | Secondary/muted text |
| Paper | `#F5F5F4` | Primary text (off-white, not stark white — easier on the eyes at this contrast level) |

Light mode swaps in Cloud `#FAFAF8` / Mist `#F0F0EE` / Graphite `#18181B` while keeping Signal/Ember constant, so the brand color reads identically in both modes.

## 4. Typography

- **Space Grotesk** — display/headings. Geometric, slightly technical, the register used by Linear, Vercel, and similar dev-tool products.
- **Inter** — body copy. Neutral and highly legible at small sizes.
- **JetBrains Mono** — used functionally, not decoratively: section "kicker" labels, stat callouts, tech badges, the terminal itself. This reinforces "engineer" without resorting to a literal `<Code/>` icon everywhere.

## 5. Animation strategy

Restraint is the strategy. Three tiers:

1. **One-time reveals** — sections fade/slide in on scroll (`whileInView`, `once: true`) so re-scrolling doesn't replay animations annoyingly.
2. **Ambient/looping** — the hero terminal typing, orbiting tech chips, particle drift, glow pulses. All slow (6–26s loops) and low-amplitude so they read as "alive" rather than "busy."
3. **Micro-interactions** — hover lifts on cards, color shifts on links/chips, button hover states. Fast (150–300ms) and consistent everywhere.

`prefers-reduced-motion` is respected globally (see `index.css`), and the particle canvas degrades to a static frame for that case.

## 6. Component breakdown

```
App
├── ThemeProvider                context: dark/light, persisted
├── BackgroundGrid                fixed animated grid + radial fade
├── CursorSpotlight                mouse-follow glow (desktop only)
├── ScrollProgress                 top progress bar (Framer Motion spring)
├── Navbar                         glass, scroll-spy, mobile menu, theme toggle
├── Hero
│   ├── TypingRoles                 cycling role headline
│   ├── Terminal                    typed build-log sequence (signature element)
│   ├── FloatingCode                3 orbiting code-snippet cards
│   ├── TechOrbit                   CSS-only orbiting tech chips
│   └── Particles                   canvas particle field
├── About                          bio + stat grid + "engineer ID" card
├── Experience                     vertical timeline, scroll-staggered
├── Skills                         categorized chip grid (no % bars)
├── Projects                       card grid, ProjectCover abstract art, scroll reveal
├── Certifications
├── Achievements                   highlight cards + live GithubStats
├── Contact                        form → opens Gmail compose (kept your original flow)
├── Footer
└── BackToTop
```

## 7. What makes this read as "not a student portfolio"

- No percentage bars, no progress circles, no "X years of experience" badges.
- The hero visual is functional (a real build sequence), not decorative (a generic illustration).
- Stats and tech are shown in monospace, the way a terminal or `package.json` would show them — not in rounded pill-badge soup.
- Generous whitespace and a 2-weight type scale (Space Grotesk + Inter), the same restraint you'd see on Linear or Stripe's marketing pages, instead of cramming every section with icons and gradients.
- Skills are organized by *where they sit in a system* (frontend/backend/database/ML/tools) — framing that implicitly signals systems thinking, not just a list of buzzwords.

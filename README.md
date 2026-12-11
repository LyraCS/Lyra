# Gemilang Romadhona Putra | Portfolio (P4R Edition)

Personal developer portfolio for **Gemilang Romadhona Putra** (Full-Stack Web Developer & Data Engineer), built with React 19, Vite 6, and a Japanese Pop-Editorial visual system inspired by `p4re.jp` (Persona 4 Revival).

> Looking for the previous Persona 3 Reload style build? Switch to the [`p3r`](https://github.com/LyraCS/Lyra/tree/p3r) branch.

## Preview

### Desktop Hero
![Hero Desktop](docs/screenshots/hero-desktop.png)

### Selected Projects
![Selected Projects](docs/screenshots/projects-desktop.png)

### About & Credentials
![About & Credentials](docs/screenshots/about-desktop.png)

### Mobile View
![Mobile Hero](docs/screenshots/hero-mobile.png)

## Highlights

- **Design System (`design.md`):** Measured tokens derived from `p4re.jp` (`#fff300` yellow, `#1c1c21` charcoal, `#faf9f5` paper, `#00deff` cyan signal accents) paired with custom daytime sky, riverside town, and CRT studio backdrops.
- **Typography:** Uses the **Amrys** typeface (`Amrys Medium` for UI/body text and `Amrys Black Italic` for display headings).
- **Interactive Sections:**
  - **CRT Boot Intro:** First-visit `Tuning Channel` power-on screen with a `Skip Intro` control and `prefers-reduced-motion` support.
  - **Radial Channel Drawer:** Circular `clip-path` navigation overlay (`Escape` to close) with quick profile specs and direct links.
  - **Selected Projects:** Category filters, stack search with empty-state reset, circular medallion switcher, staggered preview collage, and a stack breakdown modal.
  - **Skills, About, Spec & Contact:** Channel-tabbed skills with evidence notes, expandable credentials accordion, quick-reference `Profile Spec` table, and one-click email copy.

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

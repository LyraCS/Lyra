# Lyra — Frontend Dev Hero

A single-viewport, editorial portfolio hero built with **React + TypeScript + Vite + Tailwind CSS**.

## ✨ Overview

A full-bleed, scroll-free hero that pairs a split black/white background with a scrollable Cormorant Garamond marquee, a cutout portrait overlay, and a staggered entrance choreography. The typography system splits three roles: Cormorant Garamond for display, Inter for UI/body, and IBM Plex Mono for fine labels.

## 🧱 Stack

- **Vite** + **React 19** + **TypeScript**
- **Tailwind CSS** for utility styling
- **Lucide React** for the mobile close icon
- Google Fonts: Cormorant Garamond, Inter, IBM Plex Mono

## 📱 Features

- Full-viewport hero (`100dvh`, no page scroll) with layered z-index composition
- Infinite dual-span marquee (`LYRA — FRONTEND DEV`) with 30s linear loop
- Desktop triple-column header (year, nav, socials) with animated hover underlines
- Mobile hamburger → right slide-in drawer with staggered link reveals, backdrop blur, and body scroll-lock
- Entrance animations (fade-in, rise, fade-up, line-grow) that respect `prefers-reduced-motion`
- Two-tone black/white footer with mirrored color handling per breakpoint

## 🚀 Quick start

```bash
npm install
npm run dev      # start dev server
npm run build    # production build
npm run preview  # preview the production build
```

## 🗂 Project structure

```
src/
  App.tsx        # the full hero component (layered composition + mobile drawer)
  index.css      # Tailwind, font loading, animations, browser-surface theming
  assets/        # bg.png (background), makoto.png (portrait cutout)
tailwind.config.js
index.html       # fonts, favicon, title
```

## 🙋 Links

- GitHub: https://github.com/LyraCS
- LinkedIn: https://www.linkedin.com/in/gemilangromadhonaputra/
- Instagram: https://instagram.com/gemmii._

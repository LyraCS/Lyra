# Persona 3 Reload Style Portfolio (React + Vite)

A clean-room React, Vite, and Framer Motion rebuild of a Persona 3 Reload pause-menu portfolio, structured around modular components, keyboard-first navigation, and a touch-friendly mobile fallback.

## Running Locally

```bash
npm install
npm run dev
```

Other scripts:

- `npm run build`: Production bundle via Vite
- `npm run verify`: Runs `scripts/verify.mjs` to validate wavy clip-path math and confirm no personal data from the original author remains

## Placeholders & Where to Replace Them

All copy, media paths, and section entries live in [`src/data/content.js`](src/data/content.js):

| Placeholder / Key | Location in `src/data/content.js` | What to Replace With |
|---|---|---|
| `YOUR NAME` | `PROFILE.name`, `ABOUT.paragraphs` | Your display name |
| `YOUR ROLE` | `PROFILE.role`, `ABOUT.paragraphs` | Your title or specialty |
| `YOUR LOCATION` | `ABOUT.paragraphs` | Your city or region |
| `YN` | `PROFILE.initials` | Your initials (used when `photoSrc` is empty) |
| `photoSrc` | `PROFILE.photoSrc` | Path or URL to your portrait image (for example `/media/profile.jpg`) |
| `MEDIA.*Video` | `MEDIA.introVideo`, `loopVideo`, `projectVideo`, `skillsVideo`, `aboutVideo`, `contactVideo` | Optional `.mp4` background videos placed in `public/media/`. When empty, a sea-blue CSS atmospheric backdrop is shown. |
| `PROJECT ONE` .. `PROJECT FIVE` | `PROJECTS` array | Your project titles, short subtitles, and live/repo `url` links |
| `YOUR PRIMARY STACK`, etc. | `SKILL_GROUPS` array | Your skills and proficiency levels (`0` to `100`) across the 4 tabs |
| `ABOUT.paragraphs` | `ABOUT.paragraphs` | Your bio paragraphs |
| `YOUR FAVORITE QUOTE GOES HERE.` / `QUOTE AUTHOR` | `ABOUT.quote`, `ABOUT.quoteAuthor` | Your chosen quote and attribution |
| `your.email@example.com` | `CONTACT.items` | Your email or additional contact channels (`href`, `provider`, `value`, `accent`) |

## Matched Behaviors from the Original

- **Loading Screen**: Full-screen sea-blue loading HUD with `0%` to `100%` RAF progress counter, skewed progress bar with red tip, and click/`Enter`/`Space` skip once ready.
- **Intro-to-Loop Background Flow**: Supports an intro video (`MEDIA.introVideo`) handing off cleanly to a looping background (`MEDIA.loopVideo`) at `duration - 0.08s` (or `ended`/`error`), pausing the loop while subpages are open.
- **Main Menu**: `activeIndex` state, rotated side watermark (`01` to `04`), staggered entrance (`0.5s` / `0.52s`), angled SVG options with dynamic `<mask>` color inversion (cyan base inverted to red over the white/pink pulsing selector wedge), and hover/click/keyboard sync.
- **Wavy Clip-Path Transitions**: 72-point dual-sine polygon `clipPath` reveal (`520ms`, `cubic-bezier(0.2, 1, 0.35, 1)`) from the selected option origin and close (`480ms`, `cubic-bezier(0.16, 1, 0.3, 1)`) back to the HUD exit button.
- **Dedicated Section Components**: `ProjectSection` (slanted `-22deg` Roman-numeral cards), `SkillsSection` (4 slanted tabs + segmented stat bars), `AboutSection` (left-docked chamfered profile card), and `ContactSection` (slanted SVG phone chassis with `MAIL` watermark and empty `No Message` slots).
- **Keyboard Navigation & URL Shortcuts**: `ArrowUp`/`W`, `ArrowDown`/`S`, `ArrowLeft`/`Q`, `ArrowRight`/`E`, `Enter`/`Space`/`A`/`B`, and `Escape`/`Backspace`, plus `?skip_loading=1`, `?select=0..3`, `?page=project|skills|about|contact`, and `?tab=...`.

## Additions & Accessibility Improvements

- **Mobile / Touch Fallback**: Replaces the original `< 1024px` "not supported" blocker with responsive layouts, tap-friendly `>= 44px` controls, and scrollable section views.
- **Sound Toggle (`useSound`)**: Synthesizes UI SFX with Web Audio API, muted by default, toggleable via the HUD `M` button or pressing `M`.
- **Keyboard Focus & Reduced Motion**: Visible `:focus-visible` outlines on every interactive control and `prefers-reduced-motion` support via Framer Motion `MotionConfig` and CSS media queries.

## License & Attribution Note

The reference repository (`https://github.com/Aiosssss/porto-persona3`) had no license (`license: null`). This project was rebuilt from observed structure, layout, and interaction behavior without copying the original author's personal data, unlicensed `.otf` fonts, video files, or audio files. Do not publish or redistribute this repository publicly without verifying the licensing and rights of any assets you add.

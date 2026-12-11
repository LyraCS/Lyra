# Design System Specification (`design.md`)

> Generated directly from measured visual/DOM evidence (`antislop-pixel`). Unmeasured values are omitted rather than guessed.

## 1. Source & Canvas
- **Mode:** Link capture
- **Source:** `https://p4re.jp/`
- **Viewport:** 1520x848 CSS px @ dsf 1.25 (full 1520x11610 CSS px)

## 2. CSS Tokens (`:root`)
Ready-to-use custom properties derived strictly from the measured evidence below (unmeasured categories are omitted):

```css
:root {
  --color-bg: #fff300;
  --color-surface-1: #2d2d2d;
  --color-surface-2: #ffc000;
  --color-surface-3: #ffffff;
  --color-surface-4: #cea519;
  --color-surface-5: #927412;
  --color-text: #000000;
  --color-text-2: #ffffff;
  --color-text-3: #2d2d2d;
  --color-text-4: #4f4f4f;
  --color-border: #fff980;
  --color-border-2: #e5e5e4;
  --color-border-3: #ffffff;
  --color-accent: #927412;
  --font-body: "M PLUS 1p", sans-serif;
  --font-display: Montserrat, sans-serif;
  --text-h1: 16px;
  --text-h2: 16px;
  --text-body: 26.9167px;
  --leading-body: 43.0667px;
  --radius-sm: 3.95833px;
  --radius-md: 6.33333px;
  --radius-lg: 12px;
  --radius-xl: 14.25px;
  --radius-pill: 50%;
  --space-gap-1: 4.75px;
  --space-gap-2: 6.33333px;
  --space-gap-3: 7.91667px;
  --space-gap-4: 8.70833px;
  --space-gap-5: 14.6854px;
  --shadow-1: rgb(255, 192, 0) 4px 4px 0px 0px;
  --shadow-2: rgb(255, 251, 173) 4px 4px 0px 0px;
  --shadow-3: rgb(255, 243, 0) 3.16667px 3.16667px 0px 0px;
}
```

## 3. Color Palette (Measured)
| Token / Hex | Role / Occurrence | Value |
|---|---|---|
| Surface / Fill | observed (24) | `#fff300` |
| Surface / Fill | observed (22) | `#2d2d2d` |
| Surface / Fill | observed (11) | `#ffc000` |
| Surface / Fill | observed (10) | `#ffffff` |
| Surface / Fill | observed (10) | `#cea519` |
| Surface / Fill | observed (8) | `#927412` |
| Surface / Fill | observed (7) | `#00deff` |
| Surface / Fill | observed (6) | `rgba(255, 255, 255, 0.14)` |
| Surface / Fill | observed (5) | `#e5e5e4` |
| Surface / Fill | observed (3) | `#000000` |
| Surface / Fill | observed (2) | `#d9d9d9` |
| Surface / Fill | observed (1) | `#575757` |
| Ink / Text | observed (58) | `#ffffff` |
| Ink / Text | observed (45) | `#2d2d2d` |
| Ink / Text | observed (30) | `#4f4f4f` |
| Ink / Text | observed (27) | `#fff300` |
| Ink / Text | observed (9) | `#927412` |
| Ink / Text | observed (6) | `#cea519` |
| Ink / Text | observed (5) | `#fff980` |
| Ink / Text | observed (1) | `#000000` |
| Border | observed (16) | `#fff980` |
| Border | observed (7) | `#e5e5e4` |
| Border | observed (5) | `#ffffff` |
| Border | observed (2) | `#cbc9b6` |
| Border | observed (1) | `#cea519` |

## 4. Typography
**Loaded / Detected Fonts:** `M PLUS 1p (400 normal)`, `M PLUS 1p (400 normal)`, `M PLUS 1p (400 normal)`, `M PLUS 1p (400 normal)`, `M PLUS 1p (400 normal)`, `M PLUS 1p (400 normal)`, `M PLUS 1p (400 normal)`, `M PLUS 1p (400 normal)`

| Element | Font Size | Weight | Line Height | Letter Spacing | Count |
|---|---|---|---|---|---|
| `<span>` | `16.625px` | `700` | `35.245px` | `0.665px` | 16 |
| `<p>` | `26.9167px` | `400` | `43.0667px` | `5.92167px` | 16 |
| `<span>` | `19px` | `700` | `19px` | `0.76px` | 13 |
| `<span>` | `66.5px` | `700` | `63.3333px` | `2.66px` | 12 |
| `<li>` | `16.625px` | `400` | `normal` | `0.665px` | 11 |
| `<dt>` | `14.25px` | `700` | `21.375px` | `normal` | 9 |
| `<li>` | `15.8333px` | `400` | `normal` | `0.633333px` | 6 |
| `<p>` | `14.25px` | `400` | `normal` | `normal` | 5 |
| `<p>` | `19px` | `700` | `normal` | `0.76px` | 4 |
| `<p>` | `14.25px` | `400` | `21.375px` | `normal` | 4 |
| `<p>` | `9.5px` | `400` | `14.25px` | `0.38px` | 4 |
| `<p>` | `42.75px` | `700` | `51.3px` | `1.71px` | 3 |
| `<h2>` | `30.0833px` | `700` | `30.0833px` | `6.01667px` | 3 |
| `<span>` | `11.0833px` | `700` | `16.625px` | `0.443333px` | 3 |

## 5. Layout, Radii, Elevation & Rhythm
- **Border Radii:** `6.33333px` (41x), `50%` (33x), `3.95833px` (17x), `12px` (15x), `14.25px` (8x), `45.125px` (4x), `39.5833px` (3x), `23.75px` (3x)
- **Flex/Grid Gaps:** `7.91667px` (14x), `18.2083px` (8x), `8.70833px` (5x), `6.33333px` (4x), `4.75px` (3x), `41.9583px` (3x), `15.8333px` (2x), `14.6854px` (2x)
- **Box Shadows:**
  - (6x) `rgb(255, 192, 0) 4px 4px 0px 0px`
  - (3x) `rgb(255, 251, 173) 4px 4px 0px 0px`
  - (3x) `rgb(255, 243, 0) 3.16667px 3.16667px 0px 0px`
  - (3x) `rgb(255, 251, 173) 3.16667px 3.16667px 0px 0px`
  - (2x) `rgb(255, 255, 255) -4.75px -5.54167px 0px 0px, rgb(45, 45, 45) 7.125px 3.95833px 0px 0px`
  - (2x) `rgba(254, 212, 41, 0.5) -6.33333px 6.33333px 0px 0px`

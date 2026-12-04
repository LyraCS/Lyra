# Mobile Optimization Report — P3R Portfolio

## Summary by Phase
- **Phase 0 (Baseline & Audit)**: Captured 1920x1080 and 1440x900 desktop baselines, captured iPhone 14 (390x844) before screenshots, recorded asset sizes and 28.14 MB baseline first-load transfer, and documented per-screen mobile issues below.

## Baseline Issues Found (Phase 0, iPhone 14 390x844)
- **Main Menu**: `.menu-column` uses `transform: scale(0.42)` making options tiny and crowded in the center; `object-position: center` crops out the character on portrait; GuideBar shows desktop keyboard key hints (`↑↓`, `ENTER`, `ESC`, `M`).
- **Skills**: Roster bar text (`9.9px` role, `12.5px` SKILLS, `13.1px` title) is below 14px and clipped horizontally; `Back to Menu` sits mid-page; GuideBar shows keyboard hints and overlaps lower content.
- **About**: Body paragraphs and bullets are `14.7px` (< 16px); `.p3r-about-quest-panel` uses `position: fixed`; content is clipped near the bottom arrow / GuideBar.
- **Projects**: List item 5 (`Asisten Skripsi Informatika`) is overlapped by the bottom GuideBar; subbar text is `13.1px`; Detail `PREV`/`NEXT` buttons are `40px` tall (< 44px); `PROJECT` badge is `11.5px`; description is `13.8px` (< 16px); `LIST` links are buttons instead of `<a>` elements and lower rows/buttons sit behind the GuideBar.
- **Contact**: Email, GitHub, and LinkedIn values truncate with ellipses (`gemilangroma...`, `github.com/Ly...`, `linkedin.com/i...`); no persistent Back button; GuideBar shows keyboard hints.
- **Assets & Performance**: First-load transfer on mobile is **28.14 MB** (12.93 MB `bg-intro.mp4` + 7.24 MB `bg-loop.mp4` + 8.44 MB `RodinPro-*.otf` fonts + 0.44 MB JS + 0.06 MB CSS + 0.11 MB poster + 0.28 MB SFX).

## Before vs After Metrics
| Metric | Before (Baseline) | After | Target |
|---|---:|---:|---:|
| First-load transfer (mobile) | 28.14 MB | TBD | <= 2.5 MB (>= 40% smaller) |
| LCP (4x CPU throttle) | 160 ms (local) | TBD | < 2.5 s |
| CLS | 0 | TBD | < 0.1 |
| Lighthouse Performance | UNTESTED | TBD | - |
| Lighthouse Accessibility | UNTESTED | TBD | - |
| Lighthouse Best Practices | UNTESTED | TBD | - |

## Acceptance Checklist
| ID | Requirement | Status | Evidence |
|---|---|---|---|
| X1 | No horizontal scroll, no clipped/overlapping content | PENDING | Phase 6 |
| X2 | Tap targets >= 44x44, text sizes >= 14px / 16px | PENDING | Phase 6 |
| X3 | Touch flows + Back button + browser Back in touch mode | PENDING | Phase 6 |
| X4 | Background & character visible and legible in portrait | PENDING | Phase 6 |
| X5 | Mobile perf targets & 60 fps at 4x throttle | PENDING | Phase 6 |
| X6 | Desktop screenshots identical to baseline (<= 0.5% diff) | PENDING | Phase 6 |
| X7 | Reduced motion, Save-Data, no-network-for-video | PENDING | Phase 6 |
| X8 | Production build passes, no audit/ref images ship | PENDING | Phase 6 |
| X9 | Committed on `P3R-mobile`, nothing pushed | PENDING | Phase 6 |

## Decisions
- **Credits section**: Confirmed via codebase search (`grep -ri "credit" src/ index.html`) that no Credits footer or Credits panel exists in this project; Credits checks are marked N/A rather than inventing unrequested UI/copy.
- **Offline Playwright / PNG diff**: Sandbox has no outbound network access, so `npm install -D playwright pixelmatch pngjs` could not reach npm. Used the repository's existing `./video/node_modules/playwright` with cached Chromium 159 and a zero-dependency Node `zlib` PNG differ (`.mobile-audit/pngDiff.mjs`). WebKit, Firefox, and `npx lighthouse` are marked UNTESTED with exact manual commands.
- **Local dist route fulfillment in audit**: Chromium in sandbox blocks `127.0.0.1` TCP connections (`ERR_ACCESS_DENIED`), so audit scripts serve `dist/` via Playwright `ctx.route` with Range support.

## Fallbacks
- None yet.

## Untested Items (Manual Verification)
- To be completed in Phase 6.

/**
 * Central motion system: durations, easings, springs, staggers, and distances.
 * Dev-only slow-motion mode (?motion=slow) is stripped from production builds.
 */

const SLOW_MULTIPLIER =
  import.meta.env.DEV &&
  typeof window !== "undefined" &&
  new URLSearchParams(window.location.search).get("motion") === "slow"
    ? 4
    : 1;

if (import.meta.env.DEV && SLOW_MULTIPLIER !== 1 && typeof document !== "undefined") {
  document.documentElement.style.setProperty("--motion-scale", String(SLOW_MULTIPLIER));
}

export function scaleDuration(seconds) {
  return seconds * SLOW_MULTIPLIER;
}

export function scaleSpring({ stiffness, damping, mass = 1 }) {
  if (SLOW_MULTIPLIER === 1) {
    return { type: "spring", stiffness, damping, mass };
  }
  return {
    type: "spring",
    stiffness: stiffness / (SLOW_MULTIPLIER * SLOW_MULTIPLIER),
    damping: damping / SLOW_MULTIPLIER,
    mass
  };
}

export function capStagger(index, stepSec = MOTION.stagger.item, maxTotal = MOTION.stagger.maxTotal) {
  return Math.min(index * stepSec, maxTotal);
}

export const MOTION = {
  durations: {
    enter: scaleDuration(0.32),
    exit: scaleDuration(0.22),
    select: scaleDuration(0.21),
    swapOut: scaleDuration(0.14),
    swapIn: scaleDuration(0.22),
    hover: scaleDuration(0.14),
    press: scaleDuration(0.09),
    reducedFade: scaleDuration(0.18),
    loadingExit: scaleDuration(0.34)
  },

  eases: {
    move: [0.22, 1, 0.36, 1],
    fade: [0, 0, 0.2, 1],
    overshoot: [0.18, 1.25, 0.32, 1],
    clipEnter: [0.38, 0.05, 0.22, 1],
    clipExit: [0.22, 1, 0.36, 1]
  },

  springs: {
    panel: scaleSpring({ stiffness: 210, damping: 26, mass: 0.9 }),
    selection: scaleSpring({ stiffness: 250, damping: 26, mass: 0.8 }),
    roster: scaleSpring({ stiffness: 230, damping: 27, mass: 0.85 }),
    contact: scaleSpring({ stiffness: 200, damping: 26, mass: 0.95 })
  },

  stagger: {
    item: scaleDuration(0.04),
    aboutSection: scaleDuration(0.04),
    maxTotal: scaleDuration(0.3),
    baseDelay: scaleDuration(0.06),
    watermarkDelay: scaleDuration(0.08)
  },

  distances: {
    menuEnterX: 36,
    panelEnterX: 72,
    panelEnterY: 15,
    skillListEnterX: 32,
    skillListExitX: -16,
    contentSwapY: 12,
    contentSwapX: 16,
    guideSwapX: 10,
    watermarkSlide: 24,
    rosterActiveX: 10,
    cardActiveX: 16,
    cardActiveScale: 1.03,
    contactEnterX: -220,
    contactEnterRotate: -11,
    contactRestRotate: -1.6,
    contactSkewX: -12.5
  },

  section: {
    enterDurationSec: scaleDuration(0.48),
    exitDurationSec: scaleDuration(0.34),
    timesEnter: [0, 0.32, 0.68, 1],
    timesExit: [0, 0.32, 0.68, 1],
    enterClipEase: [0.38, 0.05, 0.22, 1],
    exitClipEase: [0.22, 1, 0.36, 1],
    fadeEase: [0, 0, 0.2, 1],
    enterInitialOpacity: 0.45,
    reducedFadeSec: scaleDuration(0.18)
  },

  header: {
    enterX: -96,
    delaySec: scaleDuration(0.05),
    spring: scaleSpring({ stiffness: 220, damping: 28, mass: 0.9 }),
    fadeDurationSec: scaleDuration(0.32),
    fadeEase: [0, 0, 0.2, 1]
  }
};

export const MOBILE_MOTION = {
  ...MOTION,
  durations: {
    ...MOTION.durations,
    enter: scaleDuration(0.24),
    exit: scaleDuration(0.18),
    select: scaleDuration(0.16),
    swapOut: scaleDuration(0.11),
    swapIn: scaleDuration(0.18),
    loadingExit: scaleDuration(0.24)
  },
  stagger: {
    ...MOTION.stagger,
    item: scaleDuration(0.03),
    aboutSection: scaleDuration(0.03),
    maxTotal: scaleDuration(0.15),
    baseDelay: scaleDuration(0.03),
    watermarkDelay: scaleDuration(0.04)
  },
  distances: {
    ...MOTION.distances,
    menuEnterX: 22,
    panelEnterX: 42,
    panelEnterY: 9,
    skillListEnterX: 18,
    skillListExitX: -10,
    contentSwapY: 8,
    contentSwapX: 10,
    guideSwapX: 6,
    watermarkSlide: 14,
    rosterActiveX: 6,
    cardActiveX: 10,
    contactEnterX: -48,
    contactEnterRotate: -3,
    contactRestRotate: 0,
    contactSkewX: 0
  }
};

export function getMotion(isMobile) {
  return isMobile ? MOBILE_MOTION : MOTION;
}

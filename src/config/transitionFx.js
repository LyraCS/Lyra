import { MOTION } from "./motion";

export const TRANSITION_FX = {
  section: MOTION.section,
  header: MOTION.header,
  skills: {
    rosterActiveX: MOTION.distances.rosterActiveX,
    rosterSpring: MOTION.springs.roster,
    listDurationSec: MOTION.durations.select,
    listEase: MOTION.eases.move,
    activeBarSpring: MOTION.springs.selection
  },
  contact: {
    enterX: MOTION.distances.contactEnterX,
    enterRotate: MOTION.distances.contactEnterRotate,
    restRotate: MOTION.distances.contactRestRotate,
    skewX: MOTION.distances.contactSkewX,
    spring: MOTION.springs.contact,
    fadeDurationSec: MOTION.durations.enter,
    fadeEase: MOTION.eases.fade,
    rowStaggerSec: MOTION.stagger.item,
    rowDelayBaseSec: MOTION.stagger.baseDelay
  }
};

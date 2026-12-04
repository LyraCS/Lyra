import { memo } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { MOTION } from "../config/motion";

const WatermarkWord = memo(function WatermarkWord({ word, orientation = "vertical" }) {
  const prefersReduced = useReducedMotion();
  const d = MOTION.distances.watermarkSlide;
  const offset =
    orientation === "vertical"
      ? { x: -d, y: 0 }
      : orientation === "diagonal" || orientation === "top-right"
      ? { x: d, y: 0 }
      : { x: -d, y: 0 };

  return (
    <motion.div
      className="p3r-watermark-stage"
      aria-hidden="true"
      initial={prefersReduced ? { opacity: 0 } : { opacity: 0, x: offset.x, y: offset.y }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      transition={{
        duration: prefersReduced ? MOTION.durations.reducedFade : MOTION.durations.enter,
        delay: prefersReduced ? 0 : MOTION.stagger.watermarkDelay,
        ease: prefersReduced ? MOTION.eases.fade : MOTION.eases.move
      }}
    >
      <div className={`p3r-watermark-word p3r-watermark-word--${orientation}`}>
        {word}
      </div>
    </motion.div>
  );
});

export default WatermarkWord;

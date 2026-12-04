import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { MOTION } from "../config/motion";
import { PROFILE_PHOTO_480 } from "../data/assets";

export default function PhotoFrame({ photo, className = "" }) {
  const [hasError, setHasError] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    setHasError(false);
  }, [photo?.src]);

  if (!photo?.src || hasError) {
    return null;
  }

  const baseDelay = prefersReduced ? 0 : MOTION.stagger.baseDelay;
  const slideX = prefersReduced ? 0 : MOTION.distances.skillListEnterX;
  const slideY = prefersReduced ? 0 : -Math.round(MOTION.distances.skillListEnterX * 0.2);

  const enterBacking = prefersReduced
    ? { opacity: 1, transition: { duration: MOTION.durations.reducedFade, ease: MOTION.eases.fade } }
    : {
        opacity: 1,
        x: 0,
        y: 0,
        transition: {
          duration: MOTION.durations.enter,
          delay: baseDelay,
          ease: MOTION.eases.move
        }
      };

  const enterPhoto = prefersReduced
    ? { opacity: 1, transition: { duration: MOTION.durations.reducedFade, ease: MOTION.eases.fade } }
    : {
        opacity: 1,
        x: 0,
        y: 0,
        transition: {
          duration: MOTION.durations.enter,
          delay: baseDelay + MOTION.stagger.item,
          ease: MOTION.eases.move
        }
      };

  const exitFrame = prefersReduced
    ? { opacity: 0, transition: { duration: MOTION.durations.reducedFade, ease: MOTION.eases.fade } }
    : {
        opacity: 0,
        x: slideX,
        y: slideY,
        transition: {
          duration: MOTION.durations.exit,
          ease: MOTION.eases.fade
        }
      };

  return (
    <motion.div
      className={`p3r-photo-frame-wrap ${className}`.trim()}
      aria-hidden="true"
      exit={exitFrame}
    >
      <motion.span
        className="p3r-photo-frame-shadow"
        initial={prefersReduced ? { opacity: 0 } : { opacity: 0, x: slideX, y: slideY }}
        animate={enterBacking}
      />
      <motion.span
        className="p3r-photo-frame-backing"
        initial={prefersReduced ? { opacity: 0 } : { opacity: 0, x: slideX, y: slideY }}
        animate={enterBacking}
      />
      <motion.div
        className="p3r-photo-frame-card"
        initial={prefersReduced ? { opacity: 0 } : { opacity: 0, x: slideX, y: slideY }}
        animate={enterPhoto}
      >
        <img
          src={photo.src}
          srcSet={`${PROFILE_PHOTO_480} 480w, ${photo.src} 720w`}
          sizes="(max-width: 1024px) 220px, 20vw"
          alt=""
          width={photo.width || 720}
          height={photo.height || 960}
          decoding="async"
          className="p3r-photo-frame-img"
          style={photo.objectPosition ? { objectPosition: photo.objectPosition } : undefined}
          onError={() => setHasError(true)}
        />
      </motion.div>
    </motion.div>
  );
}

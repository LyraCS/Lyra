import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { MOTION } from "../config/motion";

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const targetRef = useRef(15);
  const currentRef = useRef(0);
  const completedRef = useRef(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    let rafId = 0;
    let cancelled = false;

    const finish = () => {
      if (completedRef.current || cancelled) return;
      completedRef.current = true;
      onComplete();
    };

    const tick = () => {
      if (cancelled) return;
      if (currentRef.current < targetRef.current) {
        const step = Math.max(1, Math.ceil((targetRef.current - currentRef.current) * 0.35));
        currentRef.current = Math.min(targetRef.current, currentRef.current + step);
        setProgress(currentRef.current);
      }

      if (currentRef.current >= 100) {
        setProgress(100);
        setIsLoaded(true);
        setTimeout(finish, prefersReduced ? 10 : 60);
      } else {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);

    const advance = async () => {
      targetRef.current = 55;
      try {
        if (document.fonts?.ready) {
          await Promise.race([
            document.fonts.ready,
            new Promise((r) => setTimeout(r, 120))
          ]);
        }
      } catch (_) {}
      if (!cancelled) {
        targetRef.current = 100;
      }
    };

    advance();

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
    };
  }, [onComplete, prefersReduced]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (isLoaded || e.key === "Enter" || e.key === " ") {
        if (!completedRef.current) {
          completedRef.current = true;
          onComplete();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isLoaded, onComplete]);

  const handleSkip = () => {
    if (!completedRef.current) {
      completedRef.current = true;
      onComplete();
    }
  };

  return (
    <motion.div
      id="loading-screen"
      className="p3r-loading-screen"
      role="progressbar"
      aria-label="Loading portfolio"
      aria-valuenow={progress}
      aria-valuemin={0}
      aria-valuemax={100}
      onClick={handleSkip}
      initial={{ opacity: 1, scale: 1 }}
      exit={
        prefersReduced
          ? {
              opacity: 0,
              transition: { duration: MOTION.durations.reducedFade, ease: MOTION.eases.fade }
            }
          : {
              opacity: 0,
              scale: 1.04,
              transition: { duration: MOTION.durations.loadingExit, ease: MOTION.eases.move }
            }
      }
    >
      <div className="loading-hud-bottom">
        <div className="loading-text-row">
          <h2 className="loading-title">
            NOW LOADING
            <span className="loading-dots" aria-hidden="true">
              <span>.</span>
              <span>.</span>
              <span>.</span>
            </span>
          </h2>
        </div>

        <div className="loading-bar-wrap">
          <div className="loading-track">
            <div
              className="loading-fill"
              style={{ transform: `scaleX(${progress / 100})` }}
            />
          </div>
          <div className="loading-percent">{progress}%</div>
        </div>
      </div>
    </motion.div>
  );
}

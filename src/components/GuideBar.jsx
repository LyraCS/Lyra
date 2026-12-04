import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { MOTION } from "../config/motion";
import { GUIDE, GUIDE_HINTS } from "../data/content";
import { useGuideState } from "../context/GuideContext";

export default function GuideBar({ isMuted, onToggleMute }) {
  const prefersReduced = useReducedMotion();
  const guide = useGuideState();

  const section = guide?.section;
  const state = guide?.state;
  const handlersRef = guide?.handlersRef;
  const entry = GUIDE[section]?.[state];

  if (!entry) return null;

  const enterTransition = prefersReduced
    ? { duration: MOTION.durations.reducedFade, ease: MOTION.eases.fade }
    : { duration: MOTION.durations.swapIn, ease: MOTION.eases.move };

  const exitTransition = prefersReduced
    ? { duration: MOTION.durations.reducedFade, ease: MOTION.eases.fade }
    : { duration: MOTION.durations.swapOut, ease: MOTION.eases.fade };

  const hintX = prefersReduced ? 0 : MOTION.distances.guideSwapX;

  return (
    <div
      className={`hud-controls hud-controls--right ${
        section === "skills" ? "hud-controls--skills" : ""
      }`}
    >
      {entry.text && (
        <div className="hud-command">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={`${section}-${state}-${entry.text}`}
              className="hud-command-text"
              aria-hidden="true"
              initial={prefersReduced ? { opacity: 0 } : { opacity: 0, x: hintX }}
              animate={{ opacity: 1, x: 0, transition: enterTransition }}
              exit={
                prefersReduced
                  ? { opacity: 0, transition: exitTransition }
                  : { opacity: 0, x: -hintX, transition: exitTransition }
              }
            >
              {entry.text}
            </motion.div>
          </AnimatePresence>
          <div className="hud-command-rule" aria-hidden="true">
            <span className="hud-command-label">Command</span>
            <span className="hud-command-line" />
          </div>
        </div>
      )}

      <div className="buttons-row">
        <AnimatePresence initial={false} mode="popLayout">
          {entry.hints.map((hintKey) => {
            if (hintKey === "mute") {
              if (typeof onToggleMute !== "function") return null;
              return (
                <motion.button
                  key="mute"
                  type="button"
                  className="control-item slink-hud-btn"
                  onClick={onToggleMute}
                  aria-pressed={!isMuted}
                  aria-label={isMuted ? "Unmute sound effects (M)" : "Mute sound effects (M)"}
                  initial={prefersReduced ? { opacity: 0 } : { opacity: 0, x: hintX }}
                  animate={{ opacity: 1, x: 0, transition: enterTransition }}
                  exit={
                    prefersReduced
                      ? { opacity: 0, transition: exitTransition }
                      : { opacity: 0, x: -hintX, transition: exitTransition }
                  }
                >
                  <div className="control-key" aria-hidden="true">
                    M
                  </div>
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={isMuted ? "muted" : "on"}
                      className="control-text"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1, transition: enterTransition }}
                      exit={{ opacity: 0, transition: exitTransition }}
                    >
                      {isMuted ? "Muted" : "Sound On"}
                    </motion.span>
                  </AnimatePresence>
                </motion.button>
              );
            }

            const def = GUIDE_HINTS[hintKey];
            if (!def) return null;

            const hasHandler =
              hintKey === "confirm" ||
              hintKey === "open" ||
              hintKey === "back" ||
              hintKey === "close" ||
              hintKey === "select" ||
              hintKey === "category" ||
              hintKey === "project";

            const content = (
              <>
                <div className="control-key" aria-hidden="true">
                  {def.key}
                </div>
                <span className="control-text">{def.label}</span>
              </>
            );

            if (hasHandler && handlersRef?.current?.[hintKey]) {
              return (
                <motion.button
                  key={hintKey}
                  type="button"
                  className="control-item slink-hud-btn"
                  onClick={() => handlersRef.current?.[hintKey]?.()}
                  aria-label={`${def.key}: ${def.label}`}
                  initial={prefersReduced ? { opacity: 0 } : { opacity: 0, x: hintX }}
                  animate={{ opacity: 1, x: 0, transition: enterTransition }}
                  exit={
                    prefersReduced
                      ? { opacity: 0, transition: exitTransition }
                      : { opacity: 0, x: -hintX, transition: exitTransition }
                  }
                >
                  {content}
                </motion.button>
              );
            }

            return (
              <motion.div
                key={hintKey}
                className="control-item"
                initial={prefersReduced ? { opacity: 0 } : { opacity: 0, x: hintX }}
                animate={{ opacity: 1, x: 0, transition: enterTransition }}
                exit={
                  prefersReduced
                    ? { opacity: 0, transition: exitTransition }
                    : { opacity: 0, x: -hintX, transition: exitTransition }
                }
              >
                {content}
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}

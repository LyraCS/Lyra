import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { MOTION } from "../config/motion";
import { GUIDE, GUIDE_HINTS } from "../data/content";
import { useGuideState } from "../context/GuideContext";
import { useDeviceMode } from "../hooks/useDeviceMode";

function SoundIcon({ muted }) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
      {muted ? (
        <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z" />
      ) : (
        <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" />
      )}
    </svg>
  );
}

export default function GuideBar({ isMuted, onToggleMute }) {
  const prefersReduced = useReducedMotion();
  const { isTouch } = useDeviceMode();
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
        {isTouch ? (
          <>
            {section !== "menu" && handlersRef?.current?.back && (
              <button
                type="button"
                className="control-item slink-hud-btn p3r-touch-hud-btn"
                onClick={() => handlersRef.current?.back?.()}
                aria-label="Go back"
              >
                <span aria-hidden="true">←</span>
                <span className="control-text">Back</span>
              </button>
            )}
            {typeof onToggleMute === "function" && (
              <button
                type="button"
                className="control-item slink-hud-btn p3r-touch-hud-btn"
                onClick={onToggleMute}
                aria-pressed={!isMuted}
                aria-label={isMuted ? "Unmute sound effects" : "Mute sound effects"}
              >
                <SoundIcon muted={isMuted} />
                <span className="control-text">{isMuted ? "Muted" : "Sound On"}</span>
              </button>
            )}
          </>
        ) : (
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
        )}
      </div>
    </div>
  );
}

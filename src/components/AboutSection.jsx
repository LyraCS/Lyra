import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { MOTION, capStagger } from "../config/motion";
import { ABOUT_BG_IMAGE, ABOUT_BG_IMAGE_ALT, pickRandomBg } from "../data/assets";
import {
  ABOUT_ENTRIES,
  ABOUT_STATUS_LABELS,
  ABOUT_WATERMARK_LABELS
} from "../data/content";
import { useGuide } from "../context/GuideContext";
import PhotoFrame from "./PhotoFrame";
import SectionShell from "./SectionShell";

function PinkChevron({ direction = "up" }) {
  return (
    <svg
      className={`p3r-about-arrow-svg p3r-about-arrow-svg--${direction}`}
      viewBox="0 0 64 28"
      width="56"
      height="24"
      aria-hidden="true"
    >
      {direction === "up" ? (
        <polygon
          points="32,3 60,23 50,25 32,12 14,25 4,23"
          fill="currentColor"
          stroke="#fefefe"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
      ) : (
        <polygon
          points="32,25 60,5 50,3 32,16 14,3 4,5"
          fill="currentColor"
          stroke="#fefefe"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
}

export default function AboutSection({ origin, onClose, onNavSound }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [bgImage] = useState(() => pickRandomBg(ABOUT_BG_IMAGE, ABOUT_BG_IMAGE_ALT));
  const [direction, setDirection] = useState(0);
  const [announcement, setAnnouncement] = useState("");
  const listboxRef = useRef(null);
  const bodyRef = useRef(null);
  const lastWheelRef = useRef(0);
  const touchStartRef = useRef(null);
  const prefersReduced = useReducedMotion();

  const totalEntries = ABOUT_ENTRIES.length;
  const entry = ABOUT_ENTRIES[activeIndex] || ABOUT_ENTRIES[0];
  const statusLabel = entry?.status ? ABOUT_STATUS_LABELS[entry.status] || "" : "";
  const watermarkText = entry?.status ? ABOUT_WATERMARK_LABELS[entry.status] || "" : "";
  const visibleSections = (entry?.sections || [])
    .filter(
      (section) =>
        Boolean(section?.text) || (Array.isArray(section?.items) && section.items.length > 0)
    )
    .slice(0, activeIndex === 0 ? 3 : 2);

  const hasPrev = activeIndex > 0;
  const hasNext = activeIndex < totalEntries - 1;

  const stepEntry = useCallback(
    (delta) => {
      const next = activeIndex + delta;
      if (next < 0 || next >= totalEntries) return;
      const nextEntry = ABOUT_ENTRIES[next];
      const nextStatus = nextEntry?.status ? ABOUT_STATUS_LABELS[nextEntry.status] || "" : "";
      setDirection(delta > 0 ? 1 : -1);
      setActiveIndex(next);
      setAnnouncement(
        `Entry ${next + 1} of ${totalEntries}, ${nextEntry.name}${nextStatus ? `, ${nextStatus}` : ""}`
      );
      onNavSound?.();
    },
    [activeIndex, totalEntries, onNavSound]
  );

  useGuide("about", "default", {
    select: () => stepEntry(hasNext ? 1 : -1),
    back: onClose
  });

  useEffect(() => {
    listboxRef.current?.focus({ preventScroll: true });
    const profilePhotoSrc = ABOUT_ENTRIES[0]?.photo?.src;
    if (profilePhotoSrc) {
      const preload = new Image();
      preload.decoding = "async";
      preload.src = profilePhotoSrc;
    }
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      const tag = e.target?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

      if (e.key === "ArrowDown") {
        e.preventDefault();
        stepEntry(1);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        stepEntry(-1);
      } else if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        // Left/Right intentionally do nothing on this screen
      } else if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [stepEntry, onClose]);

  const handleWheel = useCallback(
    (e) => {
      if (typeof window !== "undefined" && window.innerWidth < 1024) return;
      if (Math.abs(e.deltaY) < 8) return;
      const now = Date.now();
      if (now - lastWheelRef.current < 350) return;
      lastWheelRef.current = now;
      stepEntry(e.deltaY > 0 ? 1 : -1);
    },
    [stepEntry]
  );

  const handleTouchStart = useCallback((e) => {
    const touch = e.touches?.[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  }, []);

  const handleTouchEnd = useCallback(
    (e) => {
      const start = touchStartRef.current;
      touchStartRef.current = null;
      const touch = e.changedTouches?.[0];
      if (!start || !touch) return;
      const dx = start.x - touch.clientX;
      const dy = start.y - touch.clientY;
      if (Math.abs(dy) < 40 || Math.abs(dy) <= Math.abs(dx) * 1.2) return;

      const bodyEl = bodyRef.current;
      if (
        bodyEl &&
        bodyEl.contains(e.target) &&
        bodyEl.scrollHeight > bodyEl.clientHeight + 2
      ) {
        const atTop = bodyEl.scrollTop <= 1;
        const atBottom = bodyEl.scrollTop + bodyEl.clientHeight >= bodyEl.scrollHeight - 1;
        if ((dy > 0 && !atBottom) || (dy < 0 && !atTop)) return;
      }

      stepEntry(dy > 0 ? 1 : -1);
    },
    [stepEntry]
  );

  const headerOffsetY =
    direction === 0
      ? 0
      : direction > 0
      ? MOTION.distances.contentSwapY
      : -MOTION.distances.contentSwapY;
  const bodyOffsetY =
    direction === 0
      ? 0
      : direction > 0
      ? MOTION.distances.contentSwapY
      : -MOTION.distances.contentSwapY;

  return (
    <SectionShell
      id="about-page"
      ariaLabel="About Screen"
      title="ABOUT"
      image={bgImage}
      variant="about"
      origin={origin}
      hideHeader
      watermark={{ word: "ABOUT", orientation: "top-left" }}
    >
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {announcement}
      </div>

      <div
        ref={listboxRef}
        className="sr-only"
        role="listbox"
        tabIndex={0}
        aria-label="About entries"
        aria-activedescendant={`about-entry-opt-${activeIndex}`}
      >
        {ABOUT_ENTRIES.map((item, idx) => {
          const itemStatus = item.status ? ABOUT_STATUS_LABELS[item.status] || "" : "";
          const itemSections = (item.sections || []).filter(
            (s) => Boolean(s?.text) || (Array.isArray(s?.items) && s.items.length > 0)
          );
          return (
            <div
              key={item.name}
              id={`about-entry-opt-${idx}`}
              role="option"
              aria-selected={idx === activeIndex}
            >
              <span>{`/${idx + 1} ${item.name}`}</span>
              {item.period && <span>{` ${item.period}`}</span>}
              {itemStatus && <span>{` ${itemStatus}`}</span>}
              {item.photo?.alt && <span>{` ${item.photo.alt}`}</span>}
              {itemSections.map((sec) => (
                <div key={sec.heading}>
                  <span>{sec.heading}: </span>
                  {sec.text ? sec.text : sec.items.join(" ")}
                </div>
              ))}
            </div>
          );
        })}
      </div>

      <motion.div
        className="p3r-about-quest-stage"
        initial={
          prefersReduced
            ? { opacity: 0 }
            : { opacity: 0, x: -MOTION.distances.panelEnterX, y: MOTION.distances.panelEnterY }
        }
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{
          duration: prefersReduced ? MOTION.durations.reducedFade : MOTION.durations.enter,
          ease: prefersReduced ? MOTION.eases.fade : MOTION.eases.move
        }}
        onWheel={handleWheel}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div className="p3r-about-quest-visual" aria-hidden="true">
          <div className="p3r-about-quest-panel-edge" />

          <div className="p3r-about-quest-panel">
            <AnimatePresence mode="wait" initial={false}>
              {watermarkText && (
                <motion.div
                  key={watermarkText}
                  className="p3r-about-quest-watermark"
                  initial={{ opacity: 0 }}
                  animate={{
                    opacity: 1,
                    transition: {
                      duration: prefersReduced
                        ? MOTION.durations.reducedFade
                        : MOTION.durations.swapIn,
                      ease: MOTION.eases.fade
                    }
                  }}
                  exit={{
                    opacity: 0,
                    transition: {
                      duration: prefersReduced
                        ? MOTION.durations.reducedFade
                        : MOTION.durations.swapOut,
                      ease: MOTION.eases.fade
                    }
                  }}
                >
                  <span className="p3r-about-quest-watermark-text">{watermarkText}</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div
            className="p3r-about-scroll-track"
            style={{ "--entry-index": activeIndex, "--entry-count": totalEntries }}
          >
            <span className="p3r-about-scroll-thumb" />
          </div>

          <div className="p3r-about-quest-cols">
            <span className="p3r-about-col-label p3r-about-col-no">No.</span>
            <span className="p3r-about-col-label p3r-about-col-entry">Entry</span>
            <span className="p3r-about-col-label p3r-about-col-period">Period</span>
            <span className="p3r-about-col-label p3r-about-col-status">
              <span className="p3r-about-status-tri" aria-hidden="true" />
              Status
            </span>
          </div>

          <div className="p3r-about-quest-header">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeIndex}
                className="p3r-about-quest-header-inner"
                initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: headerOffsetY }}
                animate={{
                  opacity: 1,
                  y: 0,
                  transition: {
                    duration: prefersReduced ? MOTION.durations.reducedFade : MOTION.durations.swapIn,
                    ease: prefersReduced ? MOTION.eases.fade : MOTION.eases.move
                  }
                }}
                exit={
                  prefersReduced
                    ? {
                        opacity: 0,
                        transition: {
                          duration: MOTION.durations.reducedFade,
                          ease: MOTION.eases.fade
                        }
                      }
                    : {
                        opacity: 0,
                        y: -headerOffsetY,
                        transition: {
                          duration: MOTION.durations.swapOut,
                          ease: MOTION.eases.fade
                        }
                      }
                }
              >
                <span className="p3r-about-hdr-no">{`/${activeIndex + 1}`}</span>
                <span className="p3r-about-hdr-name">{entry.name}</span>
                {entry.period && <span className="p3r-about-hdr-period">{entry.period}</span>}
                {statusLabel && <span className="p3r-about-hdr-status">{statusLabel}</span>}
              </motion.div>
            </AnimatePresence>
          </div>

          <div ref={bodyRef} className="p3r-about-quest-body">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={activeIndex} className="p3r-about-quest-sections">
                {visibleSections.map((section, sIdx) => (
                  <motion.div
                    key={section.heading}
                    className="p3r-about-section"
                    initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: bodyOffsetY }}
                    animate={{
                      opacity: 1,
                      y: 0,
                      transition: {
                        duration: prefersReduced
                          ? MOTION.durations.reducedFade
                          : MOTION.durations.swapIn,
                        delay: prefersReduced ? 0 : capStagger(sIdx, MOTION.stagger.aboutSection),
                        ease: prefersReduced ? MOTION.eases.fade : MOTION.eases.move
                      }
                    }}
                    exit={
                      prefersReduced
                        ? {
                            opacity: 0,
                            transition: {
                              duration: MOTION.durations.reducedFade,
                              ease: MOTION.eases.fade
                            }
                          }
                        : {
                            opacity: 0,
                            y: -bodyOffsetY,
                            transition: {
                              duration: MOTION.durations.swapOut,
                              ease: MOTION.eases.fade
                            }
                          }
                    }
                  >
                    <h2 className="p3r-about-section-heading">{section.heading}</h2>
                    {section.text ? (
                      <p className="p3r-about-paragraph">{section.text}</p>
                    ) : (
                      <ul className="p3r-about-bullet-list">
                        {section.items.map((item, iIdx) => (
                          <li key={iIdx} className="p3r-about-bullet-item">
                            {item}
                          </li>
                        ))}
                      </ul>
                    )}
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {entry.photo?.src && (
            <PhotoFrame
              key={`about-photo-${activeIndex}`}
              photo={entry.photo}
              className="p3r-about-photo-slot"
            />
          )}
        </AnimatePresence>

        <button
          type="button"
          className="p3r-about-mobile-back"
          onClick={onClose}
          aria-label="Back to main menu"
        >
          Back
        </button>

        <button
          type="button"
          className={`p3r-about-arrow p3r-about-arrow--up ${!hasPrev ? "is-hidden" : ""}`}
          disabled={!hasPrev}
          aria-hidden={!hasPrev}
          tabIndex={hasPrev ? 0 : -1}
          aria-label="Previous entry"
          onClick={() => stepEntry(-1)}
        >
          <PinkChevron direction="up" />
        </button>

        <button
          type="button"
          className={`p3r-about-arrow p3r-about-arrow--down ${!hasNext ? "is-hidden" : ""}`}
          disabled={!hasNext}
          aria-hidden={!hasNext}
          tabIndex={hasNext ? 0 : -1}
          aria-label="Next entry"
          onClick={() => stepEntry(1)}
        >
          <PinkChevron direction="down" />
        </button>
      </motion.div>
    </SectionShell>
  );
}

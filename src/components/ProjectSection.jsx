import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { MOTION, capStagger } from "../config/motion";
import { PROJECTS_BG_IMAGE, PROJECTS_BG_IMAGE_ALT, pickRandomBg } from "../data/assets";
import { PROJECTS } from "../data/content";
import { useGuide } from "../context/GuideContext";
import { useDeviceMode } from "../hooks/useDeviceMode";
import SectionShell from "./SectionShell";
import WatermarkWord from "./WatermarkWord";

const ROMAN_NUMERALS = [
  "I",
  "II",
  "III",
  "IV",
  "V",
  "VI",
  "VII",
  "VIII",
  "IX",
  "X",
  "XI",
  "XII",
  "XIII",
  "XIV",
  "XV",
  "XVI",
  "XVII",
  "XVIII",
  "XIX",
  "XX"
];

const LIST_WINDOW_SIZE = 5;

function toRoman(index) {
  return ROMAN_NUMERALS[index] || String(index + 1);
}

function getHostname(url) {
  if (!url) return "";
  try {
    return new URL(url).hostname;
  } catch {
    return url;
  }
}

export default function ProjectSection({
  origin,
  onClose,
  onNavSound,
  onConfirmSound,
  onSublevelChange,
  registerBackHandler
}) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [windowStart, setWindowStart] = useState(0);
  const [viewMode, setViewMode] = useState("list"); // "list" | "detail"
  const [detailRowIdx, setDetailRowIdx] = useState(0);
  const [announcement, setAnnouncement] = useState("");
  const [bgImage] = useState(() =>
    pickRandomBg(PROJECTS_BG_IMAGE, PROJECTS_BG_IMAGE_ALT)
  );
  const rowRefs = useRef([]);
  const detailHeadingRef = useRef(null);
  const touchStartRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const { isTouch } = useDeviceMode();

  const isDetail = viewMode === "detail";
  const project = PROJECTS[selectedIdx] || PROJECTS[0];
  const projectNumeral = toRoman(selectedIdx);

  const detailRows = useMemo(() => {
    if (!project) return [];
    const stackRows = (project.stack || [])
      .filter((s) => s?.name)
      .map((s) => ({
        kind: "stack",
        name: s.name,
        note: s.note || "",
        url: ""
      }));
    const linkRows = (project.links || [])
      .filter((l) => l?.label && l?.url)
      .map((l) => ({
        kind: "link",
        name: l.label,
        note: getHostname(l.url),
        url: l.url
      }));
    return [...stackRows, ...linkRows];
  }, [project]);

  const activeDetailRow = detailRows[detailRowIdx] || null;
  const screenshots = (project?.screenshots || []).filter(Boolean).slice(0, 4);

  const selectProject = useCallback(
    (idx, shouldFocus = false) => {
      if (idx < 0 || idx >= PROJECTS.length) return;
      setSelectedIdx(idx);
      setWindowStart((prev) => {
        if (idx < prev) return idx;
        if (idx >= prev + LIST_WINDOW_SIZE) return idx - LIST_WINDOW_SIZE + 1;
        return prev;
      });
      const target = PROJECTS[idx];
      if (target) {
        setAnnouncement(`${toRoman(idx)} ${target.name}`);
      }
      onNavSound();
      if (shouldFocus) {
        rowRefs.current[idx]?.focus({ preventScroll: true });
      }
    },
    [onNavSound]
  );

  const openDetail = useCallback(
    (idx) => {
      const targetIdx = typeof idx === "number" ? idx : selectedIdx;
      const target = PROJECTS[targetIdx];
      if (!target) return;
      setSelectedIdx(targetIdx);
      setDetailRowIdx(0);
      setViewMode("detail");
      onSublevelChange?.(true);
      setAnnouncement(`Opened ${target.name} details`);
      onConfirmSound();
    },
    [selectedIdx, onConfirmSound, onSublevelChange]
  );

  const closeDetail = useCallback(
    (fromPopState = false) => {
      setViewMode("list");
      onSublevelChange?.(false, fromPopState);
      setAnnouncement(`Returned to project list, ${project?.name || ""} selected`);
      onNavSound();
    },
    [project?.name, onNavSound, onSublevelChange]
  );

  useEffect(() => {
    registerBackHandler?.(isDetail ? (fromPop) => closeDetail(fromPop) : null);
    return () => registerBackHandler?.(null);
  }, [isDetail, closeDetail, registerBackHandler]);

  const switchDetailProject = useCallback(
    (delta) => {
      const next = (selectedIdx + delta + PROJECTS.length) % PROJECTS.length;
      setSelectedIdx(next);
      setDetailRowIdx(0);
      setWindowStart((prev) => {
        if (next < prev) return next;
        if (next >= prev + LIST_WINDOW_SIZE) return next - LIST_WINDOW_SIZE + 1;
        return prev;
      });
      const target = PROJECTS[next];
      if (target) {
        setAnnouncement(`${toRoman(next)} ${target.name}`);
      }
      onNavSound();
    },
    [selectedIdx, onNavSound]
  );

  useEffect(() => {
    if (isDetail) {
      detailHeadingRef.current?.focus({ preventScroll: true });
    } else {
      rowRefs.current[selectedIdx]?.focus({ preventScroll: true });
    }
  }, [isDetail]);

  useEffect(() => {
    const onKeyDown = (e) => {
      const key = e.key.toLowerCase();
      if (isDetail) {
        if (e.key === "Escape" || key === "b" || e.key === "Backspace") {
          e.preventDefault();
          closeDetail();
        } else if (e.key === "ArrowLeft" || key === "a") {
          e.preventDefault();
          switchDetailProject(-1);
        } else if (e.key === "ArrowRight" || key === "d") {
          e.preventDefault();
          switchDetailProject(1);
        } else if ((e.key === "ArrowDown" || key === "s") && detailRows.length > 0) {
          e.preventDefault();
          setDetailRowIdx((prev) => (prev + 1) % detailRows.length);
          onNavSound();
        } else if ((e.key === "ArrowUp" || key === "w") && detailRows.length > 0) {
          e.preventDefault();
          setDetailRowIdx((prev) => (prev - 1 + detailRows.length) % detailRows.length);
          onNavSound();
        } else if (e.key === "Enter" || e.key === " ") {
          if (document.activeElement?.closest(".hud-controls")) return;
          if (activeDetailRow?.kind === "link" && activeDetailRow.url) {
            e.preventDefault();
            onConfirmSound();
            window.open(activeDetailRow.url, "_blank", "noopener,noreferrer");
          }
        }
        return;
      }

      if (e.key === "Escape" || key === "b" || e.key === "Backspace") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown" || key === "s") {
        e.preventDefault();
        selectProject((selectedIdx + 1) % PROJECTS.length, true);
      } else if (e.key === "ArrowUp" || key === "w") {
        e.preventDefault();
        selectProject((selectedIdx - 1 + PROJECTS.length) % PROJECTS.length, true);
      } else if (e.key === "Enter" || e.key === " ") {
        if (document.activeElement?.closest(".hud-controls")) return;
        e.preventDefault();
        openDetail(selectedIdx);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [
    isDetail,
    selectedIdx,
    detailRows.length,
    activeDetailRow,
    selectProject,
    openDetail,
    closeDetail,
    switchDetailProject,
    onClose,
    onNavSound,
    onConfirmSound
  ]);

  const isWindowed = PROJECTS.length > LIST_WINDOW_SIZE;
  const visibleProjects = isWindowed
    ? PROJECTS.slice(windowStart, windowStart + LIST_WINDOW_SIZE)
    : PROJECTS;

  const scrollThumbPct = isWindowed
    ? (windowStart / (PROJECTS.length - LIST_WINDOW_SIZE)) * 42
    : 0;

  const projectGuideState = !isDetail
    ? "list"
    : !activeDetailRow
    ? "detailEmpty"
    : activeDetailRow.kind === "link"
    ? "detailLink"
    : "detailStack";

  useGuide("projects", projectGuideState, {
    select: () => {
      if (!isDetail) {
        selectProject((selectedIdx + 1) % PROJECTS.length, true);
      } else if (detailRows.length > 0) {
        setDetailRowIdx((prev) => (prev + 1) % detailRows.length);
        onNavSound();
      }
    },
    project: () => switchDetailProject(1),
    confirm: () => openDetail(selectedIdx),
    open: () => {
      if (activeDetailRow?.kind === "link" && activeDetailRow.url) {
        onConfirmSound();
        window.open(activeDetailRow.url, "_blank", "noopener,noreferrer");
      }
    },
    back: () => (isDetail ? closeDetail() : onClose())
  });

  return (
    <SectionShell
      id="project-page"
      ariaLabel={isDetail ? "Project Detail Screen" : "Projects List Screen"}
      image={bgImage}
      variant="project"
      origin={origin}
      hideHeader
      watermark={
        isDetail ? null : { word: "PROJECTS", orientation: "diagonal" }
      }
    >
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {announcement}
      </div>

      {!isDetail ? (
        <div className="p3r-proj-list-screen">
          <h1 className="p3r-proj-list-heading">LIST</h1>

          <div className="p3r-proj-list-area">
            {isWindowed && (
              <div className="p3r-proj-scroll-bars" aria-hidden="true">
                <span className="p3r-proj-scroll-track" />
                <span
                  className="p3r-proj-scroll-thumb"
                  style={{ transform: `translateY(${scrollThumbPct}%)` }}
                />
              </div>
            )}

            <div
              className="p3r-proj-bars"
              role="listbox"
              aria-label="Project List"
              aria-activedescendant={`proj-opt-${selectedIdx}`}
            >
              {visibleProjects.map((item, visibleIdx) => {
                const realIdx = isWindowed ? windowStart + visibleIdx : visibleIdx;
                const isSelected = realIdx === selectedIdx;
                const numeral = toRoman(realIdx);

                return (
                  <motion.button
                    key={item.name}
                    ref={(el) => {
                      rowRefs.current[realIdx] = el;
                    }}
                    id={`proj-opt-${realIdx}`}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    className={`p3r-proj-bar ${isSelected ? "selected" : ""}`}
                    style={{ "--row-idx": visibleIdx }}
                    initial={
                      prefersReduced
                        ? { opacity: 0 }
                        : { opacity: 0, x: -MOTION.distances.panelEnterX * 0.55 }
                    }
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: prefersReduced
                        ? MOTION.durations.reducedFade
                        : MOTION.durations.enter,
                      delay: prefersReduced ? 0 : capStagger(visibleIdx),
                      ease: prefersReduced ? MOTION.eases.fade : MOTION.eases.move
                    }}
                    onMouseEnter={() => {
                      if (!isTouch && selectedIdx !== realIdx) selectProject(realIdx);
                    }}
                    onFocus={() => {
                      if (selectedIdx !== realIdx) selectProject(realIdx);
                    }}
                    onClick={() => openDetail(realIdx)}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId={prefersReduced ? undefined : "p3r-proj-active-bg"}
                        className="p3r-proj-bar-bg--active"
                        aria-hidden="true"
                        transition={
                          prefersReduced
                            ? { duration: MOTION.durations.reducedFade, ease: MOTION.eases.fade }
                            : MOTION.springs.selection
                        }
                      />
                    )}

                    <span className="p3r-proj-bar-inner">
                      <span className="p3r-proj-bar-top">
                        <span className="p3r-proj-card-icon" aria-hidden="true">
                          <span className="p3r-proj-card-num">{numeral}</span>
                        </span>

                        <span className="p3r-proj-bar-title">{item.name}</span>

                        {item.year && (
                          <span className="p3r-proj-year-block">
                            <span className="p3r-proj-year-lbl">YEAR</span>
                            <span className="p3r-proj-year-num">{item.year}</span>
                          </span>
                        )}
                      </span>

                      {item.summary && (
                        <span className="p3r-proj-subbar">
                          <span className="p3r-proj-subbar-text">{item.summary}</span>
                        </span>
                      )}
                    </span>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        <div className="p3r-proj-detail-screen">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedIdx}
              className="p3r-proj-detail-layout"
              onTouchStart={(e) => {
                const t = e.touches?.[0];
                if (t) touchStartRef.current = { x: t.clientX, y: t.clientY };
              }}
              onTouchEnd={(e) => {
                const start = touchStartRef.current;
                touchStartRef.current = null;
                const t = e.changedTouches?.[0];
                if (!start || !t) return;
                const dx = start.x - t.clientX;
                const dy = start.y - t.clientY;
                if (Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(dy) * 1.25) {
                  switchDetailProject(dx > 0 ? 1 : -1);
                }
              }}
              initial={prefersReduced ? { opacity: 0 } : { opacity: 0, x: MOTION.distances.contentSwapX }}
              animate={{
                opacity: 1,
                x: 0,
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
                      x: -MOTION.distances.contentSwapX,
                      transition: {
                        duration: MOTION.durations.swapOut,
                        ease: MOTION.eases.fade
                      }
                    }
              }
            >
              <div className="p3r-proj-detail-left">
                <div className="p3r-proj-detail-header">
                  <WatermarkWord word="PROJECTS" orientation="top-left" />

                  <div className="p3r-proj-header-card-wrap">
                    <div className="p3r-proj-header-card">
                      <div className="p3r-proj-detail-band">
                        <button
                          ref={detailHeadingRef}
                          type="button"
                          className="p3r-proj-nav-btn p3r-proj-nav-btn--prev"
                          onClick={() => switchDetailProject(-1)}
                          aria-label="Previous project"
                        >
                          <span className="p3r-proj-chevrons" aria-hidden="true">
                            «
                          </span>
                          <span>PREV</span>
                        </button>

                        {project.type ? (
                          <span className="p3r-proj-detail-type">{project.type}</span>
                        ) : (
                          <span className="p3r-proj-detail-type" aria-hidden="true" />
                        )}

                        <button
                          type="button"
                          className="p3r-proj-nav-btn p3r-proj-nav-btn--next"
                          onClick={() => switchDetailProject(1)}
                          aria-label="Next project"
                        >
                          <span>NEXT</span>
                          <span className="p3r-proj-chevrons" aria-hidden="true">
                            »
                          </span>
                        </button>
                      </div>

                      <div className="p3r-proj-detail-panel">
                        <span className="p3r-proj-detail-tag" aria-hidden="true">
                          <span>PROJECT</span>
                        </span>

                        <div className="p3r-proj-detail-panel-row">
                          <h1 className="p3r-proj-detail-name">{project.name}</h1>

                          <div className="p3r-proj-detail-year">
                            <span className="p3r-proj-detail-year-lbl">YEAR</span>
                            <span className="p3r-proj-detail-year-num">
                              {project.year || projectNumeral}
                            </span>
                          </div>
                        </div>

                        <div
                          className="p3r-proj-pips"
                          aria-label={`Project ${selectedIdx + 1} of ${PROJECTS.length}`}
                        >
                          {PROJECTS.map((p, i) => (
                            <span
                              key={p.name}
                              className={`p3r-proj-pip ${i === selectedIdx ? "active" : ""}`}
                              aria-hidden="true"
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {project.description && (
                  <p className="p3r-proj-detail-desc">{project.description}</p>
                )}

                {detailRows.length > 0 && (
                  <div className="p3r-proj-detail-list-wrap">
                    <div className="p3r-proj-detail-list-label">LIST</div>
                    <div
                      className="p3r-proj-detail-list"
                      role="listbox"
                      aria-label="Project tech stack and links"
                    >
                      {detailRows.map((row, idx) => {
                        const isRowSelected = idx === detailRowIdx;
                        if (row.kind === "link" && row.url) {
                          return (
                            <a
                              key={`${row.kind}-${row.name}`}
                              href={row.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              role="option"
                              aria-selected={isRowSelected}
                              className={`p3r-proj-detail-row p3r-proj-detail-row--link ${isRowSelected ? "selected" : ""}`}
                              onMouseEnter={() => {
                                if (!isTouch && detailRowIdx !== idx) {
                                  setDetailRowIdx(idx);
                                  onNavSound();
                                }
                              }}
                              onFocus={() => {
                                if (detailRowIdx !== idx) {
                                  setDetailRowIdx(idx);
                                  onNavSound();
                                }
                              }}
                              onClick={() => {
                                setDetailRowIdx(idx);
                                onConfirmSound();
                              }}
                            >
                              <span>{row.name}</span>
                              {isTouch && (
                                <span className="p3r-proj-link-arrow" aria-hidden="true">
                                  {" "}↗
                                </span>
                              )}
                            </a>
                          );
                        }
                        return (
                          <button
                            key={`${row.kind}-${row.name}`}
                            type="button"
                            role="option"
                            aria-selected={isRowSelected}
                            className={`p3r-proj-detail-row ${isRowSelected ? "selected" : ""}`}
                            onMouseEnter={() => {
                              if (!isTouch && detailRowIdx !== idx) {
                                setDetailRowIdx(idx);
                                onNavSound();
                              }
                            }}
                            onFocus={() => {
                              if (detailRowIdx !== idx) {
                                setDetailRowIdx(idx);
                                onNavSound();
                              }
                            }}
                            onClick={() => {
                              setDetailRowIdx(idx);
                            }}
                          >
                            {row.name}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                <button
                  type="button"
                  className="p3r-proj-mobile-back"
                  onClick={closeDetail}
                >
                  ← Back to List
                </button>
              </div>

              <div className="p3r-proj-detail-right">
                {screenshots.length > 0 && (
                  <div className="p3r-proj-screens" aria-label="Project screenshots">
                    {screenshots.map((src, idx) => (
                      <div
                        key={`${src}-${idx}`}
                        className={`p3r-proj-screen-frame p3r-proj-screen-frame--${idx + 1}`}
                      >
                        <img
                          src={src}
                          alt={`${project.name} screenshot ${idx + 1}`}
                          loading="lazy"
                          decoding="async"
                          className="p3r-proj-screen-img"
                        />
                      </div>
                    ))}
                  </div>
                )}

                <AnimatePresence mode="wait" initial={false}>
                  {activeDetailRow && (
                    <motion.aside
                      key={activeDetailRow.name}
                      className="p3r-proj-info-panel"
                      aria-label="Selected item details"
                      initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 10 }}
                      animate={{
                        opacity: 1,
                        y: 0,
                        transition: {
                          duration: prefersReduced
                            ? MOTION.durations.reducedFade
                            : MOTION.durations.swapIn,
                          ease: prefersReduced ? MOTION.eases.fade : MOTION.eases.move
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
                      <div className="p3r-proj-info-wedge">
                        <span className="p3r-proj-info-name">{activeDetailRow.name}</span>
                      </div>
                      {activeDetailRow.note && (
                        <div className="p3r-proj-info-body">
                          <p className="p3r-proj-info-note">{activeDetailRow.note}</p>
                        </div>
                      )}
                    </motion.aside>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      )}
    </SectionShell>
  );
}

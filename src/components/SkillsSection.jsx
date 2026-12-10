import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { MOTION, capStagger } from "../config/motion";
import { SKILLS_BG_IMAGE, SKILLS_BG_IMAGE_ALT, pickRandomBg } from "../data/assets";
import { SKILL_GROUPS, SKILL_TABS } from "../data/content";
import { useGuide } from "../context/GuideContext";
import { useDeviceMode } from "../hooks/useDeviceMode";
import SectionShell from "./SectionShell";
import SkillIcon from "./SkillIcon";

const WEDGE_COLORS = [
  "var(--skills-wedge-cyan)",
  "var(--skills-wedge-magenta)",
  "var(--skills-wedge-blue)",
  "var(--skills-wedge-aqua)"
];

const CAT_ACCENT_COLORS = [
  "#5bf7ff",
  "#ff70f6",
  "#6cb2ff",
  "#04fff7"
];

function parseInitialSkillIndex(group) {
  if (typeof window === "undefined" || !group) return 0;
  const raw = parseInt(new URLSearchParams(window.location.search).get("skill"), 10);
  if (!Number.isNaN(raw) && raw >= 0 && raw < group.skills.length) {
    return raw;
  }
  return 0;
}

export default function SkillsSection({
  initialTab,
  origin,
  onClose,
  onNavSound,
  onConfirmSound,
  onSublevelChange,
  registerBackHandler
}) {
  const validInitialTab = SKILL_TABS.some((t) => t.id === initialTab)
    ? initialTab
    : SKILL_TABS[0].id;
  const initialGroup = useMemo(
    () => SKILL_GROUPS.find((g) => g.id === validInitialTab) || SKILL_GROUPS[0],
    [validInitialTab]
  );

  const [focusZone, setFocusZone] = useState("roster"); // "roster" (State A) | "list" (State B)
  const [activeTab, setActiveTab] = useState(validInitialTab);
  const [selectedIdx, setSelectedIdx] = useState(() => parseInitialSkillIndex(initialGroup));
  const [announcement, setAnnouncement] = useState("");
  const [bgImage] = useState(() => pickRandomBg(SKILLS_BG_IMAGE, SKILLS_BG_IMAGE_ALT));
  const [scrollMetrics, setScrollMetrics] = useState({
    visible: false,
    thumbTopPct: 0,
    thumbHeightPct: 100
  });
  const optionRefs = useRef([]);
  const tabRefs = useRef([]);
  const listRef = useRef(null);
  const lastPointerRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const { isTouch } = useDeviceMode();

  const isListFocus = focusZone === "list";
  const activeTabIdx = Math.max(
    0,
    SKILL_GROUPS.findIndex((g) => g.id === activeTab)
  );
  const group = SKILL_GROUPS[activeTabIdx] || SKILL_GROUPS[0];
  const activeCatAccent = CAT_ACCENT_COLORS[activeTabIdx % CAT_ACCENT_COLORS.length];
  const activeSkill = group.skills[selectedIdx] || group.skills[0];
  const maxSkillCount = useMemo(
    () => Math.max(...SKILL_GROUPS.map((g) => g.skills.length), 1),
    []
  );

  const hasPointerMoved = useCallback((e) => {
    const prev = lastPointerRef.current;
    const next = { x: e.clientX, y: e.clientY };
    lastPointerRef.current = next;
    if (!prev) return false;
    return Math.abs(prev.x - next.x) > 1 || Math.abs(prev.y - next.y) > 1;
  }, []);

  useEffect(() => {
    if (isListFocus) {
      optionRefs.current[selectedIdx]?.focus({ preventScroll: true });
    } else {
      tabRefs.current[activeTabIdx]?.focus({ preventScroll: true });
    }
  }, [isListFocus]);

  useEffect(() => {
    if (isListFocus) {
      optionRefs.current[selectedIdx]?.scrollIntoView({ block: "nearest" });
    }
  }, [selectedIdx, activeTab, isListFocus]);

  const syncScrollMetrics = useCallback(() => {
    const el = listRef.current;
    if (!el) return;
    const { scrollTop, scrollHeight, clientHeight } = el;
    const maxScroll = scrollHeight - clientHeight;
    if (maxScroll <= 2) {
      setScrollMetrics({ visible: false, thumbTopPct: 0, thumbHeightPct: 100 });
      return;
    }
    const thumbHeightPct = Math.max(18, Math.round((clientHeight / scrollHeight) * 100));
    const thumbTopPct = ((100 - thumbHeightPct) * scrollTop) / maxScroll;
    setScrollMetrics({ visible: true, thumbTopPct, thumbHeightPct });
  }, []);

  useEffect(() => {
    const idx = SKILL_TABS.findIndex((t) => t.id === activeTab);
    tabRefs.current[idx]?.scrollIntoView({ inline: "nearest", block: "nearest" });
  }, [activeTab]);

  useEffect(() => {
    const raf = requestAnimationFrame(syncScrollMetrics);
    window.addEventListener("resize", syncScrollMetrics);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", syncScrollMetrics);
    };
  }, [activeTab, group.skills.length, syncScrollMetrics]);

  const switchTab = useCallback(
    (tabId, shouldFocus = false) => {
      const nextIdx = SKILL_GROUPS.findIndex((g) => g.id === tabId);
      const nextGroup = SKILL_GROUPS[nextIdx];
      if (!nextGroup) return;
      if (tabId !== activeTab) {
        setActiveTab(tabId);
        setSelectedIdx(0);
        optionRefs.current = [];
        if (listRef.current) listRef.current.scrollTop = 0;
        setAnnouncement(
          `Category ${nextIdx + 1} of ${SKILL_GROUPS.length}, ${nextGroup.title}, ${nextGroup.skills.length} skills`
        );
        onNavSound();
      }
      if (shouldFocus) {
        tabRefs.current[nextIdx]?.focus({ preventScroll: true });
      }
    },
    [activeTab, onNavSound]
  );

  const enterListFocus = useCallback(
    (tabId = activeTab, skillIndex = 0) => {
      const targetGroupIdx = SKILL_GROUPS.findIndex((g) => g.id === tabId);
      const targetGroup = SKILL_GROUPS[targetGroupIdx] || group;
      const safeSkillIdx = Math.max(0, Math.min(skillIndex, targetGroup.skills.length - 1));
      if (tabId !== activeTab) {
        setActiveTab(tabId);
        optionRefs.current = [];
        if (listRef.current) listRef.current.scrollTop = 0;
      }
      setSelectedIdx(safeSkillIdx);
      setFocusZone("list");
      onSublevelChange?.(true);
      const skill = targetGroup.skills[safeSkillIdx];
      if (skill) {
        setAnnouncement(
          `Skill ${safeSkillIdx + 1} of ${targetGroup.skills.length}, ${skill.name}`
        );
      }
      onConfirmSound();
    },
    [activeTab, group, onConfirmSound, onSublevelChange]
  );

  const returnToRoster = useCallback(
    (tabId = activeTab, fromPopState = false) => {
      const targetIdx = SKILL_GROUPS.findIndex((g) => g.id === tabId);
      const targetGroup = SKILL_GROUPS[targetIdx] || group;
      if (tabId !== activeTab) {
        setActiveTab(tabId);
        setSelectedIdx(0);
        optionRefs.current = [];
        if (listRef.current) listRef.current.scrollTop = 0;
      }
      setFocusZone("roster");
      onSublevelChange?.(false, fromPopState);
      setAnnouncement(
        `Category ${targetIdx + 1} of ${SKILL_GROUPS.length}, ${targetGroup.title}, ${targetGroup.skills.length} skills`
      );
      onNavSound();
    },
    [activeTab, group, onNavSound, onSublevelChange]
  );

  useEffect(() => {
    registerBackHandler?.(isListFocus ? (fromPop) => returnToRoster(activeTab, fromPop) : null);
    return () => registerBackHandler?.(null);
  }, [isListFocus, activeTab, returnToRoster, registerBackHandler]);

  const prevTab = useCallback(() => {
    const idx = SKILL_TABS.findIndex((t) => t.id === activeTab);
    const next = (idx - 1 + SKILL_TABS.length) % SKILL_TABS.length;
    switchTab(SKILL_TABS[next].id, true);
  }, [activeTab, switchTab]);

  const nextTab = useCallback(() => {
    const idx = SKILL_TABS.findIndex((t) => t.id === activeTab);
    const next = (idx + 1) % SKILL_TABS.length;
    switchTab(SKILL_TABS[next].id, true);
  }, [activeTab, switchTab]);

  const selectSkill = useCallback(
    (idx, shouldFocus = false) => {
      if (idx === selectedIdx) return;
      setSelectedIdx(idx);
      const skill = group.skills[idx];
      if (skill) {
        setAnnouncement(`Skill ${idx + 1} of ${group.skills.length}, ${skill.name}`);
      }
      onNavSound();
      if (shouldFocus) {
        optionRefs.current[idx]?.focus({ preventScroll: true });
      }
    },
    [selectedIdx, group.skills, onNavSound]
  );

  useEffect(() => {
    const onKeyDown = (e) => {
      const key = e.key.toLowerCase();
      const count = group.skills.length;

      if (!isListFocus) {
        if (e.key === "Escape" || key === "b" || e.key === "Backspace") {
          e.preventDefault();
          onClose();
        } else if (e.key === "ArrowUp" || key === "w" || key === "q" || e.key === "ArrowLeft") {
          e.preventDefault();
          prevTab();
        } else if (e.key === "ArrowDown" || key === "s" || key === "e" || e.key === "ArrowRight") {
          e.preventDefault();
          nextTab();
        } else if (e.key === "Enter" || e.key === " ") {
          if (document.activeElement?.closest(".hud-controls")) return;
          e.preventDefault();
          enterListFocus(activeTab, 0);
        }
        return;
      }

      if (e.key === "Escape" || key === "b" || e.key === "Backspace") {
        e.preventDefault();
        returnToRoster(activeTab);
      } else if (e.key === "ArrowDown" || key === "s") {
        e.preventDefault();
        selectSkill((selectedIdx + 1) % count, true);
      } else if (e.key === "ArrowUp" || key === "w") {
        e.preventDefault();
        selectSkill((selectedIdx - 1 + count) % count, true);
      } else if (e.key === "Home") {
        e.preventDefault();
        selectSkill(0, true);
      } else if (e.key === "End") {
        e.preventDefault();
        selectSkill(count - 1, true);
      } else if (e.key === "Enter") {
        if (!document.activeElement?.closest(".hud-controls")) {
          e.preventDefault();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [
    isListFocus,
    activeTab,
    group.skills.length,
    selectedIdx,
    prevTab,
    nextTab,
    enterListFocus,
    returnToRoster,
    selectSkill,
    onClose
  ]);

  useGuide("skills", isListFocus ? "list" : "roster", {
    select: () =>
      isListFocus
        ? selectSkill((selectedIdx + 1) % group.skills.length, true)
        : nextTab(),
    confirm: () => enterListFocus(activeTab, 0),
    back: () => (isListFocus ? returnToRoster(activeTab) : onClose())
  });

  return (
    <SectionShell
      id="skill-page"
      ariaLabel="Skills Screen"
      image={bgImage}
      variant="skill"
      origin={origin}
      hideHeader
      watermark={{ word: "SKILLS", orientation: "vertical" }}
    >
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {announcement}
      </div>

      <h1 className="sr-only">Skills</h1>

      <div className={`p3r-skills-screen-grid ${isListFocus ? "is-list-focus" : "is-roster-focus"}`}>
        {/* Left Roster: 4 Category Bars */}
        <div
          className="p3r-skills-roster"
          role="tablist"
          aria-label="Skill Categories"
        >
          {SKILL_GROUPS.map((cat, idx) => {
            const isActive = cat.id === activeTab;
            const wedgeColor = WEDGE_COLORS[idx % WEDGE_COLORS.length];
            const catAccent = CAT_ACCENT_COLORS[idx % CAT_ACCENT_COLORS.length];
            const countStr = String(cat.skills.length).padStart(2, "0");
            const ratioPct = Math.round((cat.skills.length / maxSkillCount) * 100);

            return (
              <motion.button
                key={cat.id}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                type="button"
                role="tab"
                tabIndex={!isListFocus && isActive ? 0 : -1}
                aria-selected={isActive}
                className={`p3r-roster-bar ${isActive ? "active" : ""}`}
                style={{ "--cat-accent": catAccent, "--card-idx": idx }}
                initial={
                  prefersReduced
                    ? { opacity: 0 }
                    : { opacity: 0, x: -MOTION.distances.panelEnterX * 0.45 }
                }
                animate={{
                  opacity: 1,
                  x: !prefersReduced && isActive ? MOTION.distances.rosterActiveX : 0
                }}
                transition={{
                  x: MOTION.springs.roster,
                  opacity: {
                    duration: prefersReduced ? MOTION.durations.reducedFade : MOTION.durations.enter,
                    delay: prefersReduced ? 0 : capStagger(idx),
                    ease: MOTION.eases.fade
                  }
                }}
                onPointerMove={(e) => {
                  if (isTouch || e.pointerType !== "mouse" || !hasPointerMoved(e)) return;
                  if (isListFocus) {
                    returnToRoster(cat.id);
                  } else if (cat.id !== activeTab) {
                    switchTab(cat.id);
                  }
                }}
                onClick={() => {
                  if (isTouch && isListFocus) {
                    returnToRoster(cat.id);
                  } else {
                    enterListFocus(cat.id, 0);
                  }
                }}
              >
                <span className="p3r-roster-frame">
                  <span className="p3r-roster-inner">
                    <span className="p3r-roster-role" aria-hidden="true">
                      <span>{isActive ? "ACTIVE" : "CATEGORY"}</span>
                    </span>

                    <span
                      className="p3r-roster-wedge"
                      style={{ "--wedge-color": wedgeColor }}
                      aria-hidden="true"
                    >
                      <span className="p3r-roster-code">{cat.code}</span>
                    </span>

                    <span className="p3r-roster-title">
                      <span className="p3r-roster-title-text">{cat.title}</span>
                    </span>

                    <span className="p3r-roster-stat">
                      <span className="p3r-roster-stat-row">
                        <span className="p3r-roster-stat-lbl">SKILLS</span>
                        <span className="p3r-roster-stat-num">{countStr}</span>
                      </span>
                      <span className="p3r-roster-stat-track" aria-hidden="true">
                        <span
                          className="p3r-roster-stat-fill"
                          style={{ width: `${ratioPct}%` }}
                        />
                      </span>
                    </span>

                    <span className="card-red-accent" aria-hidden="true" />
                  </span>
                </span>
              </motion.button>
            );
          })}
        </div>

        {/* Top-Right Skill Panel + Info Line */}
        <div className="p3r-skills-right-col" style={{ "--cat-accent": activeCatAccent }}>
          <div className="p3r-skill-panel">
            <div className="p3r-skill-list-wrap">
              <motion.div
                ref={listRef}
                layoutScroll
                className="p3r-skill-list-scroll"
                onScroll={syncScrollMetrics}
              >
                <AnimatePresence mode="wait" onExitComplete={syncScrollMetrics}>
                  <motion.div
                    key={group.id}
                    className="p3r-skill-listbox"
                    role="listbox"
                    aria-label={group.title}
                    aria-activedescendant={
                      isListFocus ? `skill-opt-${group.id}-${selectedIdx}` : undefined
                    }
                    initial={
                      prefersReduced
                        ? { opacity: 0 }
                        : { opacity: 0, x: MOTION.distances.skillListEnterX }
                    }
                    animate={{
                      opacity: 1,
                      x: 0,
                      transition: {
                        duration: prefersReduced
                          ? MOTION.durations.reducedFade
                          : MOTION.durations.select,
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
                            x: MOTION.distances.skillListExitX,
                            transition: {
                              duration: MOTION.durations.swapOut,
                              ease: MOTION.eases.fade
                            }
                          }
                    }
                  >
                    {group.skills.map((skill, idx) => {
                      const isSelected = isListFocus && idx === selectedIdx;
                      const positionStr = String(idx + 1).padStart(2, "0");

                      return (
                        <button
                          key={skill.name}
                          ref={(el) => {
                            optionRefs.current[idx] = el;
                          }}
                          id={`skill-opt-${group.id}-${idx}`}
                          type="button"
                          role="option"
                          tabIndex={isSelected ? 0 : -1}
                          aria-selected={isSelected}
                          className={`p3r-skill-row ${isSelected ? "selected" : ""}`}
                          onPointerMove={(e) => {
                            if (isTouch || e.pointerType !== "mouse" || !hasPointerMoved(e)) return;
                            if (!isListFocus) {
                              enterListFocus(activeTab, idx);
                            } else if (idx !== selectedIdx) {
                              selectSkill(idx);
                            }
                          }}
                          onFocus={() => {
                            if (isListFocus && idx !== selectedIdx) {
                              selectSkill(idx);
                            }
                          }}
                          onClick={() => {
                            if (!isListFocus) {
                              enterListFocus(activeTab, idx);
                            } else {
                              selectSkill(idx);
                            }
                          }}
                        >
                          {isSelected && (
                            <motion.span
                              layoutId={
                                prefersReduced ? undefined : `p3r-skill-active-bar-${group.id}`
                              }
                              initial={prefersReduced ? false : { opacity: 0, x: 28 }}
                              animate={{ opacity: 1, x: 0 }}
                              className="p3r-skill-active-bar"
                              aria-hidden="true"
                              transition={
                                prefersReduced
                                  ? {
                                      duration: MOTION.durations.reducedFade,
                                      ease: MOTION.eases.fade
                                    }
                                  : MOTION.springs.selection
                              }
                            />
                          )}

                          <span className="p3r-skill-row-content">
                            <span className="p3r-skill-row-icon" aria-hidden="true">
                              <SkillIcon name={skill.name} />
                            </span>

                            <span className="p3r-skill-row-name">{skill.name}</span>

                            <span className="p3r-skill-row-pill" aria-hidden="true">
                              <span className="p3r-skill-row-num">{positionStr}</span>
                            </span>
                          </span>
                        </button>
                      );
                    })}
                  </motion.div>
                </AnimatePresence>
              </motion.div>

              {isListFocus && scrollMetrics.visible && (
                <div className="p3r-skill-scrollbar" aria-hidden="true">
                  <div
                    className="p3r-skill-scrollbar-thumb"
                    style={{
                      height: `${scrollMetrics.thumbHeightPct}%`,
                      transform: `translateY(${
                        (scrollMetrics.thumbTopPct / Math.max(scrollMetrics.thumbHeightPct, 1)) * 100
                      }%)`
                    }}
                  />
                </div>
              )}
            </div>
          </div>

          <AnimatePresence mode="wait">
            {isListFocus && activeSkill?.note && (
              <motion.aside
                key={`${group.id}-${activeSkill.name}`}
                className="p3r-skill-info"
                aria-label="Selected skill info"
                initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 8 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  transition: {
                    duration: prefersReduced ? MOTION.durations.reducedFade : MOTION.durations.swapIn,
                    ease: prefersReduced ? MOTION.eases.fade : MOTION.eases.move
                  }
                }}
                exit={{
                  opacity: 0,
                  transition: {
                    duration: prefersReduced ? MOTION.durations.reducedFade : MOTION.durations.swapOut,
                    ease: MOTION.eases.fade
                  }
                }}
              >
                <span className="p3r-skill-info-pill">Info</span>
                <p className="p3r-skill-info-text">{activeSkill.note}</p>
              </motion.aside>
            )}
          </AnimatePresence>

          <button
            type="button"
            className="p3r-skills-mobile-back"
            onClick={() => (isListFocus ? returnToRoster(activeTab) : onClose())}
          >
            {isListFocus ? "← Back to Categories" : "← Back to Menu"}
          </button>
        </div>
      </div>
    </SectionShell>
  );
}

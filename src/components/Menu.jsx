import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { MOTION, capStagger } from "../config/motion";
import { MENU_OPTIONS, PROFILE } from "../data/content";
import { useGuide } from "../context/GuideContext";
import { useDeviceMode } from "../hooks/useDeviceMode";

const SELECTOR_PATH = "M 24.853754, 93.31573 135.14625, 49.684266 114.14751, 97.331142 Z";
const SELECTOR_BG_PATH = "M 12.7428765,95.50088 144.25712,47.499123 116.75625,95.465764 Z";

export function getOptionOrigin(buttonEl, index) {
  if (buttonEl) {
    const r = buttonEl.getBoundingClientRect();
    if (r.width > 0 && r.height > 0) {
      return { x: r.left + r.width * 0.45, y: r.top + r.height * 0.5 };
    }
  }
  const fallbacks = [
    [0.62, 0.38],
    [0.6, 0.48],
    [0.58, 0.57],
    [0.57, 0.66]
  ];
  const [rx, ry] = fallbacks[index] || [0.56, 0.48];
  return { x: window.innerWidth * rx, y: window.innerHeight * ry };
}

export default function Menu({
  activeIndex,
  onChangeIndex,
  onConfirm,
  entered,
  isActive = true,
  onCloseHint,
  restoreFocusTick
}) {
  const buttonRefs = useRef([]);
  const tapTimerRef = useRef(null);
  const initiallyEnteredRef = useRef(entered);
  const prefersReduced = useReducedMotion();
  const { isMobileLayout, isTouch } = useDeviceMode();

  useEffect(() => {
    return () => {
      if (tapTimerRef.current) clearTimeout(tapTimerRef.current);
    };
  }, []);

  const activeOption = MENU_OPTIONS[activeIndex] || MENU_OPTIONS[0];
  useGuide(
    "menu",
    activeOption?.id || "project",
    {
      select: () => onChangeIndex((activeIndex + 1) % MENU_OPTIONS.length),
      confirm: () => {
        const origin = getOptionOrigin(buttonRefs.current[activeIndex], activeIndex);
        onConfirm(activeIndex, origin);
      },
      close: onCloseHint
    },
    isActive
  );

  useEffect(() => {
    if (restoreFocusTick > 0) {
      buttonRefs.current[activeIndex]?.focus({ preventScroll: true });
    }
  }, [restoreFocusTick, activeIndex]);

  const watermark = String(activeIndex + 1).padStart(2, "0");

  return (
    <>
      <div className="side-number" aria-hidden="true">
        <motion.span
          style={{ display: "inline-block" }}
          initial={
            initiallyEnteredRef.current
              ? false
              : prefersReduced
              ? { opacity: 0 }
              : { opacity: 0, x: -MOTION.distances.menuEnterX }
          }
          animate={entered ? { opacity: 1, x: 0 } : undefined}
          transition={{
            duration: prefersReduced ? MOTION.durations.reducedFade : MOTION.durations.enter,
            delay: prefersReduced ? 0 : MOTION.stagger.baseDelay,
            ease: prefersReduced ? MOTION.eases.fade : MOTION.eases.move
          }}
        >
          {watermark}
        </motion.span>
      </div>

      <motion.div
        className="menu-profile-header"
        aria-hidden="true"
        initial={
          initiallyEnteredRef.current
            ? false
            : prefersReduced
            ? { opacity: 0 }
            : { opacity: 0, x: MOTION.distances.menuEnterX * 2, skewX: -10 }
        }
        animate={entered ? { opacity: 1, x: 0, skewX: 0 } : undefined}
        transition={{
          duration: prefersReduced ? MOTION.durations.reducedFade : MOTION.durations.enter,
          delay: prefersReduced ? 0 : MOTION.stagger.baseDelay,
          ease: prefersReduced ? MOTION.eases.fade : MOTION.eases.move
        }}
      >
        <div className="profile-name-text">{PROFILE.shortName || PROFILE.name}</div>
        <div className="profile-role-text">{PROFILE.role}</div>
      </motion.div>

      <nav className="menu-column" aria-label="Main Menu">
        <div className="options-list">
          {MENU_OPTIONS.map((opt, index) => {
            const isSelected = index === activeIndex;
            const cleanName = opt.name.replace(/ /g, "");
            const scaleX = (cleanName.length * 0.4 + 0.85) * (opt.bannerScaleX || 1);
            const scaleY = (opt.bannerScaleY || 3.2) * 0.85;
            const selectorX = 475 - scaleX * 72;
            const selectorTransform = `translate(${selectorX}, 6) rotate(8, 0, 100) scale(${scaleX}, ${scaleY})`;
            const maskId = `selector-mask-${index}`;

            return (
              <motion.div
                key={opt.id}
                className={`option-item ${isSelected ? "selected" : ""}`}
                style={{ zIndex: isSelected ? 15 : opt.zIndex }}
                initial={
                  initiallyEnteredRef.current
                    ? false
                    : prefersReduced
                    ? { opacity: 0 }
                    : { opacity: 0, x: MOTION.distances.menuEnterX * 2, skewX: -10, scale: 0.96 }
                }
                animate={
                  entered
                    ? { opacity: 1, x: 0, skewX: 0, scale: 1 }
                    : undefined
                }
                transition={{
                  duration: prefersReduced ? MOTION.durations.reducedFade : MOTION.durations.enter,
                  delay: prefersReduced ? 0 : MOTION.stagger.baseDelay + capStagger(index),
                  ease: prefersReduced ? MOTION.eases.fade : MOTION.eases.move
                }}
              >
                <button
                  ref={(el) => {
                    buttonRefs.current[index] = el;
                  }}
                  type="button"
                  className="option-hitbox"
                  aria-label={`${opt.name}: ${opt.description}`}
                  aria-current={isSelected ? "true" : undefined}
                  onMouseEnter={() => {
                    if (!isTouch && activeIndex !== index) onChangeIndex(index);
                  }}
                  onFocus={() => {
                    if (!isTouch && activeIndex !== index) onChangeIndex(index);
                  }}
                  onClick={(e) => {
                    onChangeIndex(index);
                    const origin =
                      e.clientX > 0 || e.clientY > 0
                        ? { x: e.clientX, y: e.clientY }
                        : getOptionOrigin(buttonRefs.current[index], index);
                    if (isTouch) {
                      if (tapTimerRef.current) clearTimeout(tapTimerRef.current);
                      tapTimerRef.current = setTimeout(() => {
                        tapTimerRef.current = null;
                        onConfirm(index, origin);
                      }, 120);
                    } else {
                      onConfirm(index, origin);
                    }
                  }}
                />

                <svg
                  width="950"
                  height="200"
                  viewBox={isMobileLayout ? "210 42 530 120" : "0 0 950 200"}
                  xmlns="http://www.w3.org/2000/svg"
                  className="option-svg"
                  aria-hidden="true"
                  style={
                    isMobileLayout
                      ? undefined
                      : { transform: `translate(0px, ${opt.offsetY}px) rotate(${opt.rotation}deg)` }
                  }
                >
                  <defs>
                    <mask
                      id={maskId}
                      maskUnits="userSpaceOnUse"
                      maskContentUnits="userSpaceOnUse"
                      x="0"
                      y="0"
                      width="950"
                      height="200"
                    >
                      <rect width="100%" height="100%" fill="black" />
                      <g transform={selectorTransform} transformOrigin="left center">
                        <path fill="white" d={SELECTOR_PATH} />
                        <path
                          className="pulse-anim"
                          transformOrigin="52 100"
                          fill="white"
                          d={SELECTOR_BG_PATH}
                        />
                      </g>
                    </mask>
                  </defs>

                  <g className="selector-group" transform={selectorTransform} transformOrigin="left center">
                    <path
                      className="fill-pink pulse-anim"
                      transformOrigin="52 100"
                      d={SELECTOR_BG_PATH}
                    />
                    <path className="fill-fg" d={SELECTOR_PATH} />
                  </g>

                  <text
                    x="475"
                    y="122"
                    textAnchor="middle"
                    className={`option-text base-text ${opt.colorClass}`}
                    style={{ fontSize: opt.fontSize }}
                  >
                    {opt.name}
                  </text>

                  <g className="masked-red-group" mask={`url(#${maskId})`}>
                    <text
                      x="475"
                      y="122"
                      textAnchor="middle"
                      className="option-text fill-red"
                      style={{ fontSize: opt.fontSize }}
                    >
                      {opt.name}
                    </text>
                  </g>
                </svg>
              </motion.div>
            );
          })}
        </div>
      </nav>
    </>
  );
}

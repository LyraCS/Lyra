import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { MOTION, capStagger } from "../config/motion";
import { CONTACT_BG_IMAGE, CONTACT_BG_IMAGE_ALT, pickRandomBg } from "../data/assets";
import { CONTACT } from "../data/content";
import { useGuide } from "../context/GuideContext";
import { useDeviceMode } from "../hooks/useDeviceMode";
import SectionShell from "./SectionShell";

export default function ContactSection({
  origin,
  onClose,
  onNavSound
}) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [bgImage] = useState(() => pickRandomBg(CONTACT_BG_IMAGE, CONTACT_BG_IMAGE_ALT));
  const linkRefs = useRef([]);
  const prefersReduced = useReducedMotion();
  const { isTouch } = useDeviceMode();
  const activeCount = CONTACT.items.length;

  useEffect(() => {
    linkRefs.current[0]?.focus({ preventScroll: true });
  }, []);

  const selectRow = useCallback(
    (idx) => {
      if (idx === selectedIdx) return;
      setSelectedIdx(idx);
      onNavSound();
    },
    [selectedIdx, onNavSound]
  );

  useEffect(() => {
    const onKeyDown = (e) => {
      const key = e.key.toLowerCase();
      if (e.key === "Escape" || key === "b" || e.key === "Backspace") {
        e.preventDefault();
        onClose();
      } else if ((e.key === "ArrowDown" || key === "s") && activeCount > 0) {
        e.preventDefault();
        selectRow((selectedIdx + 1) % activeCount);
      } else if ((e.key === "ArrowUp" || key === "w") && activeCount > 0) {
        e.preventDefault();
        selectRow((selectedIdx - 1 + activeCount) % activeCount);
      } else if ((e.key === "Enter" || e.key === " ") && activeCount > 0) {
        if (document.activeElement?.closest(".hud-controls")) return;
        e.preventDefault();
        linkRefs.current[selectedIdx]?.click();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeCount, selectedIdx, selectRow, onClose]);

  const emptyCount = Math.max(0, CONTACT.totalSlots - activeCount);
  const selectedChannel = CONTACT.items[selectedIdx];
  const isEmailChannel =
    selectedChannel?.id === "email" || selectedChannel?.href?.startsWith("mailto:");
  const contactGuideState =
    activeCount === 0
      ? "empty"
      : isEmailChannel
      ? activeCount > 1
        ? "email"
        : "emailSingle"
      : activeCount > 1
      ? "link"
      : "linkSingle";

  useGuide("contact", contactGuideState, {
    select: () => {
      if (activeCount > 1) selectRow((selectedIdx + 1) % activeCount);
    },
    open: () => linkRefs.current[selectedIdx]?.click(),
    back: onClose
  });

  return (
    <SectionShell
      id="contact-page"
      ariaLabel="Contact Mail Screen"
      image={bgImage}
      variant="contact"
      origin={origin}
      hideHeader
      watermark={{ word: "CONTACT", orientation: "top-right" }}
    >
      <motion.div
        className="p3r-mail-phone-wrap"
        initial={
          prefersReduced
            ? { opacity: 0 }
            : {
                opacity: 0,
                x: MOTION.distances.contactEnterX,
                skewX: MOTION.distances.contactSkewX,
                rotate: MOTION.distances.contactEnterRotate
              }
        }
        animate={
          prefersReduced
            ? { opacity: 1 }
            : {
                opacity: 1,
                x: 0,
                skewX: MOTION.distances.contactSkewX,
                rotate: MOTION.distances.contactRestRotate
              }
        }
        transition={{
          x: MOTION.springs.contact,
          rotate: MOTION.springs.contact,
          opacity: {
            duration: prefersReduced ? MOTION.durations.reducedFade : MOTION.durations.enter,
            ease: MOTION.eases.fade
          }
        }}
      >
        <svg
          className="p3r-mail-chassis-svg"
          viewBox="0 0 880 860"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <polygon points="10,28 875,56 875,836 10,858" fill="#070a12" />
          <polygon
            points="22,50 832,96 828,806 18,838"
            fill="none"
            stroke="#ffffff"
            strokeWidth="4.5"
            strokeLinejoin="round"
          />
        </svg>

        <div className="p3r-mail-phone-card">
          <div className="p3r-mail-header-row">
            <h1 className="p3r-mail-watermark">{CONTACT.watermark}</h1>
          </div>

          <div className="p3r-mail-list-container" role="list" aria-label="Contact Channels">
            {CONTACT.items.map((item, idx) => {
              const isActive = idx === selectedIdx;
              const isExternal = !item.href.startsWith("mailto:");
              return (
                <motion.a
                  key={item.id}
                  ref={(el) => {
                    linkRefs.current[idx] = el;
                  }}
                  href={item.href}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                  className={`p3r-mail-row ${isActive ? "active" : ""}`}
                  role="listitem"
                  aria-label={`${item.provider}: ${item.value}`}
                  initial={
                    prefersReduced
                      ? { opacity: 0 }
                      : { opacity: 0, x: -MOTION.distances.menuEnterX }
                  }
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: prefersReduced ? MOTION.durations.reducedFade : MOTION.durations.enter,
                    delay: prefersReduced ? 0 : MOTION.stagger.baseDelay + capStagger(idx),
                    ease: prefersReduced ? MOTION.eases.fade : MOTION.eases.move
                  }}
                  onMouseEnter={() => {
                    if (!isTouch) selectRow(idx);
                  }}
                  onFocus={() => selectRow(idx)}
                >
                  <div
                    className="p3r-mail-icon-block p3r-mail-gmail"
                    style={item.accent ? { background: item.accent } : undefined}
                    aria-hidden="true"
                  >
                    <svg viewBox="0 0 24 24" width="34" height="34" fill="currentColor">
                      <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                    </svg>
                  </div>
                  <div className="p3r-mail-content-block">
                    <div className="p3r-mail-sender-row">
                      <svg
                        className="p3r-mail-env-icon"
                        width="18"
                        height="14"
                        viewBox="0 0 24 18"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path d="M22 0H2C0.9 0 0 0.9 0 2v14c0 1.1 0.9 2 2 2h20c1.1 0 2-.9 2-2V2c0-1.1-.9-2-2-2zm0 4.2l-10 6.3L2 4.2V2.5l10 6.3 10-6.3v1.7z" />
                      </svg>
                      <span className="p3r-mail-sender-name">{item.provider}</span>
                    </div>
                    <div className="p3r-mail-row-line" aria-hidden="true" />
                    <div className="p3r-mail-msg-text">{item.value}</div>
                  </div>
                </motion.a>
              );
            })}

            {Array.from({ length: emptyCount }).map((_, idx) => (
              <div
                key={`empty-${idx}`}
                className="p3r-mail-row p3r-mail-row-empty"
                aria-hidden="true"
              >
                <div className="p3r-mail-icon-block p3r-mail-empty-icon" />
                <div className="p3r-mail-content-block">
                  <div className="p3r-mail-sender-row" />
                  <div className="p3r-mail-row-line" />
                  <div className="p3r-mail-msg-text p3r-mail-empty-text">No Message</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </SectionShell>
  );
}

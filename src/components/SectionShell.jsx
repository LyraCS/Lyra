import { memo, useMemo, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { TRANSITION_FX } from "../config/transitionFx";
import { PROFILE } from "../data/content";
import { useDeviceMode } from "../hooks/useDeviceMode";
import { buildCloseKeyframes, buildRevealKeyframes } from "../utils/wavyClip";
import BackgroundVideo from "./BackgroundVideo";
import WatermarkWord from "./WatermarkWord";

const SectionShell = memo(function SectionShell({
  id,
  ariaLabel,
  title,
  image,
  video,
  videoSrc,
  variant = "project",
  origin,
  exitOrigin,
  hideHeader = false,
  darkProfileName = false,
  watermark,
  children
}) {
  const prefersReduced = useReducedMotion();
  const { isMobileLayout } = useDeviceMode();
  const sectionRef = useRef(null);
  const headerRef = useRef(null);

  const clips = useMemo(() => {
    if (isMobileLayout) return null;
    const w = typeof window !== "undefined" ? window.innerWidth : 1440;
    const h = typeof window !== "undefined" ? window.innerHeight : 900;
    const enterPt = origin || { x: w * 0.56, y: h * 0.48 };
    const exitPt = exitOrigin || {
      x: w - 120,
      y: h - 55
    };
    return {
      enter: buildRevealKeyframes(enterPt, w, h),
      exit: buildCloseKeyframes(exitPt, w, h)
    };
  }, [origin, exitOrigin, isMobileLayout]);

  const { section, header } = TRANSITION_FX;
  const imgDesktop = typeof image === "string" ? image : image?.desktop;
  const imgMobile = typeof image === "object" ? image?.mobile : null;

  return (
    <motion.section
      ref={sectionRef}
      id={id}
      className={`p3r-slink-screen p3r-${variant}-screen active`}
      role="region"
      aria-label={ariaLabel}
      initial={
        prefersReduced
          ? { opacity: 0 }
          : isMobileLayout
          ? { opacity: 0, x: 24 }
          : { clipPath: clips.enter[0], opacity: section.enterInitialOpacity }
      }
      animate={
        prefersReduced
          ? { opacity: 1, transition: { duration: section.reducedFadeSec, ease: section.fadeEase } }
          : isMobileLayout
          ? {
              opacity: 1,
              x: 0,
              transition: { duration: 0.24, ease: [0.22, 1, 0.36, 1] }
            }
          : {
              clipPath: clips.enter,
              opacity: 1,
              transition: {
                clipPath: {
                  duration: section.enterDurationSec,
                  times: section.timesEnter,
                  ease: section.enterClipEase
                },
                opacity: {
                  duration: section.enterDurationSec * 0.55,
                  ease: section.fadeEase
                }
              }
            }
      }
      exit={
        prefersReduced
          ? { opacity: 0, transition: { duration: section.reducedFadeSec, ease: section.fadeEase } }
          : isMobileLayout
          ? {
              opacity: 0,
              x: -18,
              transition: { duration: 0.18, ease: section.fadeEase }
            }
          : {
              clipPath: clips.exit,
              opacity: 0,
              transition: {
                clipPath: {
                  duration: section.exitDurationSec,
                  times: section.timesExit,
                  ease: section.exitClipEase
                },
                opacity: {
                  duration: section.exitDurationSec * 0.85,
                  ease: section.fadeEase
                }
              }
            }
      }
      onAnimationStart={() => {
        if (sectionRef.current) {
          sectionRef.current.style.willChange = isMobileLayout ? "transform, opacity" : "clip-path, opacity";
        }
      }}
      onAnimationComplete={() => {
        if (sectionRef.current) {
          sectionRef.current.style.willChange = "";
        }
      }}
    >
      <div className={`slink-video-container slink-bg--${variant}`} aria-hidden="true">
        {imgDesktop ? (
          <>
            {imgMobile ? (
              <picture>
                <source media="(max-width: 1024px)" srcSet={imgMobile} />
                <img className="slink-bg-video" src={imgDesktop} alt="" decoding="async" />
              </picture>
            ) : (
              <img className="slink-bg-video" src={imgDesktop} alt="" decoding="async" />
            )}
            <div
              className={`slink-video-overlay ${variant === "contact" ? "p3r-contact-overlay" : ""}`}
            />
          </>
        ) : video ? (
          <BackgroundVideo
            webm={video.webm}
            mp4={video.mp4}
            poster={video.poster}
            overlayClassName={variant === "contact" ? "p3r-contact-overlay" : ""}
          />
        ) : videoSrc ? (
          <>
            <video className="slink-bg-video" src={videoSrc} autoPlay loop muted playsInline />
            <div
              className={`slink-video-overlay ${variant === "contact" ? "p3r-contact-overlay" : ""}`}
            />
          </>
        ) : (
          <>
            <div className={`p3r-fallback-backdrop p3r-fallback-backdrop--${variant}`} />
            <div
              className={`slink-video-overlay ${variant === "contact" ? "p3r-contact-overlay" : ""}`}
            />
          </>
        )}
      </div>

      {watermark && (
        <WatermarkWord
          word={watermark.word}
          orientation={watermark.orientation}
        />
      )}

      <div className={`slink-viewport p3r-${variant}-viewport`}>
        {hideHeader ? (
          children
        ) : (
          <div className={`slink-left-column p3r-${variant}-left-column`}>
            <div className="slink-profile-header" aria-hidden="true">
              <div
                className={`slink-profile-name ${darkProfileName ? "slink-profile-name--dark" : ""}`}
              >
                {PROFILE.name}
              </div>
            </div>

            <motion.div
              ref={headerRef}
              className="p3r-geometric-header"
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, x: header.enterX, rotate: -4.2 }}
              animate={{ opacity: 1, x: 0, rotate: -4.2 }}
              transition={{
                x: { ...header.spring, delay: prefersReduced ? 0 : header.delaySec },
                opacity: {
                  duration: header.fadeDurationSec,
                  delay: prefersReduced ? 0 : header.delaySec,
                  ease: header.fadeEase
                }
              }}
              onAnimationStart={() => {
                if (headerRef.current) {
                  headerRef.current.style.willChange = "transform, opacity";
                }
              }}
              onAnimationComplete={() => {
                if (headerRef.current) {
                  headerRef.current.style.willChange = "";
                }
              }}
            >
              <div className="p3r-shard-back-band" aria-hidden="true" />
              <div className="p3r-header-slash-main" aria-hidden="true" />
              <h1 className="p3r-banner-title">{title}</h1>
            </motion.div>

            {children}
          </div>
        )}
      </div>
    </motion.section>
  );
});

export default SectionShell;

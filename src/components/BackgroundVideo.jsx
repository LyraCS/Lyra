import { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

export default function BackgroundVideo({
  introMp4,
  webm,
  mp4,
  poster,
  entered = true,
  paused = false,
  isMobile = false,
  isSaveData = false,
  overlayClassName = "",
  onIntroStart
}) {
  const introRef = useRef(null);
  const loopRef = useRef(null);
  const switchedRef = useRef(false);
  const introStartedRef = useRef(false);
  const prefersReduced = useReducedMotion();

  const [hasSwitchedToLoop, setHasSwitchedToLoop] = useState(!introMp4);
  const [introFading, setIntroFading] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  const posterOnly = Boolean(prefersReduced || isSaveData || videoFailed);

  const switchToLoopVideo = useCallback(() => {
    if (switchedRef.current) return;
    switchedRef.current = true;
    setIntroFading(true);

    const loopEl = loopRef.current;
    if (loopEl) {
      if (loopEl.preload !== "auto") loopEl.preload = "auto";
      loopEl.currentTime = 0;
      loopEl.muted = true;
      if (!paused && !document.hidden) {
        loopEl.play().catch(() => {});
      }
    }

    setTimeout(() => {
      if (introRef.current) {
        introRef.current.pause();
      }
      setHasSwitchedToLoop(true);
    }, 320);
  }, [paused]);

  const notifyIntroStart = useCallback(() => {
    if (introStartedRef.current) return;
    introStartedRef.current = true;
    onIntroStart?.();
  }, [onIntroStart]);

  // Start intro playback once entered (after loading screen)
  useEffect(() => {
    if (posterOnly || !introMp4 || hasSwitchedToLoop || !entered || paused || document.hidden) return;
    const introEl = introRef.current;
    if (!introEl) return;
    introEl.muted = true;
    introEl.defaultMuted = true;
    introEl
      .play()
      .then(() => {
        notifyIntroStart();
      })
      .catch(() => {
        switchToLoopVideo();
      });
  }, [
    posterOnly,
    introMp4,
    hasSwitchedToLoop,
    entered,
    paused,
    switchToLoopVideo,
    notifyIntroStart
  ]);

  // Pause / resume active video when subpages open/close
  useEffect(() => {
    if (posterOnly) return;
    const activeEl = hasSwitchedToLoop || !introMp4 ? loopRef.current : introRef.current;
    if (!activeEl) return;
    if (paused || document.hidden) {
      activeEl.pause();
    } else if (entered) {
      activeEl.play().catch(() => {});
    }
  }, [paused, entered, posterOnly, hasSwitchedToLoop, introMp4]);

  // Pause video when tab is hidden and resume when visible
  useEffect(() => {
    if (posterOnly || typeof document === "undefined") return undefined;
    const onVisibilityChange = () => {
      const activeEl = hasSwitchedToLoop || !introMp4 ? loopRef.current : introRef.current;
      if (!activeEl) return;
      if (document.hidden) {
        activeEl.pause();
      } else if (!paused && entered) {
        activeEl.play().catch(() => {});
      }
    };
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => document.removeEventListener("visibilitychange", onVisibilityChange);
  }, [posterOnly, hasSwitchedToLoop, introMp4, paused, entered]);

  return (
    <div className="bg-video-wrap" aria-hidden="true">
      {!posterOnly && introMp4 && !hasSwitchedToLoop && (
        <video
          ref={introRef}
          className={`bg-video-media bg-video-intro ${introFading ? "fade-out" : ""}`}
          src={introMp4}
          muted
          playsInline
          preload="auto"
          poster={isMobile ? poster : undefined}
          onPlaying={notifyIntroStart}
          onEnded={switchToLoopVideo}
          onError={() => {
            if (webm || mp4) {
              switchToLoopVideo();
            } else {
              setVideoFailed(true);
            }
          }}
          onTimeUpdate={(e) => {
            const el = e.currentTarget;
            if (!switchedRef.current && el.duration > 0) {
              if (el.currentTime >= el.duration * 0.4 && loopRef.current) {
                if (loopRef.current.preload !== "auto") {
                  loopRef.current.preload = "auto";
                }
              }
              if (el.currentTime >= el.duration - 0.08) {
                switchToLoopVideo();
              }
            }
          }}
        />
      )}

      {!posterOnly && (webm || mp4) && (
        <video
          ref={loopRef}
          className={`bg-video-media ${introMp4 ? "bg-video-loop" : ""}`}
          autoPlay={!introMp4}
          muted
          loop
          playsInline
          preload={introMp4 ? (isMobile ? "none" : "metadata") : "auto"}
          poster={poster}
          onError={() => setVideoFailed(true)}
        >
          {webm && <source src={webm} type="video/webm" />}
          {mp4 && <source src={mp4} type="video/mp4" />}
        </video>
      )}

      {poster &&
        (posterOnly ? (
          <img
            className="bg-video-poster bg-video-poster--visible"
            src={poster}
            alt=""
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
        ) : (
          <div
            className="bg-video-poster"
            style={{ backgroundImage: `url(${poster})` }}
          />
        ))}
      <div className={`bg-video-overlay ${overlayClassName}`.trim()} />
    </div>
  );
}

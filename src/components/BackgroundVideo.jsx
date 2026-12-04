import { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

export default function BackgroundVideo({
  introMp4,
  webm,
  mp4,
  poster,
  entered = true,
  paused = false,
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

  const switchToLoopVideo = useCallback(() => {
    if (switchedRef.current) return;
    switchedRef.current = true;
    setIntroFading(true);

    const loopEl = loopRef.current;
    if (loopEl) {
      if (loopEl.preload !== "auto") loopEl.preload = "auto";
      loopEl.currentTime = 0;
      loopEl.muted = true;
      if (!paused) {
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
    if (prefersReduced || !introMp4 || hasSwitchedToLoop || !entered || paused) return;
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
    prefersReduced,
    introMp4,
    hasSwitchedToLoop,
    entered,
    paused,
    switchToLoopVideo,
    notifyIntroStart
  ]);

  // Pause / resume active video when subpages open/close
  useEffect(() => {
    if (prefersReduced) return;
    const activeEl = hasSwitchedToLoop || !introMp4 ? loopRef.current : introRef.current;
    if (!activeEl) return;
    if (paused) {
      activeEl.pause();
    } else if (entered) {
      activeEl.play().catch(() => {});
    }
  }, [paused, entered, prefersReduced, hasSwitchedToLoop, introMp4]);

  return (
    <div className="bg-video-wrap" aria-hidden="true">
      {!prefersReduced && introMp4 && !hasSwitchedToLoop && (
        <video
          ref={introRef}
          className={`bg-video-media bg-video-intro ${introFading ? "fade-out" : ""}`}
          src={introMp4}
          muted
          playsInline
          preload="auto"
          onPlaying={notifyIntroStart}
          onEnded={switchToLoopVideo}
          onError={switchToLoopVideo}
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

      {!prefersReduced && (webm || mp4) && (
        <video
          ref={loopRef}
          className={`bg-video-media ${introMp4 ? "bg-video-loop" : ""}`}
          autoPlay={!introMp4}
          muted
          loop
          playsInline
          preload={introMp4 ? "metadata" : "auto"}
          poster={poster}
        >
          {webm && <source src={webm} type="video/webm" />}
          {mp4 && <source src={mp4} type="video/mp4" />}
        </video>
      )}

      {poster && (
        <div
          className="bg-video-poster"
          style={{ backgroundImage: `url(${poster})` }}
        />
      )}
      <div className={`bg-video-overlay ${overlayClassName}`.trim()} />
    </div>
  );
}

import { useEffect, useState } from "react";
import brandMark from "../assets/p4/brand-mark.svg";

const STORAGE_KEY = "p4_intro_seen";

export default function LoadingIntro() {
  const [visible, setVisible] = useState(() => {
    if (typeof window === "undefined") return false;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
    try {
      return window.sessionStorage.getItem(STORAGE_KEY) !== "1";
    } catch {
      return false;
    }
  });
  const [leaving, setLeaving] = useState(false);

  const dismiss = () => {
    try {
      window.sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // ignore storage failures
    }
    setLeaving(true);
    window.setTimeout(() => setVisible(false), 260);
  };

  useEffect(() => {
    if (!visible) return undefined;
    const timer = window.setTimeout(dismiss, 2400);
    return () => window.clearTimeout(timer);
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      className={`loading-intro${leaving ? " loading-intro--leaving" : ""}`}
      role="status"
      aria-live="polite"
      aria-label="Channel tuning intro"
    >
      <div className="loading-intro__inner">
        <div className="loading-intro__bezel">
          <img
            src={brandMark}
            alt=""
            aria-hidden="true"
            width="156"
            height="156"
            className="loading-intro__tv"
          />
        </div>
        <div className="loading-intro__label">
          <span>Tuning Channel</span>
          <span className="loading-dots" aria-hidden="true">
            <span className="loading-dot loading-dot--1" />
            <span className="loading-dot loading-dot--2" />
            <span className="loading-dot loading-dot--3" />
          </span>
        </div>
        <button type="button" className="loading-intro__skip" onClick={dismiss}>
          Skip Intro
        </button>
      </div>
    </div>
  );
}

import { useEffect, useState } from "react";
import brandMark from "../assets/p4/brand-mark.svg";
import decoFlowerRgb from "../assets/p4/deco-flower-rgb.svg";
import decoFlowerAmber from "../assets/p4/deco-flower-amber.svg";
import decoGlasses from "../assets/p4/deco-glasses.svg";

const STORAGE_KEY = "p4_intro_seen";
const SMPTE_COLORS = ["#f5ee4e", "#00deff", "#00e676", "#ff1744", "#f2c94c", "#ffffff"];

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
    window.setTimeout(() => setVisible(false), 340);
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
      <div className="loading-intro__slash-bg" aria-hidden="true" />
      <div className="loading-intro__slash-accent" aria-hidden="true" />

      <img
        src={decoFlowerAmber}
        alt=""
        aria-hidden="true"
        width="140"
        height="140"
        className="loading-intro__flower-amber p4-flower p4-flower--ccw-fast"
      />
      <img
        src={decoGlasses}
        alt=""
        aria-hidden="true"
        width="320"
        height="160"
        className="loading-intro__glasses"
      />

      <div className="loading-intro__stage">
        <div className="loading-intro__tv-cluster">
          <img
            src={decoFlowerRgb}
            alt=""
            aria-hidden="true"
            width="220"
            height="220"
            className="loading-intro__halo p4-flower p4-flower--cw-slow"
          />
          <div className="loading-intro__bezel">
            <img
              src={brandMark}
              alt=""
              aria-hidden="true"
              width="136"
              height="136"
              className="loading-intro__tv"
            />
            <span className="loading-intro__beam" aria-hidden="true" />
          </div>
        </div>

        <div className="loading-intro__copy">
          <div className="loading-intro__meta">
            <span className="loading-intro__eyebrow">Midnight Channel // Ch.00</span>
            <span className="smpte-bars loading-intro__smpte" aria-hidden="true">
              {SMPTE_COLORS.map((hex) => (
                <span key={hex} style={{ backgroundColor: hex }} />
              ))}
            </span>
          </div>

          <p className="loading-intro__title">Gemilang Romadhona Putra</p>

          <div className="loading-intro__label">
            <span>Tuning Broadcast</span>
            <span className="loading-dots" aria-hidden="true">
              <span className="loading-dot loading-dot--1" />
              <span className="loading-dot loading-dot--2" />
              <span className="loading-dot loading-dot--3" />
            </span>
          </div>

          <div className="loading-intro__progress" aria-hidden="true">
            <span className="loading-intro__progress-fill" />
          </div>

          <button type="button" className="loading-intro__skip" onClick={dismiss}>
            Skip Intro
          </button>
        </div>
      </div>
    </div>
  );
}

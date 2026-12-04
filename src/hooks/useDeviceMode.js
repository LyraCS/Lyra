import { useEffect, useState } from "react";

export const DEVICE_QUERIES = {
  compact: "(max-width: 640px)",
  medium: "(min-width: 641px) and (max-width: 1024px)",
  desktop: "(min-width: 1025px)",
  mobileLayout: "(max-width: 1024px)",
  landscapeShort: "(max-height: 500px) and (orientation: landscape)",
  touch: "(hover: none) and (pointer: coarse)"
};

function matches(query) {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia(query).matches;
}

function getSaveData() {
  if (typeof navigator === "undefined") return false;
  const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  return Boolean(conn?.saveData);
}

function readSnapshot() {
  const isCompact = matches(DEVICE_QUERIES.compact);
  const isMedium = matches(DEVICE_QUERIES.medium);
  const isMobileLayout = matches(DEVICE_QUERIES.mobileLayout);
  const isLandscapeShort = matches(DEVICE_QUERIES.landscapeShort);
  const isTouch = matches(DEVICE_QUERIES.touch);
  const layout = isCompact ? "compact" : isMedium ? "medium" : "desktop";

  return {
    layout,
    isCompact,
    isMedium,
    isDesktop: !isMobileLayout,
    isMobileLayout,
    isLandscapeShort,
    isTouch,
    isSaveData: getSaveData()
  };
}

/**
 * Single source of truth for responsive layout mode (by width/height) and input mode (by pointer/hover).
 */
export function useDeviceMode() {
  const [mode, setMode] = useState(readSnapshot);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return undefined;

    const mqls = Object.values(DEVICE_QUERIES).map((q) => window.matchMedia(q));
    const sync = () => {
      const next = readSnapshot();
      setMode((prev) =>
        prev.layout === next.layout &&
        prev.isLandscapeShort === next.isLandscapeShort &&
        prev.isTouch === next.isTouch &&
        prev.isSaveData === next.isSaveData
          ? prev
          : next
      );
    };

    sync();
    mqls.forEach((mql) => mql.addEventListener("change", sync));
    const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    conn?.addEventListener?.("change", sync);

    return () => {
      mqls.forEach((mql) => mql.removeEventListener("change", sync));
      conn?.removeEventListener?.("change", sync);
    };
  }, []);

  return mode;
}

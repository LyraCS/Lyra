import { useCallback, useEffect, useRef, useState } from "react";
import closeMenuSfx from "../assets/sfx/close-menu.mp3";
import menuUtamaSfx from "../assets/sfx/menu-utama.mp3";
import navigationSfx from "../assets/sfx/navigation.wav";

const SFX_SOURCES = {
  nav: navigationSfx,
  confirm: menuUtamaSfx,
  menuEnter: menuUtamaSfx,
  close: closeMenuSfx
};

/**
 * Low-latency Web Audio UI SFX hook using P3R audio assets with preloaded HTMLAudio fallback.
 * Unmuted by default; the user can toggle sound off with M or the HUD button.
 */
export function useSound() {
  const [isMuted, setIsMuted] = useState(false);
  const ctxRef = useRef(null);
  const buffersRef = useRef({});
  const preloadedRef = useRef({});
  const loadingRef = useRef(false);
  const unlockedRef = useRef(false);

  const getContext = useCallback(() => {
    if (typeof window === "undefined") return null;
    if (!ctxRef.current) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) {
        ctxRef.current = new Ctx({ latencyHint: "interactive" });
      }
    }
    return ctxRef.current;
  }, []);

  const loadBuffers = useCallback(async () => {
    if (loadingRef.current || typeof window === "undefined") return;
    const ctx = getContext();
    if (!ctx) return;
    loadingRef.current = true;

    try {
      await Promise.all(
        Object.entries(SFX_SOURCES).map(async ([key, url]) => {
          if (buffersRef.current[key]) return;
          try {
            const res = await fetch(url);
            if (!res.ok) return;
            const arr = await res.arrayBuffer();
            buffersRef.current[key] = await ctx.decodeAudioData(arr);
          } catch (_) {}
        })
      );
    } finally {
      loadingRef.current = false;
    }
  }, [getContext]);

  useEffect(() => {
    if (typeof window === "undefined") return undefined;

    Object.entries(SFX_SOURCES).forEach(([key, url]) => {
      if (!preloadedRef.current[key]) {
        const audio = new Audio(url);
        audio.preload = "auto";
        audio.load();
        preloadedRef.current[key] = audio;
      }
    });

    loadBuffers();

    const unlock = () => {
      unlockedRef.current = true;
      const ctx = getContext();
      if (ctx && ctx.state === "suspended") {
        ctx.resume().catch(() => {});
      }
      loadBuffers();
    };

    const events = ["pointerdown", "mousedown", "touchstart", "click", "keydown"];
    events.forEach((evt) =>
      window.addEventListener(evt, unlock, { capture: true, passive: true })
    );
    return () => {
      events.forEach((evt) =>
        window.removeEventListener(evt, unlock, { capture: true })
      );
    };
  }, [getContext, loadBuffers]);

  const playHtmlAudio = useCallback((key, volume) => {
    const base = preloadedRef.current[key];
    const url = SFX_SOURCES[key];
    try {
      const el = base ? base.cloneNode() : url ? new Audio(url) : null;
      if (!el) return;
      el.currentTime = 0;
      el.volume = volume;
      el.play().catch(() => {});
    } catch (_) {}
  }, []);

  const playSfx = useCallback(
    (key, volume = 0.7) => {
      if (isMuted || typeof window === "undefined") return;
      if (!unlockedRef.current) return;

      const ctx = getContext();
      if (ctx && ctx.state === "suspended") {
        ctx.resume().catch(() => {});
      }

      const buffer = buffersRef.current[key];
      if (ctx && ctx.state === "running" && buffer) {
        try {
          const source = ctx.createBufferSource();
          const gain = ctx.createGain();
          source.buffer = buffer;
          gain.gain.value = volume;
          source.connect(gain);
          gain.connect(ctx.destination);
          source.start(0);
          return;
        } catch (_) {}
      }

      playHtmlAudio(key, volume);
    },
    [isMuted, getContext, playHtmlAudio]
  );

  const toggleMute = useCallback(() => {
    unlockedRef.current = true;
    setIsMuted((prev) => {
      const next = !prev;
      if (!next) {
        const ctx = getContext();
        if (ctx && ctx.state === "suspended") {
          ctx.resume().catch(() => {});
        }
        loadBuffers();
        playHtmlAudio("nav", 0.6);
      }
      return next;
    });
  }, [getContext, loadBuffers, playHtmlAudio]);

  const playNav = useCallback(() => playSfx("nav", 0.6), [playSfx]);
  const playConfirm = useCallback(() => playSfx("confirm", 0.85), [playSfx]);
  const playClose = useCallback(() => playSfx("close", 0.75), [playSfx]);

  const playMenuEnter = useCallback(() => {
    if (isMuted || typeof window === "undefined") return;

    const ctx = getContext();
    const buffer = buffersRef.current.menuEnter;
    if (ctx && ctx.state === "running" && buffer) {
      try {
        const source = ctx.createBufferSource();
        const gain = ctx.createGain();
        source.buffer = buffer;
        gain.gain.value = 0.95;
        source.connect(gain);
        gain.connect(ctx.destination);
        source.start(0);
        return;
      } catch (_) {}
    }

    const el = preloadedRef.current.menuEnter || new Audio(SFX_SOURCES.menuEnter);
    try {
      el.currentTime = 0;
      el.volume = 0.95;
      el.play().catch(() => {});
    } catch (_) {}
  }, [isMuted, getContext]);

  return { isMuted, toggleMute, playNav, playConfirm, playClose, playMenuEnter };
}

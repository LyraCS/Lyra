import { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, MotionConfig } from "framer-motion";
import { MENU_OPTIONS } from "./data/content";
import { MOBILE_BG_MEDIA } from "./data/assets";
import { GuideProvider } from "./context/GuideContext";
import { useDeviceMode } from "./hooks/useDeviceMode";
import { useSound } from "./hooks/useSound";
import bgIntroMp4 from "./assets/bg-intro.mp4";
import bgLoopMp4 from "./assets/bg-loop.mp4";
import bgPoster from "./assets/bg-loop-poster.webp";
import BackgroundVideo from "./components/BackgroundVideo";
import GuideBar from "./components/GuideBar";
import LoadingScreen from "./components/LoadingScreen";
import Menu, { getOptionOrigin } from "./components/Menu";

const ProjectSection = lazy(() => import("./components/ProjectSection"));
const SkillsSection = lazy(() => import("./components/SkillsSection"));
const AboutSection = lazy(() => import("./components/AboutSection"));
const ContactSection = lazy(() => import("./components/ContactSection"));

function parseInitialParams() {
  if (typeof window === "undefined") {
    return { skipLoading: false, select: 0, page: null, tab: "frontend" };
  }
  const params = new URLSearchParams(window.location.search);
  const rawPage = params.get("page");
  const page =
    rawPage === "skill" || rawPage === "skills"
      ? "skills"
      : ["project", "about", "contact"].includes(rawPage)
      ? rawPage
      : null;

  const rawSelect = parseInt(params.get("select"), 10);
  const select =
    !Number.isNaN(rawSelect) && rawSelect >= 0 && rawSelect < MENU_OPTIONS.length
      ? rawSelect
      : page
      ? Math.max(
          0,
          MENU_OPTIONS.findIndex((o) => o.id === page)
        )
      : 0;

  return {
    skipLoading: params.get("skip_loading") === "1" || Boolean(page),
    select,
    page,
    tab: params.get("tab") || params.get("cat") || "frontend"
  };
}

export default function App() {
  const initial = useMemo(parseInitialParams, []);
  const [isLoaded, setIsLoaded] = useState(initial.skipLoading);
  const [activeIndex, setActiveIndex] = useState(initial.select);
  const [activeSection, setActiveSection] = useState(initial.page);
  const [transitionOrigin, setTransitionOrigin] = useState(null);
  const [restoreFocusTick, setRestoreFocusTick] = useState(0);

  const { isMobileLayout, isTouch, isSaveData } = useDeviceMode();
  const { isMuted, toggleMute, playNav, playConfirm, playClose, playMenuEnter } = useSound();
  const sublevelBackRef = useRef(null);
  const historyDepthRef = useRef(0);
  const ignoringPopRef = useRef(false);

  const registerSublevelBack = useCallback((fn) => {
    sublevelBackRef.current = fn;
  }, []);

  const handleLoadingComplete = useCallback(() => {
    setIsLoaded(true);
  }, []);

  const handleChangeIndex = useCallback(
    (nextIndex) => {
      if (nextIndex === activeIndex) return;
      setActiveIndex(nextIndex);
      playNav();
    },
    [activeIndex, playNav]
  );

  const handleOpenSection = useCallback(
    (index, origin) => {
      const opt = MENU_OPTIONS[index];
      if (!opt) return;
      playConfirm();
      setTransitionOrigin(origin || getOptionOrigin(null, index));
      setActiveSection(opt.id);
      if (isTouch && typeof window !== "undefined") {
        window.history.pushState({ p3rLevel: 1, section: opt.id }, "");
        historyDepthRef.current = 1;
      }
    },
    [playConfirm, isTouch]
  );

  const handleCloseSection = useCallback(
    (fromPopState = false) => {
      playClose();
      setActiveSection(null);
      setRestoreFocusTick((t) => t + 1);
      if (!fromPopState && isTouch && historyDepthRef.current > 0 && typeof window !== "undefined") {
        ignoringPopRef.current = true;
        historyDepthRef.current = Math.max(0, historyDepthRef.current - 1);
        window.history.back();
      }
    },
    [playClose, isTouch]
  );

  const handleSublevelChange = useCallback(
    (enteredSublevel, fromPopState = false) => {
      if (!isTouch || typeof window === "undefined") return;
      if (enteredSublevel) {
        if (historyDepthRef.current < 2) {
          window.history.pushState({ p3rLevel: 2, section: activeSection }, "");
          historyDepthRef.current = 2;
        }
      } else if (!fromPopState && historyDepthRef.current > 1) {
        ignoringPopRef.current = true;
        historyDepthRef.current = 1;
        window.history.back();
      }
    },
    [isTouch, activeSection]
  );

  const handleBackAction = useCallback(() => {
    if (sublevelBackRef.current) {
      sublevelBackRef.current(false);
    } else {
      handleCloseSection(false);
    }
  }, [handleCloseSection]);

  useEffect(() => {
    if (!isTouch || typeof window === "undefined") return undefined;
    const onPopState = () => {
      if (ignoringPopRef.current) {
        ignoringPopRef.current = false;
        return;
      }
      if (historyDepthRef.current > 0) {
        historyDepthRef.current -= 1;
      }
      if (sublevelBackRef.current) {
        sublevelBackRef.current(true);
      } else if (activeSection) {
        handleCloseSection(true);
      }
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, [isTouch, activeSection, handleCloseSection]);

  useEffect(() => {
    const onKeyDown = (e) => {
      const tag = e.target?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

      if (e.key.toLowerCase() === "m") {
        e.preventDefault();
        toggleMute();
        return;
      }

      if (!isLoaded || activeSection) return;

      const key = e.key.toLowerCase();
      if (e.key === "ArrowDown" || key === "s") {
        e.preventDefault();
        handleChangeIndex((activeIndex + 1) % MENU_OPTIONS.length);
      } else if (e.key === "ArrowUp" || key === "w") {
        e.preventDefault();
        handleChangeIndex((activeIndex - 1 + MENU_OPTIONS.length) % MENU_OPTIONS.length);
      } else if (e.key === "Enter" || e.key === " " || key === "b") {
        if (document.activeElement?.closest(".hud-controls")) return;
        e.preventDefault();
        handleOpenSection(activeIndex, getOptionOrigin(null, activeIndex));
      } else if (e.key === "Escape" || key === "a") {
        playNav();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [
    isLoaded,
    activeSection,
    activeIndex,
    handleChangeIndex,
    handleOpenSection,
    playNav,
    toggleMute
  ]);

  return (
    <MotionConfig reducedMotion="user">
      <GuideProvider>
        <AnimatePresence>
          {!isLoaded && <LoadingScreen onComplete={handleLoadingComplete} />}
        </AnimatePresence>

        <main className="p3r-main">
          <BackgroundVideo
            introMp4={isMobileLayout ? MOBILE_BG_MEDIA.introMp4 : bgIntroMp4}
            mp4={isMobileLayout ? MOBILE_BG_MEDIA.loopMp4 : bgLoopMp4}
            poster={isMobileLayout ? MOBILE_BG_MEDIA.poster : bgPoster}
            entered={isLoaded}
            paused={Boolean(activeSection)}
            isMobile={isMobileLayout}
            isSaveData={isSaveData}
            onIntroStart={playMenuEnter}
          />

          <div className="p3r-global-vignette" aria-hidden="true" />

          <Menu
            activeIndex={activeIndex}
            onChangeIndex={handleChangeIndex}
            onConfirm={handleOpenSection}
            entered={isLoaded}
            isActive={isLoaded && !activeSection}
            onCloseHint={playNav}
            restoreFocusTick={restoreFocusTick}
          />
        </main>

        <Suspense fallback={null}>
          <AnimatePresence mode="popLayout">
            {activeSection === "project" && (
              <ProjectSection
                key="project"
                origin={transitionOrigin}
                onClose={handleCloseSection}
                onNavSound={playNav}
                onConfirmSound={playConfirm}
                onSublevelChange={handleSublevelChange}
                registerBackHandler={registerSublevelBack}
              />
            )}

            {activeSection === "skills" && (
              <SkillsSection
                key="skills"
                initialTab={initial.tab}
                origin={transitionOrigin}
                onClose={handleCloseSection}
                onNavSound={playNav}
                onConfirmSound={playConfirm}
                onSublevelChange={handleSublevelChange}
                registerBackHandler={registerSublevelBack}
              />
            )}

            {activeSection === "about" && (
              <AboutSection
                key="about"
                origin={transitionOrigin}
                onClose={handleCloseSection}
                onNavSound={playNav}
              />
            )}

            {activeSection === "contact" && (
              <ContactSection
                key="contact"
                origin={transitionOrigin}
                onClose={handleCloseSection}
                onNavSound={playNav}
              />
            )}
          </AnimatePresence>
        </Suspense>

        {isLoaded && activeSection && (isTouch || isMobileLayout) && (
          <button
            type="button"
            className="p3r-mobile-back-btn"
            onClick={handleBackAction}
            aria-label="Back one level"
          >
            <span aria-hidden="true">←</span>
            <span>Back</span>
          </button>
        )}

        {isLoaded && <GuideBar isMuted={isMuted} onToggleMute={toggleMute} />}
      </GuideProvider>
    </MotionConfig>
  );
}

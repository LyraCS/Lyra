import { Suspense, lazy, useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, MotionConfig } from "framer-motion";
import { MENU_OPTIONS } from "./data/content";
import { MOBILE_BG_MEDIA } from "./data/assets";
import { GuideProvider } from "./context/GuideContext";
import { useDeviceMode } from "./hooks/useDeviceMode";
import { useSound } from "./hooks/useSound";
import bgIntroMp4 from "./assets/bg-intro.mp4";
import bgLoopMp4 from "./assets/bg-loop.mp4";
import bgPoster from "./assets/bg-loop-poster.jpg";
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

  const { isMobileLayout, isSaveData } = useDeviceMode();
  const { isMuted, toggleMute, playNav, playConfirm, playClose, playMenuEnter } = useSound();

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
    },
    [playConfirm]
  );

  const handleCloseSection = useCallback(() => {
    playClose();
    setActiveSection(null);
    setRestoreFocusTick((t) => t + 1);
  }, [playClose]);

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

        {isLoaded && <GuideBar isMuted={isMuted} onToggleMute={toggleMute} />}
      </GuideProvider>
    </MotionConfig>
  );
}

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";

const GuideContext = createContext(null);

export function GuideProvider({ children }) {
  const [guideState, setGuideState] = useState({ section: "menu", state: "project" });
  const handlersRef = useRef({});

  const updateGuide = useCallback((section, state, handlers = {}) => {
    handlersRef.current = handlers;
    setGuideState((prev) =>
      prev.section === section && prev.state === state ? prev : { section, state }
    );
  }, []);

  return (
    <GuideContext.Provider value={{ ...guideState, handlersRef, updateGuide }}>
      {children}
    </GuideContext.Provider>
  );
}

export function useGuideState() {
  return useContext(GuideContext);
}

export function useGuide(section, state, handlers = {}, active = true) {
  const ctx = useContext(GuideContext);
  const updateGuide = ctx?.updateGuide;
  const latestHandlers = useRef(handlers);
  latestHandlers.current = handlers;

  useEffect(() => {
    if (!active || !updateGuide) return;
    const bound = {};
    for (const key of ["select", "category", "project", "confirm", "open", "back", "close"]) {
      if (typeof latestHandlers.current[key] === "function") {
        bound[key] = () => latestHandlers.current[key]?.();
      }
    }
    updateGuide(section, state, bound);
  }, [active, section, state, updateGuide]);
}

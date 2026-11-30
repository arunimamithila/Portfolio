import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import { useMode, type Mode } from "../hooks/useMode";
import { ModeTransition, MODE_TRANSITION_COVER_MS } from "../components/ModeTransition";

type ModeSwitchValue = {
  mode: Mode;
  switchMode: () => void;
  switchTo: (target: Mode) => void;
  isTransitioning: boolean;
};

const ModeSwitchCtx = createContext<ModeSwitchValue | null>(null);

export function ModeSwitchProvider({ children }: { children: ReactNode }) {
  const mode = useMode();
  const navigate = useNavigate();
  const [transition, setTransition] = useState<{ active: boolean; target: Mode }>({
    active: false,
    target: "research",
  });

  useEffect(() => {
    document.documentElement.dataset.mode = mode;
  }, [mode]);

  const switchTo = (target: Mode) => {
    if (target === mode || transition.active) return;
    const path = target === "research" ? "/research" : "/";
    setTransition({ active: true, target });
    window.setTimeout(() => {
      navigate(path);
      window.setTimeout(() => setTransition((t) => ({ ...t, active: false })), 220);
    }, MODE_TRANSITION_COVER_MS);
  };

  const switchMode = () => switchTo(mode === "design" ? "research" : "design");

  return (
    <ModeSwitchCtx.Provider value={{ mode, switchMode, switchTo, isTransitioning: transition.active }}>
      {children}
      <ModeTransition active={transition.active} target={transition.target} />
    </ModeSwitchCtx.Provider>
  );
}

export function useModeSwitch() {
  const ctx = useContext(ModeSwitchCtx);
  if (!ctx) throw new Error("useModeSwitch must be used within a ModeSwitchProvider");
  return ctx;
}

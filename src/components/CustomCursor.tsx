import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion, AnimatePresence } from "framer-motion";
import { useFinePointer } from "../hooks/useFinePointer";
import { useMode } from "../hooks/useMode";

type CursorState = "default" | "view" | "drag" | "open" | "hidden";

const LABELS: Record<CursorState, string> = {
  default: "",
  view: "View",
  drag: "Drag",
  open: "Open",
  hidden: "",
};

/**
 * A single small dot that follows the pointer, plus a lagging outline ring.
 * Elements opt into a state via a `data-cursor="view|drag|open"` attribute.
 * Never mounted on coarse/touch pointers, and switched off entirely in
 * Research mode — the academic persona uses the plain system cursor as
 * part of its more restrained, precise character.
 */
export function CustomCursor() {
  const isFine = useFinePointer();
  const prefersReduced = useReducedMotion();
  const mode = useMode();
  const enabled = isFine && mode === "design";
  const [state, setState] = useState<CursorState>("default");
  const [visible, setVisible] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 500, damping: 40, mass: 0.4 });
  const ringY = useSpring(y, { stiffness: 500, damping: 40, mass: 0.4 });

  useEffect(() => {
    if (!enabled) return;

    document.documentElement.classList.add("cursor-enabled");

    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target as HTMLElement;
      const stateful = target.closest<HTMLElement>("[data-cursor]");
      setState((stateful?.dataset.cursor as CursorState) ?? "default");
    };

    const leave = () => setVisible(false);
    const enter = () => setVisible(true);

    window.addEventListener("mousemove", move, { passive: true });
    document.addEventListener("mouseleave", leave);
    document.addEventListener("mouseenter", enter);

    return () => {
      document.documentElement.classList.remove("cursor-enabled");
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseleave", leave);
      document.removeEventListener("mouseenter", enter);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled]);

  if (!enabled || !visible) return null;

  const label = LABELS[state];

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[70]">
      {/* dot: tracks instantly */}
      <motion.div
        className="fixed left-0 top-0 h-1.5 w-1.5 rounded-full bg-signal"
        style={{ x, y, translateX: "-50%", translateY: "-50%" }}
      />
      {/* ring: lags slightly, expands for stateful targets */}
      <motion.div
        className="fixed left-0 top-0 flex items-center justify-center rounded-full border border-bone/60"
        style={{ x: ringX, y: ringY, translateX: "-50%", translateY: "-50%" }}
        animate={
          prefersReduced
            ? undefined
            : {
                width: label ? 64 : 28,
                height: label ? 64 : 28,
                backgroundColor: label ? "rgba(255,75,46,0.12)" : "rgba(0,0,0,0)",
                borderColor: label ? "rgba(255,75,46,0.9)" : "rgba(242,237,226,0.5)",
              }
        }
        transition={{ duration: 0.25, ease: "easeOut" }}
      >
        <AnimatePresence>
          {label && (
            <motion.span
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="font-sans text-[10px] font-medium uppercase tracking-wide text-bone"
            >
              {label}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const SESSION_KEY = "loader-shown";

export function Loader() {
  const prefersReduced = useReducedMotion();
  const [done, setDone] = useState(() => sessionStorage.getItem(SESSION_KEY) === "1");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (done) return;
    if (prefersReduced) {
      sessionStorage.setItem(SESSION_KEY, "1");
      setDone(true);
      return;
    }

    const start = performance.now();
    const durationMs = 900;
    let raf: number;

    const tick = (now: number) => {
      const pct = Math.min(1, (now - start) / durationMs);
      setProgress(pct);
      if (pct < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        sessionStorage.setItem(SESSION_KEY, "1");
        setTimeout(() => setDone(true), 250);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="loader"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-graphite"
        >
          <div className="font-sans text-sm uppercase tracking-[0.2em] text-bone-dim">
            M / {String(Math.round(progress * 100)).padStart(2, "0")} — Initializing
          </div>
          <div className="mt-4 h-px w-40 overflow-hidden bg-graphite-line">
            <div
              className="h-full bg-signal"
              style={{ width: `${progress * 100}%` }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

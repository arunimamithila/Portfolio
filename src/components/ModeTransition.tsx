import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { Mode } from "../hooks/useMode";

const COLS = 8;
const ROWS = 6;
const STEP_MS = 26;
const TILE_MS = 340;

export const MODE_TRANSITION_COVER_MS = (COLS - 1 + ROWS - 1) * STEP_MS + TILE_MS;

const PALETTE: Record<Mode, { bg: string; accent: string; ink: string; font: string; heading: string }> = {
  design: {
    bg: "#141317",
    accent: "#ff4b2e",
    ink: "#f2ede2",
    font: "'Fraunces', Georgia, serif",
    heading: "Entering Design Mode",
  },
  research: {
    bg: "#f7f3e9",
    accent: "#2f4a6b",
    ink: "#211d16",
    font: "'Newsreader', Georgia, serif",
    heading: "Entering Research Mode",
  },
};

export function ModeTransition({ active, target }: { active: boolean; target: Mode }) {
  const prefersReduced = useReducedMotion();
  const palette = PALETTE[target];

  if (prefersReduced) {
    // Respect reduced motion with a plain, near-instant crossfade instead
    // of the tile choreography — the mode switch itself still happens.
    return (
      <AnimatePresence>
        {active && (
          <motion.div
            key="mode-transition-reduced"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[95]"
            style={{ background: palette.bg }}
          />
        )}
      </AnimatePresence>
    );
  }

  const tiles = Array.from({ length: COLS * ROWS }, (_, i) => i);

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          key="mode-transition"
          className="pointer-events-auto fixed inset-0 z-[95] grid overflow-hidden"
          style={{ gridTemplateColumns: `repeat(${COLS}, 1fr)`, gridTemplateRows: `repeat(${ROWS}, 1fr)` }}
          aria-hidden="true"
        >
          {tiles.map((i) => {
            const col = i % COLS;
            const row = Math.floor(i / COLS);
            const diagonal = row + col;
            const delay = diagonal * (STEP_MS / 1000);
            const isAccent = diagonal % 7 === 0;
            return (
              <motion.div
                key={i}
                initial={{ scaleY: 0 }}
                animate={{ scaleY: 1, transition: { delay, duration: TILE_MS / 1000, ease: [0.83, 0, 0.17, 1] } }}
                exit={{ scaleY: 0, transition: { delay, duration: TILE_MS / 1000, ease: [0.83, 0, 0.17, 1] } }}
                style={{
                  background: isAccent ? palette.accent : palette.bg,
                  transformOrigin: (row + col) % 2 === 0 ? "bottom" : "top",
                }}
              />
            );
          })}

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { delay: MODE_TRANSITION_COVER_MS / 1000 - 0.15, duration: 0.25 } }}
            exit={{ opacity: 0, transition: { duration: 0.15 } }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <span
              className="text-2xl italic sm:text-3xl"
              style={{ color: palette.ink, fontFamily: palette.font }}
            >
              {palette.heading}
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

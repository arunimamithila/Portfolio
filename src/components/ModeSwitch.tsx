import { PenTool, FlaskConical } from "lucide-react";
import { motion } from "framer-motion";
import { useModeSwitch } from "../lib/ModeSwitchContext";

/**
 * The persona switch. Deliberately not a sun/moon lighting toggle — two
 * named professional identities (Design / Research), each with its own
 * icon, sliding into an active state rather than simply inverting.
 *
 * Two equal grid cells; the sliding pill is exactly half the track, so
 * icon + label stay centred in their cell in both fonts.
 */
export function ModeSwitch() {
  const { mode, switchMode, isTransitioning } = useModeSwitch();
  const isResearch = mode === "research";

  const cell = (active: boolean) =>
    `relative z-10 flex items-center justify-center gap-1.5 whitespace-nowrap text-[10px] font-medium uppercase leading-none tracking-[0.04em] transition-colors ${
      active ? "text-graphite" : "text-bone-dim"
    }`;

  return (
    <button
      onClick={switchMode}
      disabled={isTransitioning}
      aria-label={`Switch to ${isResearch ? "Design" : "Research"} mode`}
      aria-pressed={isResearch}
      data-cursor="view"
      className="relative grid h-9 w-[176px] shrink-0 grid-cols-2 items-center rounded-full border border-graphite-line bg-graphite-raised p-1 disabled:opacity-60"
    >
      <motion.span
        aria-hidden="true"
        className="absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-full bg-signal"
        animate={{ x: isResearch ? "100%" : "0%" }}
        transition={{ type: "spring", stiffness: 380, damping: 30 }}
      />
      <span className={cell(!isResearch)}>
        <PenTool size={12} className="shrink-0" /> Design
      </span>
      <span className={cell(isResearch)}>
        <FlaskConical size={12} className="shrink-0" /> Research
      </span>
    </button>
  );
}

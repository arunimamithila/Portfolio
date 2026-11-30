import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, X } from "lucide-react";
import { experiments, type Experiment } from "../lib/data/experiments";

export function Lab() {
  const [active, setActive] = useState<Experiment | null>(null);

  return (
    <div className="px-6 pb-32 pt-32 sm:px-10 sm:pt-40">
      <Link
        to="/"
        data-cursor="view"
        className="fixed left-4 top-24 z-30 flex items-center gap-2 rounded-full border border-graphite-line bg-graphite/80 px-4 py-2 text-xs uppercase tracking-[0.1em] text-bone-dim backdrop-blur-md transition-colors hover:border-signal hover:text-bone sm:left-8"
      >
        <ArrowLeft size={13} />
        Home
      </Link>

      <header className="mx-auto max-w-4xl">
        <p className="font-sans text-xs uppercase tracking-[0.16em] text-bone-dim">Lab / 001</p>
        <h1 className="mt-4 font-sans text-5xl font-medium tracking-tight text-bone sm:text-6xl">
          Seven small experiments.
        </h1>
        <p className="mt-6 max-w-lg font-sans text-base leading-relaxed text-bone-dim">
          Ideas built for their own sake — a place to test an interaction, a
          type treatment or a piece of scroll physics without a client brief
          attached to it. Open any card to read the note behind it.
        </p>
      </header>

      <div className="mx-auto mt-16 grid max-w-5xl grid-cols-1 gap-4 sm:grid-cols-2">
        {experiments.map((exp) => (
          <button
            key={exp.id}
            onClick={() => setActive(exp)}
            data-cursor="open"
            className="group flex flex-col items-start rounded-2xl border border-graphite-line bg-graphite-raised p-7 text-left transition-colors hover:border-signal/60"
          >
            <span className="font-sans text-[11px] uppercase tracking-[0.12em] text-signal">{exp.code}</span>
            <h2 className="mt-4 font-sans text-xl font-medium text-bone">{exp.title}</h2>
            <p className="mt-1 text-xs uppercase tracking-[0.08em] text-bone-dim">{exp.kind}</p>
            <p className="mt-4 text-sm leading-relaxed text-bone-dim">{exp.description}</p>
          </button>
        ))}
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[90] flex items-end justify-center bg-graphite/80 backdrop-blur-sm sm:items-center"
            onClick={() => setActive(null)}
            role="dialog"
            aria-modal="true"
            aria-label={active.title}
          >
            <motion.div
              initial={{ y: 32, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 16, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-t-3xl border border-graphite-line bg-graphite-raised p-8 sm:rounded-3xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-sans text-[11px] uppercase tracking-[0.12em] text-signal">{active.code}</span>
                  <h2 className="mt-2 font-serif text-2xl italic text-bone">{active.title}</h2>
                </div>
                <button
                  onClick={() => setActive(null)}
                  aria-label="Close"
                  data-cursor="view"
                  className="rounded-full border border-graphite-line p-2 text-bone-dim transition-colors hover:border-signal hover:text-bone"
                >
                  <X size={16} />
                </button>
              </div>
              <p className="mt-4 text-xs uppercase tracking-[0.08em] text-bone-dim">{active.kind}</p>
              <p className="mt-4 font-sans text-sm leading-relaxed text-bone-dim">{active.detail}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

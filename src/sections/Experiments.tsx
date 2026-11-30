import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { experiments } from "../lib/data/experiments";

export function Experiments() {
  const prefersReduced = useReducedMotion();

  return (
    <section id="experiments" className="scroll-mt-24 border-t border-graphite-line px-6 py-24 sm:px-10 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="font-sans text-xs uppercase tracking-[0.16em] text-bone-dim">Lab / 001</p>
            <h2 className="mt-4 font-sans text-3xl font-medium tracking-tight text-bone sm:text-4xl">
              Small experiments, built for their own sake.
            </h2>
          </div>
          <Link
            to="/lab"
            data-cursor="open"
            className="group inline-flex items-center gap-2 border-b border-bone/30 pb-1 text-xs font-medium uppercase tracking-[0.1em] text-bone transition-colors hover:border-signal hover:text-signal"
          >
            Open the Lab
            <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        <motion.div
          className="no-scrollbar mt-12 flex gap-4 overflow-x-auto pb-4"
          drag={prefersReduced ? false : "x"}
          dragConstraints={{ left: -600, right: 0 }}
          dragElastic={0.08}
        >
          {experiments.map((exp) => (
            <Link
              to="/lab"
              key={exp.id}
              data-cursor="drag"
              className="w-64 shrink-0 rounded-2xl border border-graphite-line bg-graphite-raised p-6 transition-colors hover:border-signal/60"
            >
              <span className="font-sans text-[11px] uppercase tracking-[0.12em] text-signal">{exp.code}</span>
              <h3 className="mt-4 font-sans text-lg font-medium text-bone">{exp.title}</h3>
              <p className="mt-2 text-xs uppercase tracking-[0.08em] text-bone-dim">{exp.kind}</p>
              <p className="mt-4 text-sm leading-relaxed text-bone-dim">{exp.description}</p>
            </Link>
          ))}
        </motion.div>
        <p className="mt-2 text-xs uppercase tracking-[0.1em] text-bone-dim/70 sm:hidden">Swipe to browse →</p>
      </div>
    </section>
  );
}

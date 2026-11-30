import { motion, useReducedMotion } from "framer-motion";
import { featuredResult } from "../lib/data/research";

export function ResearchFeatured() {
  const prefersReduced = useReducedMotion();

  return (
    <section className="border-b border-graphite-line px-6 py-20 sm:px-10 sm:py-28">
      <div className="mx-auto max-w-3xl">
        <p className="font-sans text-xs uppercase tracking-[0.16em] text-bone-dim">02 — Featured Result</p>

        <motion.div
          initial={prefersReduced ? undefined : { opacity: 0, y: 14 }}
          whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mt-6 grid grid-cols-1 gap-8 border border-graphite-line bg-graphite-raised p-8 sm:grid-cols-[auto_1fr] sm:items-center sm:gap-10 sm:p-10"
        >
          <div className="shrink-0">
            <div className="font-sans text-6xl font-semibold tracking-tight text-signal sm:text-7xl">
              {featuredResult.stat}
            </div>
            <div className="mt-2 font-sans text-xs uppercase tracking-[0.12em] text-bone-dim">
              {featuredResult.statLabel}
            </div>
          </div>
          <div>
            <h3 className="font-serif text-xl italic text-bone">{featuredResult.title}</h3>
            <p className="mt-3 font-serif text-[15px] leading-relaxed text-bone-dim">
              {featuredResult.description}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

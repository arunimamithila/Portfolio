import { motion, useReducedMotion } from "framer-motion";
import { processStages } from "../lib/data/timeline";

export function Process() {
  const prefersReduced = useReducedMotion();

  return (
    <section className="border-t border-graphite-line px-6 py-24 sm:px-10 sm:py-32">
      <div className="mx-auto max-w-4xl">
        <p className="font-sans text-xs uppercase tracking-[0.16em] text-bone-dim">Process</p>
        <h2 className="mt-4 max-w-lg font-sans text-3xl font-medium tracking-tight text-bone sm:text-4xl">
          A consistent process, adapted to each brief.
        </h2>

        <div className="mt-16 flex flex-col">
          {processStages.map((stage, i) => (
            <motion.div
              key={stage.label}
              initial={prefersReduced ? undefined : { opacity: 0, y: 16 }}
              whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.5, delay: i * 0.04 }}
              className="grid grid-cols-[2.5rem_1fr] gap-4 border-t border-graphite-line py-6 last:border-b sm:grid-cols-[3rem_10rem_1fr] sm:gap-8"
            >
              <span className="font-serif text-sm italic text-signal">{String(i + 1).padStart(2, "0")}</span>
              <span className="font-sans text-base font-medium text-bone">{stage.label}</span>
              <span className="max-w-md font-sans text-sm leading-relaxed text-bone-dim">{stage.detail}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

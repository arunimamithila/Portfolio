import { motion, useReducedMotion } from "framer-motion";
import { researchInterests } from "../lib/data/research";

export function ResearchInterests() {
  const prefersReduced = useReducedMotion();

  return (
    <section id="interests" className="scroll-mt-24 border-b border-graphite-line px-6 py-20 sm:px-10 sm:py-28">
      <div className="mx-auto max-w-3xl">
        <p className="font-sans text-xs uppercase tracking-[0.16em] text-bone-dim">01 — Research Interests</p>
        <h2 className="mt-3 font-serif text-3xl text-bone sm:text-4xl">
          The threads that connect most of what I work on.
        </h2>

        <div className="mt-12 grid gap-x-12 gap-y-10 sm:grid-cols-2">
          {researchInterests.map((item, i) => (
            <motion.div
              key={item.title}
              initial={prefersReduced ? undefined : { opacity: 0, y: 10 }}
              whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.5, delay: i * 0.06, ease: "easeOut" }}
              className="border-t border-graphite-line pt-4"
            >
              <h3 className="font-sans text-base font-semibold text-bone">{item.title}</h3>
              <p className="mt-2 font-serif text-[15px] leading-relaxed text-bone-dim">{item.detail}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

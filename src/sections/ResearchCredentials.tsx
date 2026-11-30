import { motion, useReducedMotion } from "framer-motion";
import { researchEducation, researchSkills } from "../lib/data/research";

export function ResearchCredentials() {
  const prefersReduced = useReducedMotion();

  return (
    <section id="education" className="scroll-mt-24 border-b border-graphite-line px-6 py-20 sm:px-10 sm:py-28">
      <div className="mx-auto max-w-3xl">
        <p className="font-sans text-xs uppercase tracking-[0.16em] text-bone-dim">04 — Education</p>

        <motion.div
          initial={prefersReduced ? undefined : { opacity: 0, y: 10 }}
          whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="mt-6 flex flex-col justify-between gap-2 border-y border-graphite-line py-6 sm:flex-row sm:items-baseline"
        >
          <div>
            <h3 className="font-serif text-xl text-bone">{researchEducation.degree}</h3>
            <p className="mt-1 font-sans text-sm text-bone-dim">{researchEducation.institution}</p>
          </div>
          <span className="font-sans text-sm text-bone-dim">{researchEducation.period}</span>
        </motion.div>

        <p className="mt-16 font-sans text-xs uppercase tracking-[0.16em] text-bone-dim">06 — Methods &amp; Tools</p>
        <div className="mt-8 grid gap-x-8 gap-y-8 sm:grid-cols-3">
          {Object.entries(researchSkills).map(([category, items], i) => (
            <motion.div
              key={category}
              initial={prefersReduced ? undefined : { opacity: 0, y: 10 }}
              whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.5, delay: i * 0.06, ease: "easeOut" }}
            >
              <div className="font-sans text-[11px] uppercase tracking-[0.1em] text-signal">{category}</div>
              <ul className="mt-3 space-y-1.5 font-serif text-base text-bone">
                {items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

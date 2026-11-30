import { motion, useReducedMotion } from "framer-motion";
import { publicationGroups } from "../lib/data/research";

export function Publications() {
  const prefersReduced = useReducedMotion();

  return (
    <section id="publications" className="scroll-mt-24 border-b border-graphite-line px-6 py-20 sm:px-10 sm:py-28">
      <div className="mx-auto max-w-3xl">
        <p className="font-sans text-xs uppercase tracking-[0.16em] text-bone-dim">03 — Publications &amp; Working Papers</p>
        <h2 className="mt-3 font-serif text-3xl text-bone sm:text-4xl">Accepted, submitted, in progress.</h2>

        {publicationGroups.map((group) => (
          <div key={group.heading} className="mt-14">
            <h3 className="font-sans text-xs uppercase tracking-[0.16em] text-signal">{group.heading}</h3>
            <div className="mt-4 border-t border-graphite-line">
              {group.items.map((pub, i) => (
                <motion.article
                  key={pub.title}
                  initial={prefersReduced ? undefined : { opacity: 0, y: 12 }}
                  whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.5, delay: Math.min(i, 4) * 0.04, ease: "easeOut" }}
                  className="grid grid-cols-1 gap-3 border-b border-graphite-line py-8 sm:grid-cols-[5.5rem_1fr] sm:gap-6"
                >
                  <div className="font-sans text-sm text-bone-dim">{pub.year}</div>
                  <div>
                    <h4 className="font-serif text-lg font-medium leading-snug text-bone sm:text-xl">{pub.title}</h4>
                    <p className="mt-2 max-w-2xl font-serif text-[15px] leading-relaxed text-bone-dim">
                      {pub.description}
                    </p>
                    <div className="mt-3 flex flex-wrap items-center gap-3">
                      <span
                        className={`border px-2 py-0.5 font-sans text-[11px] font-medium uppercase tracking-[0.05em] ${
                          pub.status === "Accepted"
                            ? "border-signal bg-signal text-graphite"
                            : "border-signal-dim text-signal"
                        }`}
                      >
                        {pub.status}
                      </span>
                      <span className="font-serif text-sm italic text-bone-dim">{pub.venue}</span>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

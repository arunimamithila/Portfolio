import { motion, useReducedMotion } from "framer-motion";
import { FileText } from "lucide-react";
import { timeline } from "../lib/data/timeline";
import { MagneticButton } from "../components/MagneticButton";

export function Experience() {
  const prefersReduced = useReducedMotion();

  return (
    <section className="border-t border-graphite-line px-6 py-24 sm:px-10 sm:py-32">
      <div className="mx-auto max-w-4xl">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="font-sans text-xs uppercase tracking-[0.16em] text-bone-dim">Resume</p>
            <h2 className="mt-4 font-sans text-3xl font-medium tracking-tight text-bone sm:text-4xl">
              Education, experience, research.
            </h2>
          </div>

          <MagneticButton
            as="a"
            href="/resume.pdf"
            download
            cursorState="open"
            className="flex items-center gap-2 rounded-full border border-graphite-line px-5 py-2.5 text-xs font-medium uppercase tracking-[0.1em] text-bone transition-colors hover:border-signal hover:text-signal"
          >
            <FileText size={14} />
            View Resume
          </MagneticButton>
        </div>

        <div className="mt-14 flex flex-col">
          {timeline.map((entry, i) => (
            <motion.div
              key={entry.title}
              initial={prefersReduced ? undefined : { opacity: 0, y: 16 }}
              whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="grid grid-cols-1 gap-2 border-t border-graphite-line py-6 last:border-b sm:grid-cols-[9rem_1fr] sm:gap-8"
            >
              <div className="flex flex-col gap-1">
                <span className="font-sans text-xs uppercase tracking-[0.1em] text-bone-dim">{entry.period}</span>
                <span className="w-fit rounded-full border border-graphite-line px-2 py-0.5 text-[10px] uppercase tracking-[0.08em] text-signal">
                  {entry.category}
                </span>
              </div>
              <div>
                <h3 className="font-sans text-base font-medium text-bone">{entry.title}</h3>
                <p className="text-sm text-bone-dim">{entry.place}</p>
                <p className="mt-2 max-w-md font-sans text-sm leading-relaxed text-bone-dim">{entry.detail}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { motion, useReducedMotion } from "framer-motion";
import type { Project } from "../../lib/data/projects";
import { BackToWork } from "./shared";

/**
 * Brutalist — a fixed three-colour palette (independent of the site's
 * design/research tokens), one condensed display face, thick black
 * borders, hard-stepped motion instead of eased curves. Deliberately the
 * loudest, least "designed-feeling" template in the set.
 */
export function BrutalistCaseStudy({ project, next }: { project: Project; next: Project }) {
  const prefersReduced = useReducedMotion();
  const [yellow] = project.palette;
  const white = "#f5f5f0";
  const snap = prefersReduced
    ? { duration: 0.01 }
    : { duration: 0.18, ease: [0.5, 0, 1, 0] as [number, number, number, number] };

  return (
    <article style={{ background: "#0a0a0a", color: white, fontFamily: "'Archivo Black', sans-serif" }} className="pb-32">
      <BackToWork className="!rounded-none !border-2 !border-black !bg-yellow-300 !text-black !backdrop-blur-none" />

      <header className="border-b-4 px-6 pb-16 pt-32 sm:px-10 sm:pt-40" style={{ borderColor: yellow }}>
        <div className="mx-auto max-w-5xl">
          <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.08em]" style={{ color: yellow }}>
            <span>{`CASE / 00${project.number}`}</span>
            <span>{project.category}</span>
            <span>{project.year}</span>
          </div>
          <motion.h1
            initial={prefersReduced ? undefined : { opacity: 0 }}
            animate={prefersReduced ? undefined : { opacity: 1 }}
            transition={snap}
            className="mt-6 text-6xl uppercase leading-[0.92] sm:text-8xl"
          >
            {project.title}
          </motion.h1>
          <p
            className="mt-8 max-w-xl border-l-4 pl-4 text-sm normal-case leading-relaxed"
            style={{ borderColor: yellow, fontFamily: "'Space Grotesk', sans-serif" }}
          >
            {project.description}
          </p>
        </div>
      </header>

      <div className="grid grid-cols-2 gap-4 border-b-4 px-6 py-8 sm:grid-cols-3 sm:px-10" style={{ borderColor: yellow }}>
        {project.outcome.map((stat) => (
          <div key={stat.label} className="border-2 p-4" style={{ borderColor: yellow }}>
            <div className="text-3xl" style={{ color: yellow }}>
              {stat.value}
            </div>
            <div
              className="mt-1 text-[11px] uppercase tracking-[0.06em] normal-case"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              {stat.label}
            </div>
          </div>
        ))}
      </div>

      <div className="mx-auto max-w-5xl px-6 sm:px-10">
        {project.caseStudy.map((section, i) => (
          <motion.div
            key={section.id}
            initial={prefersReduced ? undefined : { opacity: 0, y: 24 }}
            whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={snap}
            className="grid grid-cols-1 gap-3 border-b-4 py-10 sm:grid-cols-[9rem_1fr] sm:gap-8 sm:py-12"
            style={{ borderColor: i % 2 === 0 ? yellow : white }}
          >
            <div>
              <span
                className="inline-block border-2 px-2 py-1 text-[11px] uppercase tracking-[0.04em]"
                style={{ borderColor: yellow, color: yellow }}
              >
                {section.label}
              </span>
            </div>
            <div>
              <h2 className="text-2xl uppercase leading-tight sm:text-3xl">{section.heading}</h2>
              <p
                className="mt-4 max-w-xl text-sm normal-case leading-relaxed opacity-90"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                {section.body}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      <div style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
        <div className="mx-auto mt-16 max-w-5xl px-6 sm:px-10">
          <p className="text-xs uppercase tracking-[0.1em]" style={{ color: yellow }}>
            Next Project
          </p>
          <a
            href={`/work/${next.slug}`}
            data-cursor="open"
            className="mt-4 flex items-center justify-between gap-6 border-t-4 py-8"
            style={{ borderColor: yellow, fontFamily: "'Archivo Black', sans-serif" }}
          >
            <span className="text-3xl uppercase tracking-tight sm:text-5xl">{next.title}</span>
            <span
              className="flex h-12 w-12 shrink-0 items-center justify-center border-2 text-xl"
              style={{ borderColor: yellow, color: yellow }}
            >
              →
            </span>
          </a>
        </div>
      </div>
    </article>
  );
}

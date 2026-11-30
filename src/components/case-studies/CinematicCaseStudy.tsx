import { motion, useReducedMotion } from "framer-motion";
import type { Project } from "../../lib/data/projects";
import { VisualPlaceholder } from "../VisualPlaceholder";
import { BackToWork, NextProject } from "./shared";

/**
 * Cinematic — full-bleed, high-contrast panels with big scroll-driven
 * headline moments. Suits a brand rebuild with real atmosphere to lean on.
 */
export function CinematicCaseStudy({ project, next }: { project: Project; next: Project }) {
  const prefersReduced = useReducedMotion();
  const [dark, light] = project.palette;

  return (
    <article className="pb-32">
      <BackToWork className="!bg-black/40" />

      {/* Full-bleed opening panel */}
      <header
        className="relative flex min-h-[92svh] flex-col justify-end overflow-hidden px-6 pb-16 pt-32 sm:px-10 sm:pb-24"
        style={{ background: `radial-gradient(120% 100% at 50% 0%, ${light}22, ${dark})` }}
      >
        <div className="pointer-events-none absolute inset-0 opacity-40" style={{ background: `linear-gradient(180deg, transparent 40%, ${dark})` }} />
        <div className="relative mx-auto w-full max-w-5xl">
          <div className="flex flex-wrap items-center gap-3 font-sans text-xs uppercase tracking-[0.16em]" style={{ color: light }}>
            <span>{`CASE / 00${project.number}`}</span>
            <span className="opacity-70">{project.category}</span>
            <span className="opacity-70">{project.year}</span>
          </div>
          <motion.h1
            initial={prefersReduced ? undefined : { opacity: 0, y: 40 }}
            animate={prefersReduced ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 font-serif text-6xl italic leading-[0.95] text-bone sm:text-8xl"
          >
            {project.title}
          </motion.h1>
          <p className="mt-8 max-w-xl font-sans text-base leading-relaxed" style={{ color: `${light}cc` }}>
            {project.description}
          </p>
        </div>
      </header>

      {/* Outcome strip */}
      <div className="border-y border-white/10 px-6 py-8 sm:px-10" style={{ background: dark }}>
        <div className="mx-auto flex max-w-5xl flex-wrap gap-x-12 gap-y-4">
          {project.outcome.map((stat) => (
            <div key={stat.label}>
              <div className="font-serif text-2xl italic sm:text-3xl" style={{ color: light }}>
                {stat.value}
              </div>
              <div className="mt-1 text-xs uppercase tracking-[0.1em]" style={{ color: `${light}99` }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll-driven section panels */}
      {project.caseStudy.map((section, i) => {
        const flip = i % 2 === 1;
        return (
          <section
            key={section.id}
            className="relative flex min-h-[70svh] items-center overflow-hidden border-b border-white/10 px-6 py-20 sm:px-10"
            style={{ background: i % 2 === 0 ? dark : `${dark}` }}
          >
            <div
              className={`mx-auto grid w-full max-w-5xl items-center gap-10 sm:grid-cols-2 ${flip ? "sm:[&>*:first-child]:order-2" : ""}`}
            >
              <motion.div
                initial={prefersReduced ? undefined : { opacity: 0, y: 50 }}
                whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.45 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              >
                <span className="font-sans text-xs uppercase tracking-[0.14em]" style={{ color: light }}>
                  {section.label}
                </span>
                <h2 className="mt-4 font-serif text-3xl italic leading-tight text-bone sm:text-4xl">
                  {section.heading}
                </h2>
                <p className="mt-5 max-w-md font-sans text-[15px] leading-relaxed" style={{ color: `${light}b3` }}>
                  {section.body}
                </p>
              </motion.div>
              <motion.div
                initial={prefersReduced ? undefined : { opacity: 0, scale: 0.92 }}
                whileInView={prefersReduced ? undefined : { opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              >
                <VisualPlaceholder
                  label={section.label.replace(/^\d+\s*—\s*/, "")}
                  meta={project.title}
                  palette={i % 2 === 0 ? [dark, light] : [light, dark]}
                  aspect="aspect-[4/3]"
                />
              </motion.div>
            </div>
          </section>
        );
      })}

      <div className="px-6 sm:px-10" style={{ background: dark }}>
        <NextProject next={next} />
      </div>
    </article>
  );
}

import { motion, useReducedMotion } from "framer-motion";
import type { Project } from "../../lib/data/projects";
import { VisualPlaceholder } from "../VisualPlaceholder";
import { BackToWork, NextProject } from "./shared";

// A hand-tuned mosaic — bigger tiles for the sections that carry the most
// weight (overview and outcome), everything else sized evenly around them.
const SPANS: { col: number; row: number }[] = [
  { col: 2, row: 2 }, // overview
  { col: 1, row: 1 }, // problem
  { col: 1, row: 1 }, // research
  { col: 2, row: 1 }, // insights
  { col: 1, row: 1 }, // ia
  { col: 1, row: 1 }, // wireframes
  { col: 2, row: 1 }, // system
  { col: 1, row: 1 }, // ui
  { col: 1, row: 1 }, // interaction
  { col: 2, row: 2 }, // outcome
];

/**
 * Bento — a scannable mosaic grid instead of a linear scroll. Suits a
 * multi-module dashboard product: the case study itself reads like the
 * modular product it describes.
 */
export function BentoCaseStudy({ project, next }: { project: Project; next: Project }) {
  const prefersReduced = useReducedMotion();

  return (
    <article className="px-6 pb-32 pt-32 sm:px-10 sm:pt-40">
      <BackToWork />

      <header className="mx-auto max-w-5xl">
        <div className="flex flex-wrap items-center gap-3 font-sans text-xs uppercase tracking-[0.14em] text-bone-dim">
          <span className="text-signal">{`CASE / 00${project.number}`}</span>
          <span>{project.category}</span>
          <span>{project.year}</span>
        </div>
        <h1 className="mt-6 font-sans text-5xl font-medium tracking-tight text-bone sm:text-7xl">
          {project.title}
        </h1>
        <p className="mt-6 max-w-xl font-sans text-base leading-relaxed text-bone-dim">{project.description}</p>

        <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 border-t border-graphite-line pt-6">
          {project.outcome.map((stat) => (
            <div key={stat.label} className="flex items-baseline gap-2">
              <span className="font-sans text-lg font-semibold text-signal">{stat.value}</span>
              <span className="text-xs uppercase tracking-[0.08em] text-bone-dim">{stat.label}</span>
            </div>
          ))}
        </div>
      </header>

      <div className="mx-auto mt-12 grid max-w-5xl auto-rows-[minmax(160px,auto)] grid-cols-1 gap-3 sm:grid-cols-4 sm:gap-4">
        {project.caseStudy.map((section, i) => {
          const span = SPANS[i] ?? { col: 1, row: 1 };
          const isFeature = span.col === 2 && span.row === 2;
          return (
            <motion.div
              key={section.id}
              initial={prefersReduced ? undefined : { opacity: 0, scale: 0.97 }}
              whileInView={prefersReduced ? undefined : { opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: (i % 5) * 0.05, ease: "easeOut" }}
              className={`group flex flex-col justify-between overflow-hidden rounded-2xl border border-graphite-line bg-graphite-raised p-5 transition-colors hover:border-signal sm:p-6 ${
                span.col === 2 ? "sm:col-span-2" : "sm:col-span-1"
              } ${span.row === 2 ? "sm:row-span-2" : "sm:row-span-1"} ${isFeature ? "sm:p-7" : ""}`}
            >
              <div>
                <span className="font-sans text-[11px] uppercase tracking-[0.1em] text-signal">{section.label}</span>
                <h2
                  className={`mt-3 font-sans font-medium leading-snug text-bone ${
                    isFeature ? "text-2xl sm:text-3xl" : "text-lg"
                  }`}
                >
                  {section.heading}
                </h2>
                <p className={`mt-3 font-sans leading-relaxed text-bone-dim ${isFeature ? "text-sm" : "text-[13px]"}`}>
                  {section.body}
                </p>
              </div>
              {i === 0 && (
                <div className="mt-5 hidden sm:block">
                  <VisualPlaceholder label={project.title} meta={project.category} palette={project.palette} aspect="aspect-[16/9]" />
                </div>
              )}
            </motion.div>
          );
        })}
      </div>

      <NextProject next={next} />
    </article>
  );
}

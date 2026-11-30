import { motion, useReducedMotion } from "framer-motion";
import type { Project } from "../../lib/data/projects";
import { BackToWork } from "./shared";

const bevel = (accent: string) => ({
  border: `4px solid ${accent}`,
  boxShadow: "inset -4px -4px 0 rgba(0,0,0,.45), inset 4px 4px 0 rgba(255,255,255,.12)",
});

/**
 * Pixel — Press Start 2P for display type, a 4-colour retro palette, and
 * beveled "8-bit panel" boxes instead of soft cards. Motion steps in
 * discrete frames rather than easing, echoing sprite animation.
 */
export function PixelCaseStudy({ project, next }: { project: Project; next: Project }) {
  const prefersReduced = useReducedMotion();
  const [purple, gold] = project.palette;
  const bg = purple;
  const step = { duration: prefersReduced ? 0.01 : 0.12, ease: "linear" as const };

  return (
    <article style={{ background: bg, color: "#f2f0e8" }} className="pb-32">
      <BackToWork className="!rounded-none !border-2 !backdrop-blur-none" />

      <header className="border-b-4 px-6 pb-16 pt-32 sm:px-10 sm:pt-40" style={{ borderColor: gold }}>
        <div className="mx-auto max-w-4xl">
          <div
            className="flex flex-wrap items-center gap-4 text-[10px] uppercase"
            style={{ fontFamily: "'Press Start 2P', monospace", color: gold, lineHeight: 1.8 }}
          >
            <span>{`CASE 00${project.number}`}</span>
            <span className="opacity-70">{project.year}</span>
          </div>
          <motion.h1
            initial={prefersReduced ? undefined : { opacity: 0 }}
            animate={prefersReduced ? undefined : { opacity: 1 }}
            transition={step}
            className="mt-6 text-2xl leading-relaxed sm:text-4xl"
            style={{ fontFamily: "'Press Start 2P', monospace", color: "#f2f0e8" }}
          >
            {project.title}
          </motion.h1>
          <p className="mt-6 max-w-xl text-sm leading-relaxed" style={{ fontFamily: "'IBM Plex Mono', monospace", color: "#c9c4dd" }}>
            {project.category}
          </p>
          <p className="mt-4 max-w-xl text-sm leading-relaxed" style={{ fontFamily: "'IBM Plex Mono', monospace", color: "#9a94b8" }}>
            {project.description}
          </p>
        </div>
      </header>

      <div className="mx-auto grid max-w-4xl grid-cols-1 gap-4 px-6 py-10 sm:grid-cols-3 sm:px-10">
        {project.outcome.map((stat) => (
          <div key={stat.label} className="p-4" style={bevel(gold)}>
            <div className="text-lg" style={{ fontFamily: "'Press Start 2P', monospace", color: gold }}>
              {stat.value}
            </div>
            <div
              className="mt-2 text-[10px] uppercase leading-relaxed"
              style={{ fontFamily: "'IBM Plex Mono', monospace", color: "#c9c4dd" }}
            >
              {stat.label}
            </div>
          </div>
        ))}
      </div>

      <div className="mx-auto max-w-4xl px-6 sm:px-10">
        {project.caseStudy.map((section, i) => (
          <motion.div
            key={section.id}
            initial={prefersReduced ? undefined : { opacity: 0 }}
            whileInView={prefersReduced ? undefined : { opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={step}
            className="mb-6 p-6"
            style={{ ...bevel(gold), background: i % 2 === 0 ? bg : "#170f34" }}
          >
            <span
              className="inline-block px-2 py-1 text-[9px] uppercase"
              style={{ fontFamily: "'Press Start 2P', monospace", background: gold, color: bg }}
            >
              {section.label}
            </span>
            <h2
              className="mt-4 text-base leading-relaxed sm:text-lg"
              style={{ fontFamily: "'Press Start 2P', monospace", color: "#f2f0e8" }}
            >
              {section.heading}
            </h2>
            <p
              className="mt-4 max-w-xl text-sm leading-relaxed"
              style={{ fontFamily: "'IBM Plex Mono', monospace", color: "#c9c4dd" }}
            >
              {section.body}
            </p>
          </motion.div>
        ))}
      </div>

      <div className="mx-auto mt-10 max-w-4xl px-6 sm:px-10">
        <p className="text-[10px] uppercase" style={{ fontFamily: "'Press Start 2P', monospace", color: gold }}>
          Next Level
        </p>
        <a
          href={`/work/${next.slug}`}
          data-cursor="open"
          className="mt-4 flex items-center justify-between gap-6 p-6"
          style={{ ...bevel(gold), background: "#170f34" }}
        >
          <span className="text-base leading-relaxed sm:text-xl" style={{ fontFamily: "'Press Start 2P', monospace" }}>
            {next.title}
          </span>
          <span className="text-2xl" style={{ color: gold }}>
            ▶
          </span>
        </a>
      </div>
    </article>
  );
}

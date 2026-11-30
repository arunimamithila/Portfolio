import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { projects } from "../lib/data/projects";
import { VisualPlaceholder } from "../components/VisualPlaceholder";
import { SectionLabel } from "../components/SectionLabel";
import { ArrowUpRight } from "lucide-react";

function ProjectRow({ project }: { project: (typeof projects)[number] }) {
  const prefersReduced = useReducedMotion();
  const reversed = project.layout === "split-right";
  const isVertical = project.layout === "vertical";

  const textBlock = (
    <div className="flex flex-col justify-center gap-6">
      <SectionLabel index={project.number} total={String(projects.length).padStart(2, "0")}>
        {project.category}
      </SectionLabel>

      <h3 className="font-sans text-4xl font-medium tracking-tight text-bone sm:text-5xl">
        {project.title}
      </h3>

      <p className="max-w-sm font-sans text-sm leading-relaxed text-bone-dim">
        {project.description}
      </p>

      <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs uppercase tracking-[0.1em] text-bone-dim">
        {project.disciplines.map((d) => (
          <span key={d}>{d}</span>
        ))}
      </div>

      <Link
        to={`/work/${project.slug}`}
        data-cursor="open"
        className="group inline-flex w-fit items-center gap-2 border-b border-bone/30 pb-1 text-xs font-medium uppercase tracking-[0.1em] text-bone transition-colors hover:border-signal hover:text-signal"
      >
        View Case Study
        <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </Link>
    </div>
  );

  const visual = (
    <Link to={`/work/${project.slug}`} className="block" data-cursor="view">
      <VisualPlaceholder
        label={project.title}
        meta={`CASE / 00${project.number}`}
        palette={project.palette}
        src={project.cover}
        alt={`${project.title} preview`}
        aspect={isVertical ? "aspect-[3/4]" : "aspect-[16/11]"}
      />
    </Link>
  );

  return (
    <motion.div
      initial={prefersReduced ? undefined : { opacity: 0, y: 24 }}
      whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="border-t border-graphite-line py-16 sm:py-24"
    >
      {isVertical ? (
        <div className="mx-auto grid max-w-3xl gap-10">
          <div className="mx-auto w-full max-w-sm">{visual}</div>
          {textBlock}
        </div>
      ) : (
        <div className={`grid gap-10 sm:grid-cols-2 sm:gap-16 ${reversed ? "sm:[&>*:first-child]:order-2" : ""}`}>
          {textBlock}
          {visual}
        </div>
      )}
    </motion.div>
  );
}

export function Work() {
  return (
    <section id="work" className="scroll-mt-24 px-6 sm:px-10">
      <div className="mx-auto max-w-6xl pt-24 sm:pt-32">
        <div className="font-sans text-xs uppercase tracking-[0.16em] text-bone-dim">
          <span className="text-signal">Selected</span> Work
        </div>
        <h2 className="mt-4 font-sans text-4xl font-medium tracking-tight text-bone sm:text-5xl">
          Six projects, six different problems.
        </h2>
      </div>

      <div className="mx-auto max-w-6xl">
        {projects.map((project) => (
          <ProjectRow key={project.slug} project={project} />
        ))}
      </div>
    </section>
  );
}

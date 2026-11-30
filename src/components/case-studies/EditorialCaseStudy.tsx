import { motion, useReducedMotion } from "framer-motion";
import type { CaseStudyImage, CaseStudyItem, Project } from "../../lib/data/projects";
import { VisualPlaceholder } from "../VisualPlaceholder";
import { BackToWork, NextProject } from "./shared";


function SectionItems({ items }: { items: CaseStudyItem[] }) {
  const hasTitles = items.some((item) => item.title);
  return (
    <ul className="mt-6 space-y-5">
      {items.map((item, idx) => (
        <li key={item.title ?? item.text} className="flex gap-4 border-t border-graphite-line pt-5 first:border-t-0 first:pt-0">
          <span className="mt-1 font-sans text-xs tabular-nums text-signal">{String(idx + 1).padStart(2, "0")}</span>
          <div>
            {item.title && <h3 className="font-sans text-base font-medium text-bone">{item.title}</h3>}
            <p className={`font-sans text-base leading-relaxed text-bone-dim ${hasTitles ? "mt-1" : ""}`}>{item.text}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

function SectionImage({ image }: { image: CaseStudyImage }) {
  return (
    <figure className="mt-8">
      {image.scroll ? (
        <div
          tabIndex={0}
          role="region"
          aria-label={image.alt}
          className="max-h-[640px] overflow-y-auto overflow-x-hidden rounded-xl border border-graphite-line focus:outline-none focus-visible:border-signal"
        >
          <img src={image.src} alt={image.alt} loading="lazy" decoding="async" className="block h-auto w-full" />
        </div>
      ) : (
        <div className="overflow-hidden rounded-xl border border-graphite-line">
          <img
            src={image.src}
            alt={image.alt}
            loading="lazy"
            decoding="async"
            className={`block h-auto w-full ${image.aspect ?? ""}`}
          />
        </div>
      )}
      {image.caption && (
        <figcaption className="mt-3 text-xs uppercase tracking-[0.1em] text-bone-dim">{image.caption}</figcaption>
      )}
    </figure>
  );
}

/**
 * Editorial — sticky marginal labels, italic serif headings, a magazine-
 * feature reading rhythm. The original template; used for the audit case
 * study, where a calm, analytical voice suits the content best.
 */
export function EditorialCaseStudy({ project, next }: { project: Project; next: Project }) {
  const prefersReduced = useReducedMotion();

  return (
    <article className="px-6 pb-32 pt-32 sm:px-10 sm:pt-40">
      <BackToWork />

      <header className="mx-auto max-w-4xl">
        <div className="flex flex-wrap items-center gap-3 font-sans text-xs uppercase tracking-[0.14em] text-bone-dim">
          <span className="text-signal">{`CASE / 00${project.number}`}</span>
          <span>{project.category}</span>
          <span>{project.year}</span>
        </div>
        <h1 className="mt-6 font-sans text-5xl font-medium tracking-tight text-bone sm:text-7xl">
          {project.title}
        </h1>
        <p className="mt-6 max-w-xl font-sans text-base leading-relaxed text-bone-dim">
          {project.description}
        </p>
      </header>

      <div className="mx-auto mt-14 max-w-5xl">
        <VisualPlaceholder
          label={project.title}
          meta={`${project.category} — ${project.year}`}
          palette={project.palette}
          src={project.cover}
          alt={`${project.title} — cover`}
          aspect={project.cover ? "aspect-[3647/2619]" : "aspect-[16/9]"}
        />
      </div>

      <div className="mx-auto mt-14 grid max-w-5xl grid-cols-2 gap-6 border-y border-graphite-line py-8 sm:grid-cols-3">
        {project.outcome.map((stat) => (
          <div key={stat.label}>
            <div className="font-serif text-2xl italic text-signal sm:text-3xl">{stat.value}</div>
            <div className="mt-1 text-xs uppercase tracking-[0.1em] text-bone-dim">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="mx-auto mt-4 max-w-5xl">
        {project.caseStudy.map((section, i) => (
          <motion.div
            key={section.id}
            initial={prefersReduced ? undefined : { opacity: 0, y: 20 }}
            whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 gap-4 border-b border-graphite-line py-12 sm:grid-cols-[13rem_1fr] sm:gap-12 sm:py-16"
          >
            <div className="sm:sticky sm:top-28 sm:self-start">
              <span className="font-sans text-xs uppercase tracking-[0.12em] text-signal">{section.label}</span>
            </div>
            <div className="max-w-xl">
              <h2 className="font-serif text-2xl italic text-bone sm:text-3xl">{section.heading}</h2>
              {section.body.split("\n\n").filter(Boolean).map((para) => (
                <p key={para} className="mt-4 font-sans text-base leading-relaxed text-bone-dim">
                  {para}
                </p>
              ))}
              {section.items && <SectionItems items={section.items} />}
              {section.images?.map((image) => (
                <SectionImage key={image.src} image={image} />
              ))}
              {(i === 5 || i === 6) && (
                <div className="mt-8 grid grid-cols-2 gap-3">
                  <VisualPlaceholder label="Before" meta="v1" palette={project.palette} aspect="aspect-[3/4]" />
                  <VisualPlaceholder
                    label="After"
                    meta="Final"
                    palette={[project.palette[1], project.palette[0]]}
                    aspect="aspect-[3/4]"
                  />
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      {project.info && (
        <section aria-labelledby="project-info" className="mx-auto max-w-5xl py-12 sm:py-16">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-[13rem_1fr] sm:gap-12">
            <h2 id="project-info" className="font-sans text-xs uppercase tracking-[0.12em] text-signal">
              Project information
            </h2>
            <dl className="max-w-xl divide-y divide-graphite-line border-y border-graphite-line">
              {project.info.map((row) => (
                <div key={row.label} className="grid grid-cols-[8rem_1fr] gap-4 py-3 sm:grid-cols-[10rem_1fr]">
                  <dt className="text-xs uppercase tracking-[0.1em] text-bone-dim">{row.label}</dt>
                  <dd className="font-sans text-sm text-bone">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      )}

      <NextProject next={next} />
    </article>
  );
}

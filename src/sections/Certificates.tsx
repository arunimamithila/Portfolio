import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { certificates } from "../lib/data/certificates";

/**
 * Certificates grid, shared by both modes. Uses only the theme tokens, so it
 * re-skins automatically (graphite/coral in Design, paper/navy in Research).
 */
export function Certificates({
  id = "certificates",
  eyebrow = "Certificates",
  narrow = false,
}: {
  id?: string;
  eyebrow?: string;
  narrow?: boolean;
}) {
  const prefersReduced = useReducedMotion();

  return (
    <section id={id} className="scroll-mt-24 border-t border-graphite-line px-6 py-24 sm:px-10 sm:py-32">
      <div className={`mx-auto ${narrow ? "max-w-3xl" : "max-w-5xl"}`}>
        <p className="font-sans text-xs uppercase tracking-[0.16em] text-bone-dim">{eyebrow}</p>
        <h2 className="mt-4 font-sans text-3xl font-medium tracking-tight text-bone sm:text-4xl">
          Certified in AI-integrated UX.
        </h2>
        <p className="mt-4 max-w-xl font-sans text-sm leading-relaxed text-bone-dim">
          A four-course track from Grameenphone Academy covering UX research, design systems and
          design decision-making with AI, completed February–March 2026.
        </p>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {certificates.map((c, i) => (
            <motion.a
              key={c.title}
              href={c.pdf}
              target="_blank"
              rel="noreferrer"
              data-cursor="open"
              initial={prefersReduced ? undefined : { opacity: 0, y: 16 }}
              whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: (i % 2) * 0.06, ease: "easeOut" }}
              className={`group block border border-graphite-line bg-graphite-raised transition-colors hover:border-signal ${
                c.featured ? "sm:col-span-2" : ""
              }`}
            >
              <div className="overflow-hidden border-b border-graphite-line bg-white">
                <img
                  src={c.image}
                  alt={`${c.title} certificate from ${c.issuer}`}
                  loading="lazy"
                  className="aspect-[1919/1078] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </div>
              <div className="flex items-start justify-between gap-4 p-5">
                <div>
                  <h3 className="font-sans text-base font-medium text-bone">{c.title}</h3>
                  <p className="mt-1 font-sans text-xs text-bone-dim">
                    {c.issuer} · {c.program}
                  </p>
                </div>
                <div className="flex shrink-0 flex-col items-end gap-2">
                  <span className="font-sans text-[11px] uppercase tracking-[0.1em] text-bone-dim">{c.date}</span>
                  <ArrowUpRight
                    size={16}
                    className="text-signal transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

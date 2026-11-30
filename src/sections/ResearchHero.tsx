import { motion, useReducedMotion } from "framer-motion";

const META = [
  { label: "Dhaka, Bangladesh" },
  { label: "Email", href: "mailto:hello@mithila.design" },
  { label: "Google Scholar", href: "https://scholar.google.com/" },
  { label: "GitHub", href: "https://www.github.com" },
  { label: "Dribbble", href: "https://dribbble.com/mithila-arunima" },
  { label: "ORCID", href: "#" },
];

export function ResearchHero() {
  const prefersReduced = useReducedMotion();

  return (
    <section className="paper-rules relative border-b border-graphite-line px-6 pb-16 pt-32 sm:px-10 sm:pb-20 sm:pt-40">
      <div className="mx-auto max-w-3xl">
        <motion.p
          initial={prefersReduced ? undefined : { opacity: 0 }}
          animate={prefersReduced ? undefined : { opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="font-sans text-xs uppercase tracking-[0.18em] text-signal"
        >
          Computer Science Researcher
        </motion.p>

        <motion.h1
          initial={prefersReduced ? undefined : { opacity: 0, y: 14 }}
          animate={prefersReduced ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08, ease: "easeOut" }}
          className="mt-6 font-serif text-5xl font-medium text-bone sm:text-6xl"
        >
          Mithila Arunima
        </motion.h1>

        <motion.p
          initial={prefersReduced ? undefined : { opacity: 0, y: 14 }}
          animate={prefersReduced ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.16, ease: "easeOut" }}
          className="mt-6 max-w-2xl font-serif text-lg leading-relaxed text-bone sm:text-xl"
        >
          Final-year Computer Science &amp; Engineering student at United International
          University, working across deepfake detection, federated learning for IoT
          security, and efficient NLP for low-resource languages. I care about research
          that holds up under scrutiny — including when the honest answer is a negative
          result.
        </motion.p>

        <motion.div
          initial={prefersReduced ? undefined : { opacity: 0 }}
          animate={prefersReduced ? undefined : { opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-8 flex flex-wrap gap-x-6 gap-y-2 font-sans text-sm text-bone-dim"
        >
          {META.map((item) =>
            item.href ? (
              <a
                key={item.label}
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel={item.href.startsWith("http") ? "noreferrer" : undefined}
                data-cursor="view"
                className="border-b border-signal-dim text-signal transition-opacity hover:opacity-70"
              >
                {item.label}
              </a>
            ) : (
              <span key={item.label}>{item.label}</span>
            )
          )}
        </motion.div>
      </div>
    </section>
  );
}

import { motion, useReducedMotion } from "framer-motion";
import { Marquee } from "../components/Marquee";

const HIGHLIGHTS = ["technology", "disappears"];

export function Introduction() {
  const prefersReduced = useReducedMotion();
  const words = "I design interfaces, systems and digital experiences where technology disappears and the experience remains.".split(" ");

  return (
    <section className="px-6 py-24 sm:px-10 sm:py-32">
      <div className="mx-auto max-w-4xl">
        <p className="font-serif text-2xl leading-snug text-bone sm:text-4xl sm:leading-snug">
          {words.map((word, i) => {
            const clean = word.replace(/[.,]/g, "");
            const isHighlight = HIGHLIGHTS.includes(clean);
            return (
              <motion.span
                key={i}
                initial={prefersReduced ? undefined : { opacity: 0.25 }}
                whileInView={prefersReduced ? undefined : { opacity: 1 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 0.4, delay: i * 0.015 }}
                className={isHighlight ? "italic text-signal" : undefined}
              >
                {word}{" "}
              </motion.span>
            );
          })}
        </p>
      </div>

      <div className="mt-20 border-y border-graphite-line py-4 text-sm text-bone-dim sm:mt-28">
        <Marquee
          items={["UI/UX", "Product Design", "Interaction", "Creative Technology", "AI"]}
        />
      </div>
    </section>
  );
}

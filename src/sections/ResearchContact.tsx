import { Mail } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { useModeSwitch } from "../lib/ModeSwitchContext";

export function ResearchContact() {
  const prefersReduced = useReducedMotion();
  const { switchTo } = useModeSwitch();

  return (
    <section id="r-contact" className="scroll-mt-24 px-6 py-24 sm:px-10 sm:py-32">
      <div className="mx-auto max-w-3xl">
        <p className="font-sans text-xs uppercase tracking-[0.16em] text-bone-dim">07 — Get in Touch</p>

        <motion.h2
          initial={prefersReduced ? undefined : { opacity: 0, y: 12 }}
          whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mt-5 max-w-xl font-serif text-3xl leading-snug text-bone sm:text-4xl"
        >
          Open to research collaborations, reviewer requests, and interesting problems.
        </motion.h2>

        <a
          href="mailto:arunimamithila@gmail.com"
          data-cursor="open"
          className="mt-9 inline-flex items-center gap-2 border border-signal px-6 py-3 font-sans text-sm font-medium uppercase tracking-[0.08em] text-signal transition-colors hover:bg-signal hover:text-graphite"
        >
          <Mail size={15} />
          Email Me
        </a>

        <p className="mt-16 border-t border-graphite-line pt-8 font-sans text-sm text-bone-dim">
          Prefer the design &amp; creative side?{" "}
          <button
            onClick={() => switchTo("design")}
            data-cursor="view"
            className="border-b border-signal-dim text-signal transition-opacity hover:opacity-70"
          >
            Switch to Design Mode →
          </button>
        </p>
      </div>
    </section>
  );
}

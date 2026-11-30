import { useRef } from "react";
import { motion, useScroll, useTransform, useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import { RevealText } from "../components/RevealText";
import { useFinePointer } from "../hooks/useFinePointer";

/** Cursor-reactive "design companion" — a small orbiting mark, not a mascot. */
function Companion() {
  const isFine = useFinePointer();
  const prefersReduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 60, damping: 14, mass: 0.9 });
  const springY = useSpring(y, { stiffness: 60, damping: 14, mass: 0.9 });

  if (!isFine || prefersReduced) return null;

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const bounds = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - bounds.left) / bounds.width - 0.5;
    const relY = (e.clientY - bounds.top) / bounds.height - 0.5;
    x.set(relX * 50);
    y.set(relY * 50);
  };

  return (
    <div
      className="pointer-events-auto absolute inset-0 z-0 hidden lg:block"
      onMouseMove={handleMove}
      aria-hidden="true"
    >
      <motion.div
        className="absolute right-[12%] top-1/2 h-24 w-24"
        style={{ x: springX, y: springY }}
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
          className="relative h-full w-full"
        >
          <span className="absolute left-1/2 top-0 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-signal" />
          <span className="absolute inset-0 rounded-full border border-dashed border-bone/25" />
        </motion.div>
        <span className="absolute left-1/2 top-1/2 h-1 w-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-bone/60" />
      </motion.div>
    </div>
  );
}

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.82]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const companionOpacity = useTransform(scrollYProgress, [0, 0.4], [1, 0]);
  const y = useTransform(scrollYProgress, [0, 1], [0, -40]);

  return (
    <section ref={ref} className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden px-6 pb-8 pt-28 sm:px-10 sm:pt-32">
      <div className="thin-grid pointer-events-none absolute inset-0 opacity-[0.35]" aria-hidden="true" />

      <motion.div style={{ opacity: prefersReduced ? 1 : companionOpacity }}>
        <Companion />
      </motion.div>

      <motion.div
        style={prefersReduced ? undefined : { scale, opacity, y }}
        className="relative z-10 mx-auto w-full max-w-6xl"
      >
        <RevealText
          as="h1"
          lines={["DESIGNING", "DIGITAL", "EXPERIENCES", "THAT FEEL ALIVE."]}
          className="font-sans text-[15vw] font-medium leading-[0.94] tracking-[-0.02em] text-bone sm:text-[9vw] lg:text-[7.5vw]"
        />
      </motion.div>

      <motion.div
        style={prefersReduced ? undefined : { opacity }}
        className="relative z-10 mx-auto flex w-full max-w-6xl flex-col gap-6 sm:flex-row sm:items-end sm:justify-between"
      >
        <p className="max-w-xs font-sans text-sm leading-relaxed text-bone-dim">
          UI/UX Designer<br />
          Creative Technologist<br />
          Based in Bangladesh
        </p>

        <div className="flex items-center gap-2 self-start text-xs uppercase tracking-[0.14em] text-bone-dim sm:self-auto">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal opacity-75" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-signal" />
          </span>
          Available for select projects
        </div>
      </motion.div>
    </section>
  );
}

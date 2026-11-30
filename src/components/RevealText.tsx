import { motion, useReducedMotion } from "framer-motion";

type RevealTextProps = {
  lines: string[];
  className?: string;
  delay?: number;
  as?: "h1" | "h2" | "div";
};

/** Reveals each line with a clipped upward motion. One orchestrated moment, not per-word confetti. */
export function RevealText({ lines, className, delay = 0, as = "div" }: RevealTextProps) {
  const prefersReduced = useReducedMotion();
  const Wrapper = as;

  return (
    <Wrapper className={className}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden">
          <motion.span
            className="block"
            initial={prefersReduced ? undefined : { y: "110%" }}
            animate={prefersReduced ? undefined : { y: "0%" }}
            transition={{
              duration: 0.9,
              ease: [0.22, 1, 0.36, 1],
              delay: delay + i * 0.08,
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Wrapper>
  );
}

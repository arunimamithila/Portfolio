import { motion, useReducedMotion } from "framer-motion";
import type { CSSProperties } from "react";

type VisualPlaceholderProps = {
  label: string;
  meta?: string;
  palette: [string, string];
  className?: string;
  aspect?: string;
  /** Real image (path under /public). When set it replaces the gradient + label. */
  src?: string;
  alt?: string;
};

/**
 * Stands in for real project photography — a gradient field with a technical
 * label, revealed through a clip-path mask as it enters the viewport.
 * Swap the inner <div> for a real <img>/<picture> once assets exist; see README.
 */
export function VisualPlaceholder({ label, meta, palette, className, aspect = "aspect-[4/3]", src, alt }: VisualPlaceholderProps) {
  const prefersReduced = useReducedMotion();
  const style: CSSProperties = {
    backgroundImage: `radial-gradient(120% 120% at 15% 10%, ${palette[0]}22 0%, transparent 55%), linear-gradient(155deg, ${palette[0]} 0%, ${palette[1]} 100%)`,
  };

  return (
    <motion.div
      className={`relative overflow-hidden ${aspect} ${className ?? ""}`}
      initial={prefersReduced ? undefined : { clipPath: "inset(0 0 100% 0)" }}
      whileInView={prefersReduced ? undefined : { clipPath: "inset(0 0 0% 0)" }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      data-cursor="view"
    >
      {src ? (
        <img
          src={src}
          alt={alt ?? label}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : (
        <>
          <div className="absolute inset-0" style={style} />
          <div className="absolute inset-0 thin-grid opacity-20" />
          <div className="absolute left-4 top-4 font-sans text-[10px] uppercase tracking-[0.14em] text-graphite/70 sm:left-5 sm:top-5">
            {meta}
          </div>
          <div className="absolute inset-0 flex items-end p-4 sm:p-5">
            <span className="font-serif text-xl italic text-graphite/80 sm:text-2xl">{label}</span>
          </div>
        </>
      )}
    </motion.div>
  );
}

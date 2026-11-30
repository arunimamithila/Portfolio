import { type ReactNode } from "react";
import { useReducedMotion } from "framer-motion";

type MarqueeProps = {
  items: ReactNode[];
  separator?: ReactNode;
  durationSeconds?: number;
  className?: string;
};

/** Slow, refined horizontal marquee. Pauses entirely under reduced motion. */
export function Marquee({ items, separator = "—", durationSeconds = 28, className }: MarqueeProps) {
  const prefersReduced = useReducedMotion();
  const track = (
    <>
      {items.map((item, i) => (
        <span key={i} className="mx-6 inline-flex items-center gap-6 whitespace-nowrap">
          <span>{item}</span>
          <span className="text-signal">{separator}</span>
        </span>
      ))}
    </>
  );

  return (
    <div className={`overflow-hidden ${className ?? ""}`}>
      <div
        className="flex w-max"
        style={
          prefersReduced
            ? undefined
            : {
                animation: `marquee ${durationSeconds}s linear infinite`,
              }
        }
      >
        <div className="flex w-max">{track}</div>
        {!prefersReduced && <div className="flex w-max" aria-hidden="true">{track}</div>}
      </div>
      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}

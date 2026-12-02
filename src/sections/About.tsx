import { useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { skills } from "../lib/data/timeline";
import { useFinePointer } from "../hooks/useFinePointer";
import { useModeSwitch } from "../lib/ModeSwitchContext";

const DISCIPLINES = [
  "UI/UX Design",
  "Product Design",
  "Design Systems",
  "Interaction Design",
  "Creative Coding",
  "AI-Assisted Design",
];

/** Skills as a loose typographic field that drifts away from the cursor, not a progress bar. */
function SkillField() {
  const ref = useRef<HTMLDivElement>(null);
  const isFine = useFinePointer();
  const prefersReduced = useReducedMotion();

  return (
    <div
      ref={ref}
      className="relative flex min-h-[160px] flex-wrap content-start gap-x-6 gap-y-4 sm:min-h-[180px]"
    >
      {skills.map((skill, i) => (
        <SkillWord key={skill} label={skill} index={i} containerRef={ref} enabled={isFine && !prefersReduced} />
      ))}
    </div>
  );
}

function SkillWord({
  label,
  index,
  containerRef,
  enabled,
}: {
  label: string;
  index: number;
  containerRef: React.RefObject<HTMLDivElement | null>;
  enabled: boolean;
}) {
  const wordRef = useRef<HTMLSpanElement>(null);

  const handleMove = (e: React.MouseEvent) => {
    if (!enabled || !containerRef.current || !wordRef.current) return;
    const bounds = wordRef.current.getBoundingClientRect();
    const cx = bounds.left + bounds.width / 2;
    const cy = bounds.top + bounds.height / 2;
    const dist = Math.hypot(e.clientX - cx, e.clientY - cy);
    const radius = 90;
    if (dist < radius) {
      const push = (radius - dist) / radius;
      const angle = Math.atan2(cy - e.clientY, cx - e.clientX);
      wordRef.current.style.transform = `translate(${Math.cos(angle) * push * 18}px, ${Math.sin(angle) * push * 18}px)`;
    } else {
      wordRef.current.style.transform = "translate(0,0)";
    }
  };

  return (
    <motion.span
      ref={wordRef}
      onMouseMove={handleMove}
      onMouseLeave={() => {
        if (wordRef.current) wordRef.current.style.transform = "translate(0,0)";
      }}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.04 }}
      style={{ transition: "transform 0.25s cubic-bezier(0.22,1,0.36,1)" }}
      className="cursor-default select-none font-sans text-lg text-bone-dim transition-colors hover:text-signal sm:text-xl"
    >
      {label}
    </motion.span>
  );
}


/** Portrait card: portrait, handle label and current status. */
function ProfileCard() {
  return (
    <motion.figure
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="relative aspect-[5/4] w-full overflow-hidden rounded-3xl border border-graphite-line bg-graphite-raised"
    >
      <img
        src="/images/about/portrait.webp"
        alt="Portrait of Mithila Arunima"
        loading="lazy"
        className="absolute inset-y-0 right-0 h-full w-auto max-w-[78%] object-cover object-top [mask-image:linear-gradient(to_right,transparent,black_38%)]"
      />
      <div className="absolute inset-x-0 top-0 p-6">
        <p className="font-sans text-xs tracking-[0.08em] text-bone">mithila_</p>
        <div className="mt-4 border-t border-dotted border-bone/25" />
      </div>
      <figcaption className="absolute bottom-0 left-0 p-6">
        <p className="font-sans text-[10px] uppercase tracking-[0.16em] text-bone-dim">Currently</p>
        <p className="mt-1 font-sans text-sm text-bone">Final-year CSE @ UIU</p>
      </figcaption>
    </motion.figure>
  );
}

export function About() {
  const { switchTo } = useModeSwitch();

  return (
    <section id="about" className="flex min-h-[100svh] scroll-mt-24 items-center px-6 pb-16 pt-32 sm:px-10 sm:pb-20 sm:pt-36">
      <div className="mx-auto grid w-full max-w-6xl gap-16 lg:grid-cols-2 lg:gap-24">
        <div>
          <h2 className="font-sans text-4xl font-medium leading-[1.05] tracking-tight text-bone sm:text-5xl">
            I design.
            <br />
            I research.
            <br />
            I build.
            <br />
            I experiment.
          </h2>

          <p className="mt-8 max-w-md font-serif text-xl italic leading-snug text-bone">
            I turn ideas into thoughtful designs, functional products, and intelligent solutions.
          </p>

          <p className="mt-6 max-w-md font-sans text-sm leading-relaxed text-bone-dim">
            I'm a final-year computer science student and product designer working
            across research, interface design and front-end engineering. Most of
            my projects start as a question about behaviour, not a screen — the
            interface comes after I understand what's actually going wrong.
          </p>

          <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-xs uppercase tracking-[0.1em] text-bone-dim">
            {DISCIPLINES.map((d) => (
              <li key={d} className="flex items-center gap-2">
                <span className="h-1 w-1 rounded-full bg-signal" />
                {d}
              </li>
            ))}
          </ul>

          <button
            onClick={() => switchTo("research")}
            data-cursor="view"
            className="group mt-10 inline-flex w-fit items-center gap-2 border-b border-bone/30 pb-1 text-xs font-medium uppercase tracking-[0.1em] text-bone transition-colors hover:border-signal hover:text-signal"
          >
            See the research side
            <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>

        <div className="flex flex-col gap-10">
          <ProfileCard />
          <div>
            <p className="mb-4 font-sans text-xs uppercase tracking-[0.16em] text-bone-dim">Tools & disciplines</p>
            <SkillField />
          </div>
        </div>
      </div>
    </section>
  );
}

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Dribbble, FolderGit2, Link2, Mail, ArrowUpRight } from "lucide-react";
import { RevealText } from "../components/RevealText";
import { MagneticButton } from "../components/MagneticButton";

const LINKS = [
  { label: "Email", href: "mailto:arunimamithila@gmail.com", icon: Mail },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/mithila-arunima-4372a8232", icon: Link2 },
  { label: "GitHub", href: "https://github.com/arunimamithila", icon: FolderGit2 },
  { label: "Dribbble", href: "https://dribbble.com/mithila-arunima", icon: Dribbble },
];

export function Contact() {
  const prefersReduced = useReducedMotion();
  const [hovering, setHovering] = useState(false);

  return (
    <section id="contact" className="scroll-mt-24 border-t border-graphite-line px-6 py-28 sm:px-10 sm:py-40">
      <div className="mx-auto max-w-5xl">
        <RevealText
          as="h2"
          lines={["LET'S MAKE", "SOMETHING WORTH", "REMEMBERING."]}
          className="font-sans text-[12vw] font-medium leading-[0.98] tracking-[-0.02em] text-bone sm:text-[6vw]"
        />

        <div className="mt-14 flex flex-col items-start gap-10 sm:mt-20 sm:flex-row sm:items-center sm:justify-between">
          <MagneticButton
            as="a"
            href="mailto:hello@mithila.design"
            cursorState="open"
            strength={0.4}
            onMouseEnter={() => setHovering(true)}
            onMouseLeave={() => setHovering(false)}
            className="group relative flex items-center gap-3 overflow-hidden rounded-full bg-signal px-7 py-4 text-sm font-medium uppercase tracking-[0.08em] text-graphite"
          >
            <span>Start a Project</span>
            <motion.span
              animate={prefersReduced ? undefined : { x: hovering ? 4 : 0 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="flex"
            >
              <ArrowUpRight size={18} />
            </motion.span>
          </MagneticButton>

          <ul className="flex flex-wrap gap-x-8 gap-y-3">
            {LINKS.map(({ label, href, icon: Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noreferrer" : undefined}
                  data-cursor="view"
                  className="flex items-center gap-2 text-sm text-bone-dim transition-colors hover:text-bone"
                >
                  <Icon size={15} />
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

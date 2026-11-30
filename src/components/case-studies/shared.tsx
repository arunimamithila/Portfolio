import { Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { Project } from "../../lib/data/projects";
import { MagneticButton } from "../MagneticButton";

export function BackToWork({ className = "" }: { className?: string }) {
  return (
    <Link
      to="/#work"
      data-cursor="view"
      className={
        "fixed left-4 top-24 z-30 flex items-center gap-2 rounded-full border border-graphite-line bg-graphite/80 px-4 py-2 text-xs uppercase tracking-[0.1em] text-bone-dim backdrop-blur-md transition-colors hover:border-signal hover:text-bone sm:left-8 " +
        className
      }
    >
      <ArrowLeft size={13} />
      Back to Work
    </Link>
  );
}

export function NextProject({ next, className = "" }: { next: Project; className?: string }) {
  return (
    <div className={"mx-auto mt-20 max-w-5xl " + className}>
      <p className="text-xs uppercase tracking-[0.12em] text-bone-dim">Next Project</p>
      <div className="group mt-4 flex items-center justify-between gap-6 border-t border-graphite-line py-8">
        <Link
          to={`/work/${next.slug}`}
          data-cursor="open"
          className="font-sans text-3xl font-medium tracking-tight text-bone transition-colors group-hover:text-signal sm:text-5xl"
        >
          {next.title}
        </Link>
        <MagneticButton
          as="a"
          href={`/work/${next.slug}`}
          cursorState="open"
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-graphite-line transition-colors group-hover:border-signal"
        >
          <ArrowUpRight size={18} />
        </MagneticButton>
      </div>
    </div>
  );
}

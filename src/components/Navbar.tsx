import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { MagneticButton } from "./MagneticButton";
import { ModeSwitch } from "./ModeSwitch";
import { useMode } from "../hooks/useMode";

const DESIGN_LINKS = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Certificates", href: "#certificates" },
  { label: "Experiments", href: "#experiments" },
  { label: "Contact", href: "#contact" },
];

const RESEARCH_LINKS = [
  { label: "Publications", href: "#publications" },
  { label: "Interests", href: "#interests" },
  { label: "Education", href: "#education" },
  { label: "Certificates", href: "#certificates" },
  { label: "Contact", href: "#r-contact" },
];

export function Navbar() {
  const { scrollY } = useScroll();
  const [compact, setCompact] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);
  const location = useLocation();
  const navigate = useNavigate();
  const mode = useMode();
  const isResearch = mode === "research";
  const links = isResearch ? RESEARCH_LINKS : DESIGN_LINKS;
  const homePath = isResearch ? "/research" : "/";

  useMotionValueEvent(scrollY, "change", (current) => {
    setCompact(current > 80);
    if (current < 120) {
      setHidden(false);
    } else if (current > lastY.current + 4) {
      setHidden(true);
    } else if (current < lastY.current - 4) {
      setHidden(false);
    }
    lastY.current = current;
  });

  // Close-on-navigate is implicit; ensure in-page anchors work from other routes
  const goToSection = (href: string) => (e: React.MouseEvent) => {
    if (location.pathname !== homePath) {
      e.preventDefault();
      navigate(homePath + href);
    }
  };

  useEffect(() => {
    if ((location.pathname === "/" || location.pathname === "/research") && location.hash) {
      const el = document.querySelector(location.hash);
      el?.scrollIntoView({ behavior: "smooth" });
    }
  }, [location]);

  return (
    <motion.header
      animate={{ y: hidden ? -96 : 0 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-40 flex justify-center px-4 pt-4 sm:px-8 sm:pt-6"
    >
      <motion.nav
        animate={{
          paddingTop: compact ? 8 : 14,
          paddingBottom: compact ? 8 : 14,
        }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="flex w-full max-w-5xl items-center justify-between gap-4 rounded-full border border-graphite-line bg-graphite/80 px-5 backdrop-blur-md"
      >
        <Link
          to={homePath}
          data-cursor="view"
          aria-label="Mithila — home"
          className="flex items-center transition-opacity hover:opacity-80"
        >
          <img src="/brand/mithila-logo.png" alt="Mithila" className="nav-logo h-7 w-auto sm:h-8" />
        </Link>

        <ul className="hidden items-center gap-6 lg:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={goToSection(link.href)}
                data-cursor="view"
                className="text-xs font-medium uppercase tracking-[0.14em] text-bone-dim transition-colors hover:text-bone"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <ModeSwitch />
          <MagneticButton
            as="a"
            href={`${homePath}${isResearch ? "#r-contact" : "#contact"}`}
            onClick={goToSection(isResearch ? "#r-contact" : "#contact")}
            cursorState="view"
            className="hidden items-center gap-2 rounded-full bg-bone px-4 py-2 text-xs font-medium uppercase tracking-[0.1em] text-graphite sm:flex"
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-signal" />
            </span>
            {isResearch ? "Collaborate" : "Available"}
          </MagneticButton>
        </div>
      </motion.nav>
    </motion.header>
  );
}

import { useRef, type ReactNode, type AnchorHTMLAttributes, type ButtonHTMLAttributes } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import { useFinePointer } from "../hooks/useFinePointer";

// Native drag/animation event handlers collide with Framer Motion's own
// props of the same name, so they're excluded here — nothing in this
// component uses native drag-and-drop.
type MotionConflicts =
  | "onDrag"
  | "onDragStart"
  | "onDragEnd"
  | "onDragEnter"
  | "onDragExit"
  | "onDragLeave"
  | "onDragOver"
  | "onDrop"
  | "onAnimationStart"
  | "onAnimationEnd"
  | "onAnimationIteration";

type CommonProps = {
  children: ReactNode;
  strength?: number;
  className?: string;
  cursorState?: string;
};

type ButtonVariant = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children" | MotionConflicts> & {
    as?: "button";
  };

type LinkVariant = CommonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "className" | "children" | MotionConflicts> & {
    as: "a";
    href: string;
  };

type MagneticButtonProps = ButtonVariant | LinkVariant;

/**
 * Wraps interactive content and nudges it toward the pointer within a small
 * radius. Disabled entirely on touch/coarse pointers and when the user
 * prefers reduced motion — the control remains fully usable either way.
 */
export function MagneticButton(props: MagneticButtonProps) {
  const { children, strength = 0.3, className, cursorState, as, ...rest } = props;
  const ref = useRef<HTMLButtonElement & HTMLAnchorElement>(null);
  const isFine = useFinePointer();
  const prefersReduced = useReducedMotion();
  const enabled = isFine && !prefersReduced;

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 20, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 260, damping: 20, mass: 0.4 });

  const handleMove = (e: React.MouseEvent) => {
    if (!enabled || !ref.current) return;
    const bounds = ref.current.getBoundingClientRect();
    x.set((e.clientX - (bounds.left + bounds.width / 2)) * strength);
    y.set((e.clientY - (bounds.top + bounds.height / 2)) * strength);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  if (as === "a") {
    const { href, ...anchorRest } = rest as LinkVariant;
    return (
      <motion.a
        ref={ref}
        href={href}
        className={className}
        data-cursor={cursorState}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={{ x: springX, y: springY }}
        {...anchorRest}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      ref={ref}
      className={className}
      data-cursor={cursorState}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ x: springX, y: springY }}
      {...(rest as Omit<ButtonHTMLAttributes<HTMLButtonElement>, MotionConflicts | "className" | "children">)}
    >
      {children}
    </motion.button>
  );
}

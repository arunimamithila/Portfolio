import { useLocation } from "react-router-dom";

export type Mode = "design" | "research";

/**
 * Mode is derived from the route rather than stored as separate state —
 * "/research" and everything under it is the academic persona, everything
 * else (including case studies and the Lab) is the studio persona. That
 * makes mode a URL-addressable, shareable, back-button-safe concept
 * instead of an in-memory toggle.
 */
export function useMode(): Mode {
  const location = useLocation();
  return location.pathname.startsWith("/research") ? "research" : "design";
}

export const MODE_LABEL: Record<Mode, string> = {
  design: "Design",
  research: "Research",
};

export const MODE_TARGET_PATH: Record<Mode, string> = {
  design: "/research",
  research: "/",
};

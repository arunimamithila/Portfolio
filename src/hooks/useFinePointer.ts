import { useEffect, useState } from "react";

/** True only on devices with a fine pointer (mouse/trackpad) and hover support. */
export function useFinePointer() {
  const [isFine, setIsFine] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(pointer: fine) and (hover: hover)").matches
  );

  useEffect(() => {
    const mql = window.matchMedia("(pointer: fine) and (hover: hover)");
    const listener = (e: MediaQueryListEvent) => setIsFine(e.matches);
    mql.addEventListener("change", listener);
    return () => mql.removeEventListener("change", listener);
  }, []);

  return isFine;
}

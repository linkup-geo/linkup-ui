import { useEffect } from "react";

/** Shorter movements are ignored, so a shaky finger or wheel changes nothing. */
const THRESHOLD_PX = 10;

/**
 * Calls back with the direction the page scrolls in. `onChange` must be stable;
 * leave it out to turn the hook off.
 */
export function useScrollDirection(
  onChange: ((direction: "up" | "down") => void) | undefined,
) {
  useEffect(() => {
    if (!onChange) return;
    let last = window.scrollY;

    const handleScroll = () => {
      // Safari reports positions outside the page while it bounces.
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const current = Math.min(Math.max(window.scrollY, 0), Math.max(max, 0));
      if (current > 0 && Math.abs(current - last) < THRESHOLD_PX) return;
      onChange(current > last ? "down" : "up");
      last = current;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [onChange]);
}

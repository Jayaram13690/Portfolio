import { useCallback } from "react";

/*
 * Tracks the pointer inside a card and exposes it as --mx / --my CSS
 * variables, so the card can draw a soft spotlight that follows the cursor.
 * Skipped on touch-only devices.
 */
export default function useSpotlight() {
  const onMouseMove = useCallback((e) => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${((e.clientX - r.left) / r.width) * 100}%`);
    el.style.setProperty("--my", `${((e.clientY - r.top) / r.height) * 100}%`);
  }, []);

  return { onMouseMove };
}

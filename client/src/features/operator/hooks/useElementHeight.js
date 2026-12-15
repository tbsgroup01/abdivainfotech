import { useState, useEffect } from "react";

/**
 * Tracks an element's rendered height so stacked sticky bars stay aligned
 * below it without hardcoded pixel offsets.
 */
export function useElementHeight(ref, defaultHeight = 0) {
  const [height, setHeight] = useState(defaultHeight);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const updateHeight = () => {
      const nextHeight = Math.round(el.getBoundingClientRect().height);
      setHeight((prev) => (prev === nextHeight ? prev : nextHeight));
    };

    updateHeight();

    if (typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", updateHeight);
      return () => window.removeEventListener("resize", updateHeight);
    }

    const observer = new ResizeObserver(updateHeight);
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref]);

  return height;
}

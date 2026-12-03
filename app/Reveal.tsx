"use client";

import { ReactNode, useEffect, useRef, useState } from "react";

type RevealProps = {
  children: ReactNode;
  /** extra classes on the wrapper */
  className?: string;
  /** stagger delay in ms */
  delay?: number;
  /** px distance to travel in; default 24 */
  distance?: number;
};

/**
 * Reveals children with a subtle fade + rise as they scroll into view.
 * Respects prefers-reduced-motion (renders immediately, no transform).
 */
export default function Reveal({
  children,
  className = "",
  delay = 0,
  distance = 24,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduce) {
      setShown(true);
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setShown(true);
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -10% 0px" }
    );

    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${shown ? "reveal-in" : ""} ${className}`.trim()}
      style={{
        transitionDelay: `${delay}ms`,
        ["--reveal-distance" as string]: `${distance}px`,
      }}
    >
      {children}
    </div>
  );
}

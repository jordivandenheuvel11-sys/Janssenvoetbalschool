"use client";

import { useEffect, useRef, useState } from "react";

const LINES = [
  ["Zelfvertrouwen", "op", "het", "veld."],
  ["In", "een", "groepje", "dat", "je", "kent."],
];

const WORDS = LINES.flat();

export default function TaglineReveal() {
  const ref = useRef<HTMLElement>(null);
  const [activeCount, setActiveCount] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setActiveCount(WORDS.length);
      return;
    }

    const root = ref.current;
    if (!root) return;
    const nodes = Array.from(root.querySelectorAll<HTMLElement>("[data-word]"));
    let frame = 0;

    const tick = () => {
      frame = 0;
      const line = window.innerHeight * 0.62;
      let count = 0;
      for (const node of nodes) {
        if (node.getBoundingClientRect().top < line) count += 1;
      }
      setActiveCount((current) => Math.max(current, count));
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(tick);
    };

    tick();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  let cursor = 0;

  return (
    <section ref={ref} className="tagline" aria-label="Waar de training om draait">
      <div className="tagline-inner">
        <p className="heading-2">
          {LINES.map((line) => (
            <span key={line[0]} style={{ display: "block" }}>
              {line.map((word, index) => {
                const wordIndex = cursor;
                cursor += 1;
                return (
                  <span
                    key={wordIndex}
                    data-word
                    className={`tagline-word${wordIndex < activeCount ? " is-on" : ""}`}
                  >
                    {word}
                    {index < line.length - 1 ? " " : ""}
                  </span>
                );
              })}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}

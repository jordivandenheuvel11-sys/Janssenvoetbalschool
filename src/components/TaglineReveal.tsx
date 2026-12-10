"use client";

import { useEffect, useRef, useState } from "react";

const LINES = [
  "Kleine groepjes.",
  "Echte aandacht.",
  "Zichtbare groei.",
];

export default function TaglineReveal() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeCount, setActiveCount] = useState(0);
  const words = LINES.flatMap((line, lineIndex) => {
    const parts = line.split(" ");
    return parts.map((word, wordIndex) => ({
      word,
      key: `${lineIndex}-${wordIndex}`,
      lineBreakAfter:
        wordIndex === parts.length - 1 && lineIndex < LINES.length - 1,
    }));
  });

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setActiveCount(words.length);
      return;
    }

    const observers: IntersectionObserver[] = [];
    const wordNodes = node.querySelectorAll<HTMLElement>("[data-tagline-word]");

    wordNodes.forEach((el, index) => {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveCount((prev) => Math.max(prev, index + 1));
            observer.disconnect();
          }
        },
        {
          root: null,
          rootMargin: "-42% 0px -42% 0px",
          threshold: 0,
        },
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, [words.length]);

  return (
    <section
      ref={sectionRef}
      className="tagline-reveal"
      aria-label="Kernbelofte"
    >
      <div className="container">
        <div className="tagline-reveal__inner">
          <p className="tagline-reveal__line">
            {words.map((item, index) => (
              <span key={item.key}>
                <span
                  data-tagline-word
                  className={`tagline-word${index < activeCount ? " is-active" : ""}`}
                >
                  {item.word}
                </span>
                {item.lineBreakAfter ? <br /> : " "}
              </span>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useRef } from "react";
import styles from "./c1.module.css";

export function TaglineReveal({ text }: { text: string }) {
  const wrap = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const root = wrap.current;
    if (!root) return;
    const words = Array.from(root.querySelectorAll<HTMLElement>("[data-word]"));
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).dataset.on = "1";
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -35% 0px", threshold: 0 },
    );
    words.forEach((w) => io.observe(w));
    return () => io.disconnect();
  }, []);

  return (
    <p ref={wrap} className={styles.tagline} aria-label={text}>
      {text.split(" ").map((word, i) => (
        <span key={i} data-word aria-hidden="true" className={styles.word}>
          {word}{" "}
        </span>
      ))}
    </p>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";

const words = ["modern", "visual", "high-energy", "interactive"];

export function MagicStyle() {
  const rotation = useRef<HTMLElement>(null);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const next = (index + 1) % words.length;

  useEffect(() => {
    if (paused || !rotation.current) return;

    // Advance only while the rotating heading is visible. Pausing lets the
    // current transition finish so visitors always see a complete word.
    let timer: number | undefined;
    const observer = new IntersectionObserver(([entry]) => {
      window.clearInterval(timer);
      if (entry.isIntersecting) {
        timer = window.setInterval(() => setIndex((i) => (i + 1) % words.length), 3000);
      }
    });
    observer.observe(rotation.current);
    return () => {
      observer.disconnect();
      window.clearInterval(timer);
    };
  }, [paused]);

  return (
    <div className="magic-style">
      <div className="style-label">
        <p className="eyebrow">The experience</p>
        <button
          type="button"
          aria-label={paused ? "Resume rotating words" : "Pause rotating words"}
          onClick={() => setPaused(!paused)}
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
            <path d={paused ? "M4 2v10l8-5z" : "M3 2h2v10H3zm6 0h2v10H9z"} />
          </svg>
        </button>
      </div>
      <h2>
        My magic &amp; <span>mind-reading is</span>{" "}
        <em className="style-summary">modern, visual, <span>high-energy</span> and interactive.</em>
        <em ref={rotation} className="style-words" aria-hidden="true">
          {words.map((word, i) => (
            <span key={word} className={i === index ? "current" : i === next ? "next" : undefined}>
              {word}.
            </span>
          ))}
        </em>
      </h2>
    </div>
  );
}

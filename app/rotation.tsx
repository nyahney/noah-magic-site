"use client";

import { useEffect, useRef, useState } from "react";

export function useRotation<T extends HTMLElement>(count: number, duration: number) {
  const [index, setIndex] = useState(0);
  const section = useRef<T>(null);
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const rotating = visible && !paused && !hovered;

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setPaused(motion.matches);
    syncMotion();
    motion.addEventListener("change", syncMotion);
    let inView = false;
    const syncVisibility = () => setVisible(inView && !document.hidden && !document.querySelector("dialog[open]"));
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.intersectionRatio >= 0.4;
      syncVisibility();
    }, { threshold: 0.4 });
    observer.observe(section.current!);
    const dialogs = new MutationObserver(syncVisibility);
    dialogs.observe(document.body, { subtree: true, attributes: true, attributeFilter: ["open"] });
    document.addEventListener("visibilitychange", syncVisibility);
    return () => {
      observer.disconnect();
      dialogs.disconnect();
      document.removeEventListener("visibilitychange", syncVisibility);
      motion.removeEventListener("change", syncMotion);
    };
  }, []);

  useEffect(() => {
    if (!rotating) return;
    const timer = window.setTimeout(() => setIndex(i => (i + 1) % count), duration);
    return () => window.clearTimeout(timer);
  }, [rotating, index, count, duration]);

  function step(direction: number) {
    setPaused(true);
    setIndex((current) => (current + direction + count) % count);
  }

  return { section, duration, index, step, paused, setPaused, rotating, setHovered };
}

export function RotationButton({ label, paused, setPaused }: {
  label: string;
  paused: boolean;
  setPaused: (paused: boolean) => void;
}) {
  return (
    <button aria-label={(paused ? "Play " : "Pause ") + label} onClick={() => setPaused(!paused)}>
      <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true" fill="currentColor">
        <path d={paused ? "M3 1L13 7L3 13Z" : "M3 1h3v12H3zM9 1h3v12H9z"} />
      </svg>
    </button>
  );
}

export function Progress({ rotating, index, duration }: { rotating: boolean; index: number; duration: number }) {
  return (
    <span className="track" aria-hidden="true">
      {rotating && <span key={index} style={{ animationDuration: duration + "ms" }} />}
    </span>
  );
}

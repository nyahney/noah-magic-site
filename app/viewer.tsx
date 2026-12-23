"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import reelPoster from "../public/portfolio/reel-ending.png";
import { reel, type Film, type Photo } from "./media";
import { record } from "./metrics";

// The static import gives each new reel poster its own image cache key.
export function posterFor(item: Photo) {
  return item === reel ? reelPoster.src : item.src;
}

export function isFilm(item: Photo | Film): item is Film {
  return "file" in item;
}

function Player({ film, autoPlay }: { film: Film; autoPlay: boolean }) {
  const [failed, setFailed] = useState(false);
  const source = `/portfolio/${film.file}`;

  if (failed) {
    return (
      <div className="playback-error" role="alert">
        <p>Video couldn’t load.</p>
        <button className="text-link" onClick={() => setFailed(false)}>Try again</button>
      </div>
    );
  }

  return (
    <video
      className={film.file}
      aria-label={film.title}
      controls
      autoPlay={autoPlay}
      playsInline
      poster={film.portraitPoster ?? posterFor(film)}
      preload="none"
      src={`${source}.mp4`}
      onError={() => setFailed(true)}
      onPlay={(event) => {
        for (const video of document.querySelectorAll("video")) {
          if (video !== event.currentTarget) video.pause();
        }
      }}
    >
      <track kind="captions" label="English" srcLang="en" src={`${source}.vtt`} />
    </video>
  );
}

export function useViewer(items: (Photo | Film)[]) {
  const dialog = useRef<HTMLDialogElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const [index, setIndex] = useState<number | null>(null);
  const [showHint, setShowHint] = useState(true);
  const [playOnOpen, setPlayOnOpen] = useState(false);
  const item: Film | Photo | null = index === null ? null : items[index];
  const multiple = items.length > 1;

  function open(button: HTMLButtonElement, i = 0) {
    button.focus({ preventScroll: true });
    setPlayOnOpen(true);
    setIndex(i);
    dialog.current?.showModal();
    const selected = items[i];
    if (isFilm(selected)) record("Video opened", { film: selected.file });
    if (multiple) record("Gallery opened");
  }

  function step(direction: number) {
    setShowHint(false);
    setPlayOnOpen(false);
    setIndex((i) => i === null ? null : (i + direction + items.length) % items.length);
  }

  const viewer = (
    <dialog
      ref={dialog}
      className="viewer"
      aria-label={multiple ? "Event photography and films" : "Performance film"}
      onClose={() => setIndex(null)}
      onClick={(event) => {
        if (event.target === event.currentTarget) dialog.current?.close();
      }}
      onKeyDown={(event) => {
        if (!multiple || event.target instanceof HTMLVideoElement) return;
        if (event.key === "ArrowLeft") step(-1);
        if (event.key === "ArrowRight") step(1);
      }}
    >
      <div className="viewer-head">
        <span role="status">
          {item && index !== null && (
            <>
              {multiple && `${index + 1} / ${items.length}`}
              {isFilm(item) ? `${multiple ? " · " : ""}${item.title}` : <span className="sr-only">{item.alt}</span>}
            </>
          )}
        </span>
        <button onClick={() => dialog.current?.close()}>Close <span aria-hidden="true">×</span></button>
      </div>
      <div
        className="viewer-body"
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
        onTouchStart={(event) => {
          const point = event.touches[0];
          touch.current = event.touches.length === 1 ? { x: point.clientX, y: point.clientY } : null;
        }}
        onTouchEnd={(event) => {
          const start = touch.current;
          touch.current = null;
          if (!multiple || !start || event.target instanceof HTMLVideoElement || (window.visualViewport?.scale ?? 1) > 1) return;
          const point = event.changedTouches[0];
          const dx = point.clientX - start.x;
          if (Math.abs(dx) > 50 && Math.abs(dx) > 1.5 * Math.abs(point.clientY - start.y)) step(dx < 0 ? 1 : -1);
        }}
      >
        {item && (isFilm(item) ? (
          <Player film={item} key={item.file} autoPlay={playOnOpen} />
        ) : (
          <Image key={item.src} src={item.src} alt={item.alt} fill loading="eager" sizes="(min-width: 1600px) 1500px, 96vw" />
        ))}
      </div>
      {multiple && (
        <div className="viewer-controls">
          <button onClick={() => step(-1)}><span aria-hidden="true">←</span> Previous</button>
          {showHint && item && !isFilm(item) && <span className="swipe-hint">Swipe ↔</span>}
          <button onClick={() => step(1)}>Next <span aria-hidden="true">→</span></button>
        </div>
      )}
    </dialog>
  );

  return { open, viewer };
}

export function Showreel() {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="screening-player">
      {playing ? (
        <Player film={reel} autoPlay />
      ) : (
        <button className="poster" aria-label={`Play ${reel.title}`}
          onClick={() => {
            record("Video opened", { film: reel.file });
            setPlaying(true);
          }}>
          <Image src={posterFor(reel)} alt={reel.alt} fill fetchPriority="low"
            sizes="(min-width: 1500px) 740px, (min-width: 800px) 50vw, 92vw" />
          <span className="film-label">
            <span className="play" aria-hidden="true" />
            {reel.title}
          </span>
        </button>
      )}
    </div>
  );
}

export function Watch() {
  const { open, viewer } = useViewer([reel]);

  return (
    <>
      <button className="watch" aria-haspopup="dialog" onClick={(event) => open(event.currentTarget)}>
        <span className="play" aria-hidden="true" />
        Watch the Reel · 1:30
      </button>
      {viewer}
    </>
  );
}

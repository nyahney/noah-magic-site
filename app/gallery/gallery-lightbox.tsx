"use client";

import { useState } from "react";
import Image from "next/image";
import { gallery, preview, reel } from "../media";
import { isFilm, useViewer } from "../viewer";

const filters = ["All", "Photos", "Videos"] as const;

export function GalleryLightbox({ compact = false }: { compact?: boolean }) {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const items = compact ? preview : gallery.filter((item) =>
    filter === "All" || isFilm(item) === (filter === "Videos")
  );
  const { open, viewer } = useViewer(items);

  return (
    <>
      {!compact && (
        <div className="filters" role="group" aria-label="Filter gallery">
          {filters.map((label) => (
            <button key={label} aria-pressed={filter === label} onClick={() => setFilter(label)}>
              {label}
            </button>
          ))}
          <span role="status">{items.length} {filter === "All" ? "moments" : filter.toLowerCase()}</span>
        </div>
      )}
      <div key={filter} className={compact ? "photos selections" : "photos"}>
        {items.map((item, index) => {
          const film = isFilm(item);
          const large = !compact && index % 5 < 2;
          // Each group of five starts with a pair and ends with a trio.
          const full = !compact && (index % 5 === 0 || (items.length % 5 === 2 && index === items.length - 1));
          const className = `tile${large ? " large" : ""}${full ? " full" : ""}`;
          return (
            <button
              className={item === reel ? className + " reel-tile" : className}
              key={item.src}
              aria-label={film ? `Play ${item.title}` : `Enlarge photo — ${item.alt}`}
              aria-haspopup="dialog"
              onClick={(event) => open(event.currentTarget, index)}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                style={{ objectPosition: item.focus }}
                loading={!compact && index === 0 ? "eager" : "lazy"}
                fetchPriority={!compact && index === 0 ? "high" : "low"}
                sizes={`(max-width: 679px) ${full ? "90vw" : "45vw"}, (min-width: 1500px) ${large ? "660px" : "440px"}, ${large ? "45vw" : "30vw"}`}
              />
              {film ? (
                <span className="film-label">
                  <span className="play" aria-hidden="true" />
                  {item.title}
                </span>
              ) : <span className="enlarge" aria-hidden="true">↗</span>}
            </button>
          );
        })}
      </div>
      {viewer}
    </>
  );
}

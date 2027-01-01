"use client";

import { useState } from "react";
import Image from "next/image";
import { gallery, photos, preview, receptionSources, reel } from "../media";
import { isFilm, posterFor, useViewer } from "../viewer";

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
          const position = items.slice(0, index).filter(entry => !isFilm(entry)).length;
          const portrait = item === photos.portrait;
          const feature = position % 3 === 0;
          const reverse = position % 6 === 3;
          const desktop = feature ? (reverse ? "feature reverse" : "feature") : "side";
          const mobile = compact && position >= 4 ? "pair" : position % 4 === 0 ? "lead" : "thumb";
          const layout = film ? "film" : portrait ? "closing" : `${desktop} ${mobile}`;
          const className = `tile ${layout}`;
          const smallSize = mobile === "lead" ? "90vw" : mobile === "pair" ? "45vw" : "30vw";
          const sizes = film || portrait
            ? "(max-width: 679px) 90vw, 45vw"
            : `(max-width: 679px) ${smallSize}, ${feature ? "60vw" : "30vw"}`;
          return (
            <button
              className={item === reel ? className + " reel-tile" : className}
              key={item.src}
              aria-label={film ? `Play ${item.title}` : `Enlarge photo — ${item.alt}`}
              aria-haspopup="dialog"
              onClick={(event) => open(event.currentTarget, index)}
            >
              <picture>
                {item === photos.laughter && <source type="image/avif" srcSet={receptionSources} sizes={sizes} />}
                <Image
                  src={posterFor(item)}
                  alt={item.alt}
                  fill
                  style={{ objectPosition: item.focus }}
                  loading={!compact && index === 0 ? "eager" : "lazy"}
                  fetchPriority={!compact && index === 0 ? "high" : "low"}
                  sizes={sizes}
                />
              </picture>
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

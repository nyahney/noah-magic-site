"use client";

import Image from "next/image";
import { useState } from "react";
import { photos } from "./media";

const slides = [photos.laughter, photos.mindReading, photos.table];

export function HeroPhotos() {
  const [index, setIndex] = useState(0);

  function step(direction: number) {
    setIndex((current) => (current + direction + slides.length) % slides.length);
  }

  return (
    <>
      <div className="hero-photo">
        <picture>
          <source type="image/avif" srcSet="/portfolio/reception-900.avif 900w, /portfolio/reception-1600.avif 1600w, /portfolio/reception-2400.avif 2400w" sizes="(max-width: 760px) 120vw, 90vw" />
          <Image src={slides[0].src} alt={index === 0 ? slides[0].alt : ""} fill sizes="100vw" loading="eager" decoding="sync" fetchPriority="high" />
        </picture>
        {index > 0 && (
          <Image key={index} src={slides[index].src} alt={slides[index].alt}
            className={`slide slide-${index}`} fill sizes="90vw" loading="eager" />
        )}
      </div>
      <div className="hero-steps steps" role="group" aria-label="Event photos">
        <span aria-live="polite" aria-atomic="true">
          <span className="sr-only">{slides[index].alt}. Photo </span>
          0{index + 1}<span className="track" aria-hidden="true"><span style={{ width: `${100 * (index + 1) / slides.length}%` }} /></span>
          <span className="sr-only"> of </span>0{slides.length}
        </span>
        <button aria-label="Previous event photo" onClick={() => step(-1)}>←</button>
        <button aria-label="Next event photo" onClick={() => step(1)}>→</button>
      </div>
    </>
  );
}

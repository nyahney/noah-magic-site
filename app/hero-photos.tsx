"use client";

import Image from "next/image";
import { Progress, RotationButton, useRotation } from "./rotation";
import { photos, receptionSources } from "./media";

const slides = [photos.laughter, photos.mindReading, photos.table];

export function HeroPhotos() {
  const { section, duration, index, step, paused, setPaused, rotating } = useRotation<HTMLDivElement>(slides.length, 8000);

  return (
    <>
      <div className="hero-photo" ref={section} data-running={rotating}>
        <picture className={index === 0 ? "active" : ""}>
          <source type="image/avif" srcSet={receptionSources} sizes="(max-width: 760px) 120vw, 90vw" />
          <Image src={slides[0].src} alt={index === 0 ? slides[0].alt : ""} fill sizes="100vw" loading="eager" decoding="sync" fetchPriority="high" />
        </picture>
        {slides.slice(1).map((photo, i) => (
          <picture key={photo.src} className={index === i + 1 ? "active" : ""}>
            <Image src={photo.src} alt={index === i + 1 ? photo.alt : ""} fill
              className={`slide slide-${i + 1}`} sizes="(max-width: 799px) 100vw, 90vw" fetchPriority="low" />
          </picture>
        ))}
      </div>
      <div className="hero-steps steps" role="group" aria-label="Event photos"
        onFocus={event => { if (event.target.matches(":focus-visible")) setPaused(true); }}>
        <span aria-live={rotating ? "off" : "polite"} aria-atomic="true">
          <span className="sr-only">{slides[index].alt}. Photo </span>
          0{index + 1}<Progress duration={duration} rotating={rotating} index={index} />
          <span className="sr-only"> of </span>0{slides.length}
        </span>
        <button aria-label="Previous event photo" onClick={() => step(-1)}>←</button>
        <button aria-label="Next event photo" onClick={() => step(1)}>→</button>
        <RotationButton label="event photos" paused={paused} setPaused={setPaused} />
      </div>
    </>
  );
}

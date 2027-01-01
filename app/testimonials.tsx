"use client";

import { Progress, RotationButton, useRotation } from "./rotation";
import { useEffect, useRef, useState } from "react";

const reviews = "https://www.google.com/search?si=AL3DRZEsmMGCryMMFSHJ3StBhOdZ2-6yYkXd_doETEE1OR-qOfEN4rBi4sm9w9UehENhJJH5bq9uadivMY0m4vFjw3G0xQchQT3L7W725lTkAj_2j1pXoj0dmBIIqj4tN7rLGa_Qyl5z7CbgQnG45e8zxttV-CMo2A%3D%3D&q=Noah+Yahney+Magic+%26+Mentalism+Reviews";

// Selected excerpts from the original site and Google Business Profile review notifications.
const testimonials = [
  ["Jill B.", <>Noah <strong>stole the show</strong> at the cocktail hour! He was engaging &amp; entertaining for guests of all ages!</>],
  ["Janice M.", <>Noah has been part of <strong>two of our family Mitzvahs.</strong></>],
  ["Merle H.", <>Noah amazed everyone with his <strong>incredible tricks</strong> and showmanship. We could not give him a stronger recommendation.</>],
  ["Lauren S.", <>I was <strong>WOWED</strong> by the magic that was performed at a hospital dinner I attended a few weeks ago.</>],
  ["Bryant W.", <>Noah performed some amazing magic for us. It truly was <strong>shockingly good.</strong></>],
  ["Brian V.", <>Noah&apos;s abilities and magic will <strong>leave you breathless</strong>.</>],
  ["Rebecca D.", <>Noah is absolutely INCREDIBLE! He had all our guests amazed and <strong>in total awe</strong>.</>],
  ["Danielle S.", <>Noah was a big hit at our recent celebration. He had both kids and adults <strong>watching in amazement</strong>.</>],
  ["Dave M.", <><strong>Absolutely fantastic</strong> magician and mentalist.</>],
] as const;

type Rating = { rating: number; userRatingCount: number };

function GoogleRating() {
  const link = useRef<HTMLAnchorElement>(null);
  const [summary, setSummary] = useState<Rating | null>(null);

  useEffect(() => {
    if (!link.current || !("IntersectionObserver" in window)) return;
    const controller = new AbortController();
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      fetch("/api/google-rating", { signal: controller.signal, cache: "no-store" })
        .then((result) => result.status === 200 ? result.json() : null)
        .then((data) => {
          if (Number.isFinite(data?.rating) && data.rating >= 1 && data.rating <= 5 &&
              Number.isSafeInteger(data.userRatingCount) && data.userRatingCount > 0) setSummary(data);
        })
        .catch(() => { /* Keep the direct Google link on connection failure. */ });
    });
    observer.observe(link.current);
    return () => {
      observer.disconnect();
      controller.abort();
    };
  }, []);

  return (
    <a className="google-rating" href={reviews} ref={link} target="_blank" rel="noopener noreferrer">
      {summary && (
        <span className="rating">
          <strong>{summary.rating.toFixed(1)} <span aria-hidden="true">★</span><span className="sr-only">out of 5</span></strong>
          {summary.userRatingCount.toLocaleString("en-US")} {summary.userRatingCount === 1 ? "review" : "reviews"}
          <span className="maps-credit">Google Maps</span>
        </span>
      )}
      <span className="text-link">Read all reviews on Google ↗</span>
    </a>
  );
}

export function Testimonials() {
  const { section, duration, index, step, paused, setPaused, rotating, setHovered } = useRotation<HTMLElement>(testimonials.length, 4500);

  return (
    <section className="reviews" id="reviews" aria-labelledby="reviews-title" aria-roledescription="carousel"
      ref={section}
      onFocus={(event) => {
        if (event.target.matches(":focus-visible")) setPaused(true);
      }}
    >
      <div className="wrap reveal">
        <h2 className="eyebrow" id="reviews-title">Client testimonials</h2>
        <div className="quotes" onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} aria-live={rotating ? "off" : "polite"} aria-atomic="true">
          {testimonials.map(([name, quote], i) => (
            <figure key={name} aria-hidden={index !== i}>
              <blockquote>“{quote}”</blockquote>
              <figcaption>
                <span className="review-stars" role="img" aria-label="5 out of 5 stars">★★★★★</span>
                {name}
              </figcaption>
            </figure>
          ))}
        </div>
        <Progress duration={duration} rotating={rotating} index={index} />
        <div className="steps">
          <button aria-label="Previous testimonial" onClick={() => step(-1)}>←</button>
          <span>0{index + 1} <span className="slash">/</span> 0{testimonials.length}</span>
          <button aria-label="Next testimonial" onClick={() => step(1)}>→</button>
          <RotationButton label="testimonials" paused={paused} setPaused={setPaused} />
        </div>
        <GoogleRating />
      </div>
    </section>
  );
}

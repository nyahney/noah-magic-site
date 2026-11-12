"use client";
import Image from "next/image";
import { useEffect, useId, useRef, useState, type KeyboardEventHandler, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { Arrow, PlayIcon } from "./editorial";
import { media, reviewsUrl, testimonials } from "../content";

export function RevealController() {
  const pathname = usePathname();
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver((entries) => { entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); } }); }, { threshold: 0.08 });
    elements.forEach((element) => { if (element.getBoundingClientRect().top > window.innerHeight * 0.94) { element.classList.add("will-reveal"); observer.observe(element); } });
    const disableMotion = () => { if (motion.matches) { elements.forEach((element) => element.classList.remove("will-reveal")); observer.disconnect(); } };
    motion.addEventListener("change", disableMotion);
    return () => { observer.disconnect(); motion.removeEventListener("change", disableMotion); elements.forEach((element) => element.classList.remove("will-reveal")); };
  }, [pathname]);
  return null;
}

export function Modal({ open, onClose, title, children, className = "", onKeyDown }: { open: boolean; onClose: () => void; title: string; children: ReactNode; className?: string; onKeyDown?: KeyboardEventHandler<HTMLDialogElement> }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  useEffect(() => {
    if (!open) return;
    const dialog = dialogRef.current;
    if (!dialog) return;
    const trigger = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = "hidden";
    return () => { dialog.close(); document.body.style.overflow = previousOverflow; trigger?.focus({ preventScroll: true }); };
  }, [open]);
  return <dialog ref={dialogRef} className={`media-modal ${className}`} aria-labelledby={titleId} onClose={onClose} onKeyDown={onKeyDown} onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}><div className="modal-shell"><div className="modal-header"><span id={titleId} className="eyebrow">{title}</span><button type="button" className="modal-close" onClick={onClose} aria-label={`Close ${title}`}>Close <span aria-hidden="true">&times;</span></button></div>{open ? children : null}</div></dialog>;
}

export function ReelPlayer({ variant = "inline", videoId = "qsaYrkshqNM", title = "Noah Yahney / The showreel" }: { variant?: "inline" | "feature" | "secondary"; videoId?: string; title?: string }) {
  const [open, setOpen] = useState(false);
  return <>{variant === "feature" ? <button type="button" className="reel-feature reveal" onClick={() => setOpen(true)} aria-label="Play Noah Yahney's showreel"><Image src={media.reel} alt="Guests' spontaneous reactions to Noah's magic" fill sizes="90vw" className="reel-photo" /><span className="reel-shade" /><span className="reel-play"><span className="play-disc"><PlayIcon /></span><span>Watch the film</span></span><span className="reel-corner">Good company. Something impossible.</span><span className="reel-corner reel-corner-right">Film / 01</span></button> : <button type="button" className={`reel-inline ${variant === "secondary" ? "reel-secondary" : ""}`} onClick={() => setOpen(true)}><span className="play-small"><PlayIcon /></span>{variant === "secondary" ? "Watch Halloween Magic" : "Watch the film"}</button>}<Modal open={open} onClose={() => setOpen(false)} title={title} className="video-modal"><div className="video-frame"><iframe src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`} title={title} allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen /></div><a className="video-fallback" href={`https://www.youtube.com/watch?v=${videoId}`} target="_blank" rel="noopener noreferrer">Prefer to watch on YouTube? <Arrow /></a></Modal></>;
}

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const review = testimonials[index];
  return <section className="testimonial-section" aria-roledescription="carousel" aria-label="Client testimonials"><p className="eyebrow">The reviews. In their words.</p><div className="testimonial-content" aria-live="polite" aria-atomic="true"><blockquote key={index}><p>&ldquo;{review.quote}&rdquo;</p><cite>{review.name}</cite></blockquote></div><div className="testimonial-bottom"><a href={reviewsUrl} target="_blank" rel="noopener noreferrer" className="text-link">Read more on Google <Arrow /></a><div className="carousel-controls"><button type="button" className="icon-button" aria-label="Previous testimonial" onClick={() => setIndex((index - 1 + testimonials.length) % testimonials.length)}><Arrow back /></button><span className="carousel-counter" aria-label={`Testimonial ${index + 1} of ${testimonials.length}`}>0{index + 1} <span>/ 0{testimonials.length}</span></span><button type="button" className="icon-button" aria-label="Next testimonial" onClick={() => setIndex((index + 1) % testimonials.length)}><Arrow /></button></div></div></section>;
}

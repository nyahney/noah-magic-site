import Image from "next/image";
import Link from "next/link";
import { media } from "../content";

export function Arrow({ down = false, back = false }: { down?: boolean; back?: boolean }) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className={"arrow" + (down ? " arrow-down" : "") + (back ? " arrow-back" : "")}><path d="M4 12h15M13 5l7 7-7 7" stroke="currentColor" strokeWidth="1.4" /></svg>;
}
export function PlayIcon() {
  return <svg aria-hidden="true" viewBox="0 0 24 24" className="play-icon"><path d="m8 5 11 7-11 7V5Z" fill="currentColor" /></svg>;
}
export function Photo({ src, alt, sizes, position }: { src: string; alt: string; sizes: string; position?: string }) {
  return <Image src={src} alt={alt} fill sizes={sizes} className="editorial-photo" style={position ? { objectPosition: position } : undefined} />;
}
export function ClosingInvitation() {
  return <section className="closing-invitation"><div className="closing-image"><Photo src={media.hero} alt="Noah sharing a laugh with guests during a close-up magic performance" sizes="100vw" /></div><div className="closing-content reveal"><p className="eyebrow">Your event. Their favorite story.</p><h2>Give them something<br /><span>to talk about.</span></h2><div className="closing-action"><p>A date. A place. Your favorite people.<br />Let&apos;s take it from there.</p><Link href="/contact" className="button button-gold">Check availability <Arrow /></Link></div></div></section>;
}

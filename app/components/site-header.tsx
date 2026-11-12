"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Arrow } from "./editorial";
const links = [{ href: "/#experience", label: "Experience" }, { href: "/#events", label: "Events" }, { href: "/gallery", label: "Gallery" }, { href: "/#about", label: "About" }];
export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === "Escape") { setOpen(false); toggleRef.current?.focus(); } };
    const onPointerDown = (event: PointerEvent) => { if (event.target instanceof Node && !headerRef.current?.contains(event.target)) setOpen(false); };
    const desktop = window.matchMedia("(min-width: 1001px)");
    const onResize = () => { if (desktop.matches) setOpen(false); };
    document.addEventListener("keydown", onKeyDown); document.addEventListener("pointerdown", onPointerDown); desktop.addEventListener("change", onResize);
    return () => { document.removeEventListener("keydown", onKeyDown); document.removeEventListener("pointerdown", onPointerDown); desktop.removeEventListener("change", onResize); };
  }, [open]);
  return <header className="site-header" ref={headerRef}><nav className="main-nav" aria-label="Main navigation"><Link href="/" className="wordmark" aria-label="Noah Yahney home" onClick={() => setOpen(false)}><span>Noah Yahney<span className="wordmark-period">.</span></span><span className="wordmark-tagline">Modern magic &amp; mentalism</span></Link><div className="desktop-nav">{links.map((link) => <Link key={link.href} href={link.href}>{link.label}</Link>)}</div><Link href="/contact" className="nav-inquiry" onClick={() => setOpen(false)}>Check availability <Arrow /></Link><button ref={toggleRef} className={`menu-toggle${open ? " is-open" : ""}`} type="button" aria-expanded={open} aria-controls="mobile-navigation" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}><span /><span /></button></nav><nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation" hidden={!open}>{links.map((link, index) => <Link key={link.href} href={link.href} onClick={() => setOpen(false)}><span className="mobile-nav-index">0{index + 1}</span>{link.label}<Arrow /></Link>)}<Link className="mobile-contact-link" href="/contact" onClick={() => setOpen(false)}>Tell Noah about your event <Arrow /></Link></nav></header>;
}

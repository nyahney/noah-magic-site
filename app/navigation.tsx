"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

export function Navigation() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [section, setSection] = useState("");
  useEffect(() => {
    const sections = pathname === "/" ? Array.from(document.querySelectorAll("main > section")) : [];
    function update() {
      const current = sections.findLast(el => el.getBoundingClientRect().top <= window.innerHeight * 0.35);
      setSection(current?.id || "");
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [pathname]);

  const toggle = useRef<HTMLButtonElement>(null);

  return (
    <div
      className="navigation"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <button
        className="menu-toggle"
        ref={toggle}
        aria-controls="site-links"
        aria-expanded={open}
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={(event) => {
          event.currentTarget.focus({ preventScroll: true });
          setOpen(!open);
        }}
      >
        <span /><span />
      </button>
      <div id="site-links" className={open ? "links open" : "links"}>
        <Link href="/" aria-current={pathname === "/" && !section ? "page" : undefined} onClick={() => setOpen(false)}>Home</Link>
        <Link href="/#about" aria-current={section === "about" ? "location" : undefined} onClick={() => setOpen(false)}>About</Link>
        <Link href="/#events" aria-current={section === "events" ? "location" : undefined} onClick={() => setOpen(false)}>Events</Link>
        <Link href="/gallery" aria-current={pathname === "/gallery" ? "page" : section === "gallery-preview" ? "location" : undefined} onClick={() => setOpen(false)}>Gallery</Link>
        <Link href="/#reviews" aria-current={section === "reviews" ? "location" : undefined} onClick={() => setOpen(false)}>Reviews</Link>
      </div>
    </div>
  );
}

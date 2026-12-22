"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";

export function Navigation() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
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
        <Link href="/" aria-current={pathname === "/" ? "page" : undefined} onClick={() => setOpen(false)}>Home</Link>
        <Link href="/#about" onClick={() => setOpen(false)}>About</Link>
        <Link href="/#events" onClick={() => setOpen(false)}>Events</Link>
        <Link href="/gallery" aria-current={pathname === "/gallery" ? "page" : undefined} onClick={() => setOpen(false)}>Gallery</Link>
        <Link href="/#reviews" onClick={() => setOpen(false)}>Reviews</Link>
      </div>
    </div>
  );
}

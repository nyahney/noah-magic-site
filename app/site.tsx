import type { Metadata } from "next";
import { photos } from "./media";
import Image from "next/image";
import Link from "next/link";

export function pageMetadata(page: "home" | "gallery" | "contact", title: string, description: string): Metadata {
  const path = page === "home" ? "/" : `/${page}`;
  const image = {
    url: `/portfolio/${page}-share.jpg`,
    width: 1200,
    height: 630,
    alt: page === "contact" ? "Noah Yahney" : "Noah Yahney performing close-up magic at a reception",
  };

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website", title, description, url: path, siteName: "Noah Yahney", images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export function Availability({ placement }: { placement: "header" | "hero" | "closing" }) {
  return (
    <Link className="cta" href="/contact" data-booking={placement}>
      {placement === "header" ? "Contact Us" : placement === "closing" ? "Tell Us About Your Event" : "Check Availability"}
      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none">
        <path d="M2.5 13.5 13 3M3 3h10v10" stroke="currentColor" strokeWidth="1.4" />
      </svg>
    </Link>
  );
}

export function DirectContact() {
  return (
    <address>
      <a href="mailto:noahyahney@gmail.com">noahyahney@gmail.com</a>
      <a href="tel:+15167814700">(516) 781-4700</a>
      <a href="https://www.instagram.com/magicofnoah/">@magicofnoah</a>
    </address>
  );
}

export function Booking() {
  return (
    <section className="booking">
      <Image src={photos.lights.src} alt="" fill sizes="100vw" />
      <div className="wrap reveal">
        <h2>Have a date <em>in mind?</em></h2>
        <p>Share your date and venue, and Noah will get back to you with availability and next steps.</p>
        <Availability placement="closing" />
      </div>
    </section>
  );
}

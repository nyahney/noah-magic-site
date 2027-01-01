import type { Metadata } from "next";
import localFont from "next/font/local";
import Image from "next/image";
import Link from "next/link";
import { Navigation } from "./navigation";
import { Metrics } from "./metrics";
import { origin } from "./origin";
import { Availability, DirectContact } from "./site";
import "./globals.css";

const sans = localFont({
  src: [
    { path: "./fonts/manrope-regular.woff2", weight: "400" },
    { path: "./fonts/manrope-semibold.woff2", weight: "600" },
  ],
  variable: "--manrope",
});

const serif = localFont({
  src: [
    { path: "./fonts/instrument-serif.woff2", style: "normal", weight: "400" },
    { path: "./fonts/instrument-serif-italic.woff2", style: "italic", weight: "400" },
  ],
  variable: "--instrument",
  adjustFontFallback: "Times New Roman",
});

export const metadata: Metadata = { metadataBase: new URL(origin) };

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": origin + "/#noah",
      name: "Noah Yahney",
      jobTitle: "Magician and mentalist",
      url: origin + "/",
      image: origin + "/portfolio/noah.webp",
      sameAs: ["https://www.instagram.com/magicofnoah/"],
    },
    {
      "@type": "WebSite",
      name: "Noah Yahney",
      url: origin + "/",
      publisher: { "@id": origin + "/#noah" },
    },
    {
      "@type": "Service",
      name: "Close-up magic and mind reading for events",
      serviceType: "Walkaround magic and mentalism",
      provider: { "@id": origin + "/#noah" },
      areaServed: ["Westchester County", "Manhattan", "Long Island", "Connecticut", "New Jersey", "Pennsylvania"],
      url: origin + "/#events",
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
        <a className="skip" href="#main">Skip to content</a>
        <header>
          <nav className="wrap masthead" aria-label="Main">
            <Link className="wordmark" href="/" aria-label="Noah Yahney home">
              <Image src="/portfolio/wordmark-gold.png" alt="Noah Yahney" width={660} height={200} unoptimized loading="eager" />
            </Link>
            <Navigation />
            <Availability placement="header" />
          </nav>
        </header>
        <main id="main">{children}</main>
        <footer>
          <div className="wrap footer-inner">
            <Link className="signature" href="/">
              <Image src="/portfolio/mark-gold.png" alt="" width={52} height={60} unoptimized />
              <span>© {new Date().getFullYear()} Noah Yahney<span className="sr-only"> home</span></span>
            </Link>
            <nav aria-label="Footer">
              <Link href="/">Home</Link>
              <Link href="/gallery">Gallery</Link>
              <Link href="/contact">Contact</Link>
              <Link href="/policies">Privacy &amp; Terms</Link>
            </nav>
            <DirectContact />
          </div>
        </footer>
        {process.env.NEXT_PUBLIC_VERCEL_ENV === "production" && <Metrics />}
      </body>
    </html>
  );
}

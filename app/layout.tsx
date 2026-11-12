import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Link from "next/link";
import { SiteHeader } from "./components/site-header";
import { RevealController } from "./components/interactions";
import { Arrow } from "./components/editorial";
import { email, phone, siteUrl } from "./content";
import "./globals.css";
const sans = localFont({ src: [{ path: "./fonts/manrope-regular.ttf", weight: "400", style: "normal" }, { path: "./fonts/manrope-semibold.ttf", weight: "600", style: "normal" }], variable: "--font-manrope", display: "swap" });
const display = localFont({ src: "./fonts/oswald-variable.ttf", weight: "200 700", variable: "--font-oswald", display: "swap" });
const serif = localFont({ src: [{ path: "./fonts/instrument-serif.ttf", weight: "400", style: "normal" }, { path: "./fonts/instrument-serif-italic.ttf", weight: "400", style: "italic" }], variable: "--font-instrument", display: "swap" });
const description = "Impossible, up close. Modern magic and mentalism by Noah Yahney for private celebrations, corporate events and weddings in New York and across the East Coast.";
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Noah Yahney | New York Magician & Mentalist", template: "%s | Noah Yahney" },
  description,
  applicationName: "Noah Yahney",
  openGraph: { type: "website", locale: "en_US", siteName: "Noah Yahney", title: "Noah Yahney | Impossible, up close.", description, images: [{ url: "/media/optimized/noah-yahney-social.jpg", width: 1200, height: 630, alt: "Noah Yahney sharing a close-up magic moment with guests" }] },
  twitter: { card: "summary_large_image", title: "Noah Yahney | Impossible, up close.", description, images: ["/media/optimized/noah-yahney-social.jpg"] },
  icons: { icon: [{ url: "/brand-icon.svg", type: "image/svg+xml" }], apple: "/apple-touch-icon.png" },
};
export const viewport: Viewport = { themeColor: "#101110" };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className={`${sans.variable} ${serif.variable} ${display.variable}`}><body><a className="skip-link" href="#main-content">Skip to content</a><SiteHeader /><main id="main-content" tabIndex={-1}>{children}</main><footer className="site-footer"><div className="footer-main"><Link href="/" className="footer-brand">Noah Yahney<span>.</span><span className="footer-tagline">Modern magic &amp; mentalism</span></Link><div className="footer-contact"><a href={`mailto:${email}`}>{email} <Arrow /></a><a href={`tel:${phone}`}>(516) 781-4700 <Arrow /></a></div><a className="footer-social" href="https://www.instagram.com/magicofnoah/" target="_blank" rel="noopener noreferrer">Follow the moments<br /><span>@magicofnoah <Arrow /></span></a></div><div className="footer-bottom"><p>New York / Long Island / New Jersey / Connecticut / Pennsylvania &amp; beyond</p><span>&copy; {new Date().getFullYear()} Noah Yahney</span><Link href="/contact">Inquire <Arrow /></Link></div></footer><RevealController /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "Person", "@id": `${siteUrl}/#noah`, name: "Noah Yahney", jobTitle: "Magician and mentalist", url: siteUrl, image: `${siteUrl}/media/optimized/noah-yahney-magician-hero-portrait.webp`, email, telephone: phone, sameAs: ["https://www.instagram.com/magicofnoah/"] }).replace(/</g, "\\u003c") }} /></body></html>;
}

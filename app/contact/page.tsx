import type { Metadata } from "next";
import { ContactForm } from "./contact-form";
import { Arrow, Photo } from "../components/editorial";
import { email, media, phone } from "../content";

export const metadata: Metadata = {
  title: "Check Availability",
  description: "Tell Noah Yahney about your date, location and guests. Inquire about close-up magic and mentalism for your wedding, corporate event or private celebration.",
  alternates: { canonical: "/contact" },
  openGraph: { title: "Your event. Made magic. | Noah Yahney", description: "Share your date, location and event details. Noah will follow up directly with availability and next steps.", url: "/contact", images: [{ url: "/media/optimized/noah-yahney-social.jpg", width: 1200, height: 630 }] },
};
export default function ContactPage() {
  return <section className="contact-page section">
    <div className="contact-introduction">
      <p className="eyebrow">An evening worth talking about</p>
      <h1>Your event.<br /><em>Made magic.</em></h1>
      <p className="contact-lead">Tell me a little about your event. I&apos;ll be in touch with availability and ideas for making it yours.</p>
    </div>
    <div className="inquiry-panel">
      <div className="inquiry-heading"><h2>A few details.</h2><p>A starting point is all we need. Still working out the date or guest count? That&apos;s fine.</p></div>
      <ContactForm />
    </div>
    <div className="contact-details">
      <div className="contact-person"><div className="contact-portrait"><Photo src={media.portrait} alt="Noah Yahney" sizes="80px" position="50% 25%" /></div><div><span className="signature">Noah</span><span className="eyebrow">Your magician. Your point of contact.</span></div></div>
      <div className="contact-direct"><span className="eyebrow">Prefer a conversation?</span><a href={"mailto:" + email}>{email}<Arrow /></a><a href={"tel:" + phone}>(516) 781-4700<Arrow /></a></div>
      <p className="contact-location">Based in New York. Available across the East Coast and beyond.</p>
      <blockquote className="contact-quote"><p>&ldquo;We could not give him a stronger recommendation.&rdquo;</p><cite>Merle H.</cite></blockquote>
    </div>
  </section>;
}

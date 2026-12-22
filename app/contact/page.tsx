import Image from "next/image";
import { photos } from "../media";
import { DirectContact, pageMetadata } from "../site";
import { ContactForm } from "./contact-form";

export const metadata = pageMetadata(
  "contact",
  "Check Availability — Noah Yahney, Magician & Mentalist",
  "Inquire about close-up magic and mind reading for your event. Send Noah your date, location and guest count for availability and a personal recommendation.",
);

export default function Contact() {
  return (
    <section className="wrap inquiry">
      <div className="inquiry-intro">
        <p className="eyebrow">Check availability</p>
        <h1>Let’s talk about <em>your event.</em></h1>
        <p>Share a few details and I’ll email you personally with my availability and a recommendation for your event.</p>
      </div>
      <ContactForm />
      <div className="contact-info">
        <div className="portrait">
          <Image src={photos.portrait.src} alt={photos.portrait.alt} fill sizes="(min-width: 800px) 154px, 110px" />
        </div>
        <DirectContact />
      </div>
    </section>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Arrow, ClosingInvitation, Photo } from "./components/editorial";
import { ReelPlayer, Testimonials } from "./components/interactions";
import { AssetNote } from "./components/asset-note";
import { faqs, media, reviewsUrl, siteUrl } from "./content";

export const metadata: Metadata = {
  title: "Noah Yahney | New York Magician & Mentalist",
  description: "Impossible. Up close. Noah Yahney brings close-up magic and mentalism to corporate events, private celebrations, weddings and mitzvahs in New York and across the East Coast.",
  alternates: { canonical: "/" },
};

const occasions = [
  { title: "Corporate", sub: "A better way to break the ice.", text: "Turn colleagues into a crowd. From client receptions to the office holiday party, give everyone something to talk about beyond work.", image: media.experience, alt: "Guests gathered around Noah at an outdoor reception", tag: "Receptions / Company celebrations", note: "Corporate event photograph needed; current image demonstrates the atmosphere, not a confirmed corporate booking." },
  { title: "Private celebrations", sub: "Your people. An extraordinary evening.", text: "A milestone birthday. A dinner with friends. A just-because party. Make the gathering feel as personal as your guest list.", image: media.hero, alt: "Noah and laughing guests at an evening celebration", tag: "Private dinners / Milestone moments", note: "Current celebration photograph; confirm the event context before adding any venue or occasion attribution." },
  { title: "Weddings", sub: "Give two families a shared story.", text: "Bring your guests together during cocktail hour and the moments between formalities. Something unexpected, right in the middle of your day.", image: media.events, alt: "Noah entertaining formally dressed guests at a reception", tag: "Cocktail hours / Receptions", note: "Wedding-specific image needed. This reception photograph is a visual stand-in, not a documented wedding." },
  { title: "Bar & Bat Mitzvahs", sub: "The moment every generation gets.", text: "Teens lean in. Adults do a double take. Interactive magic and mentalism that make everyone part of the celebration.", image: media.reel, alt: "Young guests reacting to a close-up magic performance", tag: "Big reactions / Every generation", note: "Confirm the pictured event and supply a matching mitzvah photograph if needed." },
];

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@graph": [
          { "@type": "Service", "@id": siteUrl + "/#service", name: "Close-up magic and mentalism for events", provider: { "@id": siteUrl + "/#noah" }, serviceType: ["Close-up magician", "Mentalist", "Corporate event entertainment", "Wedding magician", "Cocktail hour entertainment"], areaServed: ["New York", "New York City", "Long Island", "New Jersey", "Connecticut", "Pennsylvania"], url: siteUrl },
          { "@type": "FAQPage", mainEntity: faqs.map(({ question, answer }) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })) },
        ],
      }).replace(/</g, "\\u003c") }} />
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-atmosphere" aria-hidden="true"><Image src={media.hero} alt="" fill sizes="100vw" /></div>
        <div className="hero-portrait"><Image src={media.portrait} alt="Noah Yahney smiling with a fan of playing cards" fill preload sizes="(max-width: 700px) 78vw, 50vw" className="hero-photograph" /></div>
        <div className="hero-copy">
          <p className="eyebrow hero-enter"><span className="gold-line" />New York magician &amp; mentalist</p>
          <h1 id="hero-title" className="hero-title hero-enter"><span>Noah</span><span>Yahney<span className="gold-period">.</span></span></h1>
          <p className="hero-tagline hero-enter">Impossible. <em>Up close.</em></p>
          <p className="hero-description hero-enter">Close-up magic &amp; mentalism<br />for extraordinary events.</p>
          <div className="hero-actions hero-enter"><Link className="button button-gold" href="/contact">Check availability <Arrow /></Link><ReelPlayer /></div>
        </div>
        <div className="hero-portrait-note"><AssetNote id="01" label="Hero portrait">Current portrait is a stand-in. Final direction: an isolated, high-resolution portrait with room around the shoulders and hands. See the asset checklist.</AssetNote></div>
        <div className="hero-foot"><span>New York &amp; the East Coast <span className="separator">/</span> Available for your next occasion</span><a href="#watch">Step into the moment <Arrow down /></a></div>
      </section>
      <section className="proof-band" aria-label="Client recommendation and experience">
        <div className="proof-experience"><span className="proof-number">15</span><span>Years of<br />making the impossible personal.</span></div>
        <blockquote><p>&ldquo;We could not give him a stronger recommendation.&rdquo;</p><cite>Merle H. / Client review</cite></blockquote>
        <a href={reviewsUrl} target="_blank" rel="noopener noreferrer" className="text-link">Read the reviews <Arrow /></a>
      </section>
      <section id="watch" className="section reel-section">
        <div className="section-heading reveal"><div><p className="eyebrow"><span className="section-number">01</span> The feeling is real</p><h2>You had to<br /><span className="gold-text">be there.</span></h2></div><div className="section-aside"><p>The pause. The double take.<br />The whole table losing it.</p><p>Here&apos;s the next best thing.</p></div></div>
        <ReelPlayer variant="feature" />
        <div className="media-caption"><span>A glimpse into the world of Noah Yahney</span><span>Real guests. Unscripted reactions.</span></div>
        <div className="film-notes"><AssetNote id="02" label="Opening footage">Future hero layer: an 8–12 second silent event montage. The opening currently uses a static photograph, with no background video download.</AssetNote><AssetNote id="03" label="Signature film">The existing reel is connected; confirm embedded playback on the final host. A direct YouTube link is retained. Replace with a focused promotional film combining Noah&apos;s personality, clear performance moments, and strong reactions.</AssetNote></div>
      </section>
      <section id="experience" className="section experience-section">
        <figure className="experience-photo reveal"><Photo src={media.connection} alt="Noah performing for smiling guests gathered outdoors in the evening" sizes="(max-width: 700px) 92vw, 47vw" /><figcaption>Right there. In their hands. In the moment.</figcaption><span className="photo-corner" aria-hidden="true">NY / Live</span></figure>
        <div className="experience-copy reveal"><p className="eyebrow"><span className="section-number">02</span> More than a trick</p><h2>A few guests.<br />One impossible<br /><span className="gold-text">connection.</span></h2><div className="body-copy"><p>Someone leans in. Something impossible happens in their hands. A friend gets called over. Suddenly, the room has a new story.</p><p>I move naturally between your guests, blending close-up magic and mentalism into the conversation. No stage required. Just your people, completely in the moment.</p></div><Link className="text-link" href="/contact">Let&apos;s make that your event <Arrow /></Link></div>
      </section>
      <section id="events" className="section events-section">
        <div className="section-heading reveal"><div><p className="eyebrow"><span className="section-number">03</span> Your people. Your occasion.</p><h2>Every event.<br /><span className="gold-text">Its own kind of magic.</span></h2></div><p className="section-aside">The same sense of wonder.<br />An experience that fits your room.</p></div>
        <div className="occasion-grid">{occasions.map((occasion, index) => <article className={"occasion occasion-" + (index + 1) + " reveal"} key={occasion.title}><div className="occasion-photo"><Photo src={occasion.image} alt={occasion.alt} sizes="(max-width: 700px) 92vw, 44vw" /><span className="occasion-number">0{index + 1}</span><span className="occasion-tag">{occasion.tag}</span></div><div className="occasion-copy"><div className="occasion-title"><h3>{occasion.title}</h3><Link href="/contact" aria-label={"Inquire about " + occasion.title.toLowerCase()} className="occasion-link"><Arrow /></Link></div><p className="occasion-sub">{occasion.sub}</p><p>{occasion.text}</p><AssetNote id={"04." + (index + 1)} label="Photo context">{occasion.note}</AssetNote></div></article>)}</div>
      </section>
      <Testimonials />
      <section className="recognition-section" aria-label="Development placeholder for client and venue recognition"><AssetNote id="05" label="Future client & venue recognition">Reserved for confirmed client or venue names and authorized logos. These labeled slots are development placeholders, not endorsements. Omit this section at launch if supporting assets are unavailable.</AssetNote><div className="recognition-slots" aria-hidden="true"><span>Client logo / placeholder</span><span>Venue logo / placeholder</span><span>Client logo / placeholder</span><span>Venue logo / placeholder</span></div></section>
      <section id="about" className="section about-section">
        <div className="about-copy reveal"><p className="eyebrow"><span className="section-number">04</span> Meet your magician</p><h2>A little mystery.<br /><span className="gold-text">A lot of personality.</span></h2><div className="body-copy"><p>I&apos;m Noah. I&apos;ve spent 15 years bringing people together through close-up magic and mentalism.</p><p>The part I love most? The people. The person who insists they won&apos;t be fooled. The friend who can&apos;t stop laughing. The moment a group of strangers becomes part of the same story.</p><p>Based in New York. Performing across the East Coast and beyond.</p></div><span className="signature">Noah</span><a href="https://www.instagram.com/magicofnoah/" target="_blank" rel="noopener noreferrer" className="text-link">A little more behind the scenes <Arrow /></a><AssetNote id="06" label="Your story">Working introduction to review in Noah&apos;s own voice. Add a specific origin story, a favorite kind of audience interaction, or a personal detail before launch.</AssetNote></div>
        <figure className="about-photo reveal"><Photo src="/media/optimized/main-picture.webp" alt="Noah Yahney in a blue blazer practicing sleight of hand" sizes="(max-width: 700px) 82vw, 38vw" /><span className="about-photo-label">Always something<br />up my sleeve.</span><figcaption>Noah Yahney / Magician &amp; mentalist</figcaption></figure>
      </section>
      <section className="gallery-teaser section"><div className="gallery-teaser-heading reveal"><p className="eyebrow">A few moments, caught</p><h2>See it <br /><span className="gold-text">on their faces.</span></h2><Link href="/gallery" className="text-link">Explore the gallery <Arrow /></Link></div><Link href="/gallery" className="gallery-teaser-image reveal" aria-label="Explore photographs of Noah's live performances"><Photo src={media.reel} alt="Guests laughing and reacting to Noah's magic around a table" sizes="(max-width: 700px) 100vw, 62vw" /><span className="teaser-arrow"><Arrow /></span></Link></section>
      <section className="section faq-section" aria-labelledby="faq-title"><div className="faq-heading reveal"><p className="eyebrow"><span className="section-number">05</span> Before the big reaction</p><h2 id="faq-title">A few<br /><span className="gold-text">good questions.</span></h2><p>Something else on your mind?</p><Link className="text-link" href="/contact">Ask Noah <Arrow /></Link></div><div className="faq-list reveal">{faqs.map((item) => <details className="faq-item" key={item.question} name="faq"><summary>{item.question}<span className="plus" aria-hidden="true" /></summary><p>{item.answer}</p></details>)}</div></section>
      <ClosingInvitation />
    </>
  );
}

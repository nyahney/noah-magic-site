import Image from "next/image";
import Link from "next/link";
import { GalleryLightbox } from "./gallery/gallery-lightbox";
import { HeroPhotos } from "./hero-photos";
import { photos, reel } from "./media";
import { origin } from "./origin";
import { Availability, Booking, pageMetadata } from "./site";
import { Testimonials } from "./testimonials";
import { Showreel, Watch } from "./viewer";

export const metadata = pageMetadata(
  "home",
  "Noah Yahney — Modern Magician & Mentalist in New York",
  "Modern magic and mentalism for premium events. Noah Yahney performs at corporate receptions, galas, weddings and private celebrations in New York and across the East Coast.",
);

const events = [
  ["Corporate events & galas", "Noah moves between groups at cocktail hour and visits tables between courses. A little mind reading gives colleagues who’ve just met something to talk about."],
  ["Weddings & cocktail hours", "While you’re taking photos, Noah brings friends and family from both sides together. By the time you join them, they’ll have a story for you."],
  ["Private parties & mitzvahs", "At a birthday dinner, Noah can pull up a chair. At a mitzvah, he gets teens and adults in on the same trick, each convinced they know how it ends."],
] as const;

const questions = [
  ["How does walkaround magic work?", "I join small groups wherever they are, whether they’re standing at the bar or seated around a table. There’s no need for a stage or a break in the evening’s schedule."],
  ["When should the entertainment take place?", "Cocktail hour is a natural fit. Arrivals and the time between dinner courses can work well too. I’ll help you choose a time that fits around speeches, music and service."],
  ["How long should I book?", "It depends on how many people you’re inviting and when they’ll be together. Send me your estimated guest count and a rough schedule, and I’ll suggest a length that gives me time to get around the room."],
  ["Where do you perform?", "I’m based in New York and perform throughout Westchester County, Manhattan, Long Island, Connecticut, New Jersey and Pennsylvania. Planning an event farther away? Send me your date and location."],
];

export default function Home() {
  const uploadDate = process.env.SIZZLE_REEL_UPLOAD_DATE;
  const film = {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: reel.title,
    description: "Watch New York magician and mentalist Noah Yahney perform close-up magic for guests.",
    thumbnailUrl: origin + reel.src,
    contentUrl: origin + `/portfolio/${reel.file}.mp4`,
    duration: "PT1M30.48S",
    uploadDate,
  };

  return (
    <>
      {uploadDate && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(film).replace(/</g, "\\u003c") }} />
      )}
      <section className="hero" aria-labelledby="headline">
        <HeroPhotos />
        <div className="wrap hero-copy">
          <p className="eyebrow">Elevated Entertainment</p>
          <h1 id="headline">
            <span>Modern Magic</span>{" "}
            <span>&amp; Mentalism</span>{" "}
            <em>for Premium Events</em>
          </h1>
          <div className="actions">
            <Availability placement="hero" />
            <Watch />
          </div>
        </div>
      </section>

      <section className="wrap about reveal" id="about">
        <div className="portrait">
          <Image src={photos.portrait.src} alt={photos.portrait.alt} fill sizes="(min-width: 1500px) 480px, (min-width: 680px) 34vw, 90vw" />
        </div>
        <div>
          <p className="eyebrow">Meet Noah</p>
          <h2>Forget everything you think you know about <em>magicians &amp; mentalists.</em></h2>
          <p>For more than a decade, Noah Yahney has performed magic and mentalism professionally and worked with some of the world’s leading illusionists.</p>
          <p>A guest makes a choice without saying a word. When Noah reveals what they’re thinking, their friends are often the first to react. He blends mind reading with sleight of hand that happens inches away, sometimes in a guest’s own hands.</p>
        </div>
      </section>

      <section className="screening" id="watch" aria-labelledby="showreel-heading">
        <div className="wrap screening-inner reveal" id="reel">
          <Showreel />
          <div className="screening-copy">
            <p className="eyebrow">The showreel</p>
            <h2 id="showreel-heading">Watch their <em>faces.</em></h2>
            <p>Keep an eye on the friends next to the person holding the cards. Some of the biggest reactions come from the people who thought they were just watching.</p>
            <Link href="/gallery" className="text-link">Explore the gallery ↗</Link>
          </div>
        </div>
      </section>

      <section id="events" className="wrap events" aria-labelledby="events-heading">
        <h2 id="events-heading" className="reveal">Types of <em>events.</em></h2>
        <div className="event-stories reveal">
          <div className="room">
            <Image src={photos.dad.src} alt={photos.dad.alt} fill sizes="(min-width: 1500px) 670px, (min-width: 800px) 44vw, 92vw" />
          </div>
          <div>
            {events.map(([title, text]) => (
              <article className="event" key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Testimonials />

      <section className="wrap preview" id="gallery-preview">
        <div className="preview-head reveal">
          <h2>In the <em>room.</em></h2>
          <Link href="/gallery" className="text-link">View full gallery ↗</Link>
        </div>
        <GalleryLightbox compact />
      </section>

      <div className="ornament" aria-hidden="true">
        <Image src="/portfolio/mark-gold.png" width={32} height={37} alt="" unoptimized />
      </div>
      <section className="wrap faq reveal" id="faq">
        <h2>Booking <em>questions</em></h2>
        <div>
          {questions.map(([title, answer]) => (
            <details key={title}>
              <summary>{title}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>
      <Booking />
    </>
  );
}

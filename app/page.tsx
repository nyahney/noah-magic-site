import Image from "next/image";
import Link from "next/link";
import { GalleryLightbox } from "./gallery/gallery-lightbox";
import { HeroPhotos } from "./hero-photos";
import { MagicStyle } from "./magic-style";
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
  ["Corporate events & galas", "I stroll through the crowd at cocktail hour or go table to table between courses. Clients and colleagues get to experience the magic just inches away, often in their own hands."],
  ["Weddings & cocktail hours", "While you’re taking photos, I’ll move between friends and family from both sides of the room. By the time you join them, they’ll have a story for you."],
  ["Private parties & mitzvahs", "I’ll pull up a chair at an intimate birthday dinner or go table to table at a mitzvah. I love getting adults and teens in on the same illusion."],
];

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
    duration: "PT1M11.68S",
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
          <p className="intro">
            Based in New York, I perform up close at galas, weddings and private celebrations across the East Coast.
          </p>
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
          <p className="eyebrow">About the magician</p>
          <h2>Hi, I’m <em>Noah.</em></h2>
          <p className="about-lead">Forget everything you think you know about magicians.</p>
          <p>I bring a modern perspective to an age-old craft. I’ve been performing magic and mentalism professionally for more than 10 years and have collaborated with some of the best illusionists in the world.</p>
          <p>Whether I’m performing at a black-tie corporate gala or an intimate private event, I tailor my mix of sleight of hand and mind reading to the people in front of me.</p>
          <Link href="/contact" className="text-link">Tell me about your event ↗</Link>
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

      <section id="experience" className="wrap experience reveal">
        <MagicStyle />
        <div className="icebreaker">
          <p>Close-up walkaround magic is the <em>perfect icebreaker.</em></p>
          <p>Whether your guests are old friends catching up or strangers getting to know one another, I’ll give them a moment to share, a reason to laugh together and something to talk about long after the party ends.</p>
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
              <div className="event" key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Testimonials />

      <section className="wrap preview">
        <div className="preview-head reveal">
          <h2>In the <em>room.</em></h2>
          <Link href="/gallery" className="text-link">View full gallery ↗</Link>
        </div>
        <GalleryLightbox compact />
      </section>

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

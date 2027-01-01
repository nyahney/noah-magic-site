import { Booking, pageMetadata } from "../site";
import { GalleryLightbox } from "./gallery-lightbox";

export const metadata = pageMetadata(
  "gallery",
  "Magic & Mentalism Gallery — Noah Yahney",
  "Watch Noah perform and explore photos of close-up magic at New York receptions, black-tie galas and private celebrations.",
);

export default function Gallery() {
  return (
    <>
      <section className="wrap gallery">
        <p className="eyebrow">Magic &amp; mentalism</p>
        <h1>Event <em>Gallery</em></h1>
        <GalleryLightbox />
      </section>
      <Booking />
    </>
  );
}

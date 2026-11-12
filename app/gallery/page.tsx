import type { Metadata } from "next";
import { GalleryLightbox } from "./gallery-lightbox";
import { ClosingInvitation } from "../components/editorial";
import { ReelPlayer } from "../components/interactions";
import { galleryItems } from "../content";
export const metadata: Metadata = {
  title: "Gallery",
  description: "Real guests. Unscripted reactions. See Noah Yahney's close-up magic and mentalism at private celebrations, weddings and live events.",
  alternates: { canonical: "/gallery" },
  openGraph: { title: "The moments tell the story | Noah Yahney", description: "A closer look at Noah Yahney's magic, mentalism and the guests who make every evening different.", url: "/gallery", images: [{ url: "/media/optimized/noah-yahney-social.jpg", width: 1200, height: 630 }] },
};
export default function GalleryPage() { return <><section className="section gallery-page"><div className="gallery-intro"><div><p className="eyebrow">The moments tell the story</p><h1>Real people.<br /><em>Unreal moments.</em></h1></div><div className="gallery-intro-aside"><p>The laugh. The look. The friend<br />who needs to see this.<br />A few of my favorite moments.</p><span className="eyebrow">Selected photographs / Live events</span></div></div><GalleryLightbox items={galleryItems} /><div className="gallery-film"><div><p className="eyebrow">Better in motion</p><h2>And then there&apos;s<br /><em>the sound of the room.</em></h2></div><div className="gallery-film-links"><ReelPlayer /><ReelPlayer variant="secondary" videoId="dG-3d_IDq1o" title="Noah Yahney / Halloween Magic" /></div></div></section><ClosingInvitation /></>; }

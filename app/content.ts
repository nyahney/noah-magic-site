export const siteUrl = "https://noahyahney.com";
export const email = "noahyahney@gmail.com";
export const phone = "+15167814700";
export const reviewsUrl = "https://www.google.com/search?sca_esv=06a5c6fbedc9f216&rlz=1C1GCEA_enUS1179US1179&sxsrf=ANbL-n6_oT4k094shBvJusvee8sCbm0cdA:1778425063660&si=AL3DRZEsmMGCryMMFSHJ3StBhOdZ2-6yYkXd_doETEE1OR-qOfEN4rBi4sm9w9UehENhJJH5bq9uadivMY0m4vFjw3G0xQchQT3L7W725lTkAj_2j1pXoj0dmBIIqj4tN7rLGa_Qyl5z7CbgQnG45e8zxttV-CMo2A%3D%3D&q=Noah+Yahney+Magic+%26+Mentalism+Reviews&sa=X&ved=2ahUKEwjNiLfR_a6UAxUCjIkEHduGAEYQ0bkNegQIMBAF&biw=1920&bih=945&dpr=1";
const photo = (name: string) => `/media/optimized/noah-yahney-${name}.webp`;
export const media = { hero: photo("adult-event-close-up-magic"), reel: photo("event-guest-reaction"), experience: photo("interactive-magic-moment"), events: photo("bat-mitzvah-guest-interaction"), reaction: photo("performance-room-reaction"), connection: photo("live-event-guest-reactions"), portrait: photo("magician-hero-portrait") };
export const events = [
  { title: "Corporate events", description: "Give colleagues and clients something to connect over. Polished, interactive entertainment that breaks the ice at executive receptions, team celebrations and brand events." },
  { title: "Private celebrations", description: "An intimate dinner. A milestone birthday. A rooftop full of your favorite people. Close-up moments make the evening feel as personal as the guest list." },
  { title: "Weddings & receptions", description: "Keep the conversation flowing from cocktail hour through the reception. A wedding magician brings friends and families together, with each moment finding its place around your plans." },
  { title: "Cocktail hours", description: "A natural conversation starter while guests mingle. Noah moves from group to group, drawing people in and turning the time between formalities into a highlight of its own." },
  { title: "Bar & Bat Mitzvahs", description: "Teens lean in. Adults do a double take. Modern magic and mentalism bring every generation into the moment, with the energy tailored to your celebration." },
  { title: "Holiday parties", description: "Give the annual gathering a new story. A personal, unexpected addition to office parties, festive dinners and end-of-year celebrations." },
];
export const testimonials = [
  { name: "Merle H.", quote: "Noah amazed everyone with his incredible tricks and showmanship. We could not give him a stronger recommendation. You will not be disappointed!" },
  { name: "Danielle S.", quote: "Noah was a big hit at our recent celebration. He had both kids and adults watching in amazement. The magic was top notch!" },
  { name: "Brian V.", quote: "Noah's abilities and magic will leave you breathless. He is one of a kind. You will be happy you hired him to perform." },
];
export const faqs = [
  { question: "What does the performance look like?", answer: "Noah performs modern close-up magic and mentalism, including visual sleight of hand and mind reading, right with your guests. He moves between small groups while people mingle, making the entertainment part of the event itself." },
  { question: "What kinds of events do you perform at?", answer: "Private parties, corporate events, cocktail hours, weddings and receptions, Bar and Bat Mitzvahs, holiday parties and luxury celebrations. The performance is tailored to the people, setting and pace of your event." },
  { question: "Is it suitable for adults and younger guests?", answer: "Yes. Noah adapts the experience to the audience, from an adults-only corporate reception or cocktail hour to a celebration with teens and families. Tell him about your guest list so he can suggest the right fit." },
  { question: "Do you travel outside New York?", answer: "Yes. Noah is a New York-based magician and mentalist performing in NYC, Long Island, New Jersey, Connecticut, Pennsylvania and across the East Coast. For an event farther afield, share your location when you inquire." },
  { question: "How much time should we plan for?", answer: "The best performance length depends on your guest count, event format and schedule. Share those details and Noah will help you find the right amount of time, whether during cocktails, a reception or throughout a private party." },
  { question: "How do we book, and what does it cost?", answer: "Start with the availability form and share your date, location and event details. Noah will follow up directly with availability, a recommended format and pricing for your event." },
];
export type GalleryItem = { path: string; alt: string; caption: string; position?: string };
export const galleryItems: GalleryItem[] = [
  { path: media.hero, alt: "Noah making a group of guests laugh during close-up magic", caption: "Good company. Something unexpected." },
  { path: photo("event-guest-reaction"), alt: "Guests laughing and reacting with surprise around a cocktail table", caption: "The moment it sinks in." },
  { path: media.experience, alt: "Noah performing for guests gathered at an outdoor reception", caption: "An evening, a little more interesting." },
  { path: media.reaction, alt: "A group watching Noah perform with a guest at a celebration", caption: "Everyone is part of it." },
  { path: media.connection, alt: "Guests smiling at a close-up magic performance outdoors at dusk", caption: "A shared reaction." },
  { path: photo("guest-interaction-magic"), alt: "Young guests gathered around Noah and a table watching a performance", caption: "Word gets around." },
  { path: media.events, alt: "Noah in a blue jacket entertaining guests at a reception", caption: "Right in the conversation." },
  { path: photo("prom-close-up-magic"), alt: "Noah performing as formally dressed guests watch from a table", caption: "A table with a story to tell." },
  { path: photo("mind-reading-performance"), alt: "A small group leaning in toward Noah during a mentalism performance", caption: "A little closer." },
  { path: photo("close-up-audience-reaction"), alt: "Guests reacting as Noah performs close-up magic at a celebration", caption: "That look says everything." },
  { path: media.portrait, alt: "Noah Yahney smiling in a blue jacket", caption: "Meet your magician." },
  { path: photo("guests-watching-magic"), alt: "A crowd of guests watching Noah perform at an outdoor party", caption: "A few guests become a crowd." },
  { path: photo("close-up-magic-event-moment"), alt: "Friends and family reacting to close-up magic outdoors", caption: "Bring your friends over." },
  { path: photo("sleight-of-hand-performance"), alt: "Noah surrounded by guests watching his sleight of hand", caption: "In the middle of it all." },
  { path: photo("audience-reaction-wide"), alt: "Guests watching a magic performance at an outdoor celebration", caption: "The conversation changes." },
  { path: photo("table-side-magic-reaction"), alt: "Guests gathered around a table as Noah performs magic", caption: "A front-row seat for everyone." },
  { path: photo("private-event-magic"), alt: "A smiling young guest holding playing cards at a private event", caption: "Part of the impossible." },
  { path: "/media/optimized/main-picture.webp", alt: "Noah Yahney practicing sleight of hand in a blue blazer", caption: "Behind the moments." },
  { path: photo("corporate-event-performance"), alt: "Noah wearing a blindfold during a mentalism performance", caption: "A different kind of perspective." },
  { path: photo("crowd-interaction-magic"), alt: "Noah entertaining guests at an outdoor gathering", caption: "Wherever people come together." },
  { path: photo("close-up-sleight-of-hand"), alt: "Guests enjoying Noah's close-up magic around a dinner table", caption: "Dinner comes with a story." },
  { path: photo("close-up-performance-reaction"), alt: "Noah performing for guests at an indoor celebration", caption: "An evening remembered." },
];

export type Photo = {
  src: string;
  alt: string;
  focus?: string;
};

export type Film = Photo & {
  title: string;
  file: "sizzle-reel" | "halloween";
  portraitPoster?: string;
};

function photo(file: string, alt: string, focus?: string): Photo {
  return { src: `/portfolio/${file}.webp`, alt, focus };
}

export const photos = {
  mindReading: {
    src: "/media/noah-yahney-mind-reading-performance.jpg",
    alt: "Noah holding a guest’s wrist as friends watch a mind reading performance",
  },
  galaLaughter: photo("gala-laughter", "A guest laughing with Noah at a candlelit table during a black-tie gala", "66% 35%"),
  laughter: {
    src: "/media/noah-yahney-adult-event-close-up-magic.jpg",
    alt: "Noah Yahney laughing with guests during an evening reception",
  },
  hands: photo("in-their-hands", "Guests watch as Noah performs in a man’s open hands", "68% 45%"),
  portrait: photo("noah", "Noah Yahney smiling beside a lamp at a black-tie gala", "54% 28%"),
  reception: photo("gala", "Noah performing as guests mingle at a black-tie reception"),
  draw: photo("the-draw", "Two guests choosing a card at a black-tie gala", "42% 50%"),
  friendsLaughing: photo("friends-laughing", "Noah sharing a laugh with guests at an evening reception"),
  surprise: {
    src: "/media/noah-yahney-performance-room-reaction.jpg",
    alt: "A guest reacts in surprise as Noah performs in her open hand",
  },
  cocktail: {
    src: "/media/noah-yahney-guest-interaction-magic.jpg",
    alt: "Noah revealing a card to a group gathered around a cocktail table",
  },
  applause: {
    src: "/media/noah-yahney-event-guest-reaction.jpg",
    alt: "Friends laughing in surprise around a white cocktail table",
  },
  dad: photo("dads-reaction", "A dad grins with both hands over his heart as Noah points to him and the family laughs", "58% 38%"),
  table: photo("the-ace", "A guest laughing as she holds up a playing card at a cocktail table"),
  lights: photo("string-lights", "Guests gathered under strings of warm lights in a timber hall"),
} satisfies Record<string, Photo>;

export const reel: Film = {
  title: "Magic of Noah Sizzle Reel",
  file: "sizzle-reel",
  src: "/portfolio/reel-ending.png",
  alt: "Noah Yahney Magic & Mentalism logo at the end of the reel",
};

export const halloween: Film = {
  title: "Halloween Magic",
  file: "halloween",
  src: "/portfolio/halloween.jpg",
  portraitPoster: "/portfolio/halloween-reaction.jpg",
  alt: "Guests in costume watch Noah perform at a Halloween party",
};

export const preview: Photo[] = [
  photos.hands, photos.surprise, photos.draw,
  photos.friendsLaughing, photos.applause, photos.galaLaughter,
];

export const gallery: (Photo | Film)[] = [
  photos.laughter,
  photos.mindReading,
  photos.draw,
  reel,
  photos.dad,

  photos.surprise,
  photos.galaLaughter,
  photos.hands,
  photos.applause,
  photos.reception,

  photos.table,
  photo("purple-lights", "A guest covers his mouth in surprise as Noah performs under string lights"),
  photo("across-the-room", "Noah holds a card between his hands for a group of men in suits"),
  photo("high-five", "A smiling guest in a blue dress reaches up to high-five Noah", "60% 20%"),
  photos.friendsLaughing,

  photo("under-the-tent", "A guest looks up in surprise as Noah performs beside a white party tent"),
  photo("lawn-party", "Two guests reach across a garden table to join Noah in a trick"),
  photo("pick-a-card", "A smiling guest draws a card from a fan of red playing cards"),
  halloween,
  photos.cocktail,

  photo("reveal", "Guests applauding Noah around a dinner table"),
  photos.portrait,
];

export type Redesign = {
  /** Screenshot name in /public/redesigns. */
  id: string;
  name: string;
  line: string;
  url: string;
};

/** Only redesigns that are already open to anyone with the link belong here. */
export const redesigns: Redesign[] = [
  {
    id: "rogan",
    name: "Joe Rogan",
    line: "Every ember is a recording of the show. Touch one and it plays.",
    url: "https://podcast-by-night.vercel.app",
  },
  {
    id: "nadc",
    name: "NADC Burger",
    line: "The burger comes apart as you scroll. There’s a skateboarding game, too.",
    url: "https://nadc-redesign.vercel.app",
  },
  {
    id: "dude",
    name: "Dude Perfect",
    line: "The whole page is an 856-foot trick shot. You’re the ball.",
    url: "https://856ft.vercel.app",
  },
  {
    id: "dunton",
    name: "Dunton Hot Springs",
    line: "A ghost town in Colorado, with its lights coming back on.",
    url: "https://dunton-redesign.vercel.app",
  },
  {
    id: "sushi",
    name: "Sushi by Scratch",
    line: "Ten seats in downtown Austin. A dark room, one piece at a time.",
    url: "https://sushi-redesign.vercel.app",
  },
  {
    id: "turtlebox",
    name: "Turtlebox",
    line: "Tell it how many people are listening and it finds your speaker.",
    url: "https://speaker-redesign.vercel.app",
  },
  {
    id: "killtony",
    name: "Kill Tony",
    line: "Drop your name in the bucket. You get sixty seconds.",
    url: "https://kt-redesign.vercel.app",
  },
  {
    id: "chandler",
    name: "Matt Chandler",
    line: "His name fills the sky, then tucks itself away as you scroll.",
    url: "https://matt-chandler-redesign.vercel.app",
  },
];

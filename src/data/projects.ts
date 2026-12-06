export type ProjectKind = "game" | "web-app" | "software";
export type ProjectStatus = "live" | "in-the-works";

export interface Project {
  /** Stable identifier (also the anchor id on the wall). */
  slug: string;
  title: string;
  /** Small print under the title, e.g. "working title". */
  subtitle?: string;
  kind: ProjectKind;
  status: ProjectStatus;
  /** One punchy line, rendered in marker. */
  tagline: string;
  description: string;
  /** Three or four short facts, rendered as a list. */
  highlights: string[];
  /** Poster colour. */
  accent: "purple" | "yellow" | "pink" | "cyan";
  /** Public link. Omit until the project has a public page. */
  url?: string;
  image?: {
    src: string;
    width: number;
    height: number;
    alt: string;
    caption?: string;
  };
}

/**
 * Everything on "the wall". Order here is the order on the page.
 * Add a new piece by appending an entry; nothing else needs to change.
 */
export const projects: Project[] = [
  {
    slug: "pawpath",
    title: "PawPath",
    kind: "web-app",
    status: "live",
    tagline: "Hot asphalt? Not on our watch.",
    description:
      "A free map for planning today's dog walk: which paths are kind to paws right now, where it's shady, where your dog may run off-leash, and where to find water, bins and bag dispensers. Then it plans the walk around all of it.",
    highlights: [
      "Paw temperature, path by path, live",
      "Route planner that prefers shade and cool surfaces",
      "No account, no app store, nothing tracked",
      "Covers the Netherlands and Germany",
    ],
    accent: "cyan",
    url: "https://pawpath.unrulent.com",
  },
  {
    slug: "data-tycoon",
    title: "Data Tycoon",
    kind: "game",
    status: "in-the-works",
    tagline: "Your data. Our empire.",
    description:
      "An endless data-empire tycoon. Found businesses, harvest user data, refine it into profiles and sell them to advertisers, insurers, politicians, or people who don't ask questions. Play clean or play dirty while governments, the press, activists and hackers push back.",
    highlights: [
      "No win, no lose: the empire grows forever",
      "Shared world with a public player marketplace",
      "Built in Godot for PC, Mac, iOS, Android and the browser",
    ],
    accent: "yellow",
    image: {
      src: "/projects/data-tycoon-gameplay.gif",
      width: 960,
      height: 858,
      alt: "Data Tycoon prototype: setting up a data-broker company, collecting data, building a buyer profile and fielding marketplace offers.",
      caption: "Early prototype capture",
    },
  },
  {
    slug: "cult-game",
    title: "The Cult Game",
    subtitle: "Working title. Real name drops soon.",
    kind: "game",
    status: "in-the-works",
    tagline: "Start in a garage. End up on the news.",
    description:
      "A darkly funny management sim. You begin as a nobody with a big idea and a rented garage and grow a modern-day movement into a compound, a media empire, or a smoking crater of scandal. It satirises the playbook, not the faith.",
    highlights: [
      "A living, animated town full of named followers",
      "Journalists, ex-members, regulators and the tax office as rivals",
      "Endless career with milestones and setbacks",
      "Touch-first, built for phones",
    ],
    accent: "pink",
  },
  {
    slug: "icandobetter",
    title: "iCanDoBetter",
    kind: "game",
    status: "in-the-works",
    tagline: "Think you could run the country? Prove it.",
    description:
      "A single-player political simulation. Found your own party, react to real-world events as they happen, and find out whether you really could do better: elections, coalitions, laws, budgets and a simulated country, all running on live data and a real-time clock.",
    highlights: [
      "Germany, Austria, the Netherlands, the UK and Hungary playable",
      "Four different electoral systems",
      "Coalitions or single-party governments",
    ],
    accent: "purple",
  },
];

export const kindLabel: Record<ProjectKind, string> = {
  game: "Game",
  "web-app": "Web app",
  software: "Custom software",
};

export const statusLabel: Record<ProjectStatus, string> = {
  live: "Live",
  "in-the-works": "In the works",
};

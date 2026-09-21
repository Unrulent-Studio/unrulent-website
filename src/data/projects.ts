export type ProjectStatus = "in-development" | "live";

export interface Project {
  /** Stable identifier, also used as the future detail-page slug. */
  slug: string;
  title: string;
  /** One-line description shown on the portfolio teaser card. */
  description: string;
  status: ProjectStatus;
  /**
   * Outbound link (itch.io page, app store, etc). Omit while the project
   * has no public page yet — the homepage renders a link-free teaser card
   * whenever this is unset.
   */
  url?: string;
  /** Optional gameplay/product capture shown on the portfolio card. */
  image?: {
    src: string;
    width: number;
    height: number;
    alt: string;
  };
}

export const projects: Project[] = [
  {
    slug: "data-tycoon",
    title: "Data Tycoon",
    description:
      "A satirical idle game about running a (fictional) data-broker business: acquire businesses, collect data fragments, assemble sellable profiles, and field marketplace offers — all while managing the heat you build up and the audits that follow. Core loop is playable end to end; still in early development with no public page yet.",
    status: "in-development",
    image: {
      src: "/data-tycoon-gameplay.gif",
      width: 960,
      height: 858,
      alt: "Data Tycoon gameplay loop: setting up a data-broker company, collecting data, building a buyer profile, fielding marketplace offers, and an audit consequence after high heat.",
    },
    // No `url` yet — the itch.io page isn't live (UNR-11). Once it publishes,
    // add `url: "https://..."` here; no other change is needed.
  },
];

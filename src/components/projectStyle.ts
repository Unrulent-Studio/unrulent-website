import type { ProjectAccent } from "@/lib/projects";

export const accents: Record<
  ProjectAccent,
  { band: string; text: string; ink: string; hex: string }
> = {
  purple: {
    band: "bg-purp",
    text: "text-chalk",
    ink: "text-purp-deep",
    hex: "#a100ff",
  },
  yellow: {
    band: "bg-gold",
    text: "text-ink",
    ink: "text-[#8a6d00]",
    hex: "#ffd600",
  },
  pink: {
    band: "bg-hot",
    text: "text-ink",
    ink: "text-[#b0105a]",
    hex: "#ff2e88",
  },
  cyan: {
    band: "bg-ice",
    text: "text-ink",
    ink: "text-[#00788c]",
    hex: "#22e1ff",
  },
};

import Image from "next/image";
import { kindLabel, statusLabel, type Project } from "@/data/projects";
import { tornEdges } from "@/lib/rough";

const accents: Record<
  Project["accent"],
  { band: string; text: string; ink: string }
> = {
  purple: { band: "bg-purp", text: "text-chalk", ink: "text-purp-deep" },
  yellow: { band: "bg-gold", text: "text-ink", ink: "text-[#8a6d00]" },
  pink: { band: "bg-hot", text: "text-ink", ink: "text-[#b0105a]" },
  cyan: { band: "bg-ice", text: "text-ink", ink: "text-[#00788c]" },
};

const tilts = ["-1.6deg", "1.2deg", "-0.8deg", "1.8deg", "-1.2deg"];

export function ProjectPoster({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const a = accents[project.accent];
  const live = project.status === "live";
  return (
    <article
      id={project.slug}
      className="group relative transition-transform duration-300 hover:z-10 hover:rotate-0! hover:scale-[1.02]"
      style={{ rotate: tilts[index % tilts.length] }}
    >
      <div className="tape relative drop-shadow-[0_18px_22px_rgb(0_0_0/0.6)]">
        <div
          className="paper flex h-full flex-col"
          style={{ clipPath: tornEdges(index + 11) }}
        >
          <header className={`relative px-6 pt-8 pb-6 ${a.band} ${a.text}`}>
            <div className="flex flex-wrap items-center gap-2">
              <span className="poster rounded bg-ink px-2 py-0.5 text-sm tracking-wider text-chalk">
                {kindLabel[project.kind]}
              </span>
              <span className="poster text-sm opacity-70">
                #{String(index + 1).padStart(2, "0")}
              </span>
            </div>
            <h3 className="poster mt-3 text-5xl sm:text-6xl">
              {project.title}
            </h3>
            {project.subtitle && (
              <p className="mt-2 text-sm font-medium opacity-80">
                {project.subtitle}
              </p>
            )}
            <span
              className={`poster absolute top-6 right-5 rotate-12 rounded-md border-4 px-2 py-0.5 text-lg tracking-widest ${
                live
                  ? "border-[#0f8a3c] bg-chalk/80 text-[#0f8a3c]"
                  : "border-ink/80 text-ink/80 mix-blend-multiply"
              }`}
            >
              {statusLabel[project.status]}
            </span>
          </header>

          <div className="flex flex-1 flex-col gap-4 px-6 pt-5 pb-9">
            {project.image && (
              <figure className="-rotate-1 border-4 border-chalk bg-ink shadow-lg">
                <Image
                  src={project.image.src}
                  alt={project.image.alt}
                  width={project.image.width}
                  height={project.image.height}
                  unoptimized
                  className="h-auto w-full"
                />
                {project.image.caption && (
                  <figcaption className="tag bg-chalk px-2 pt-1 text-xs text-ink/70">
                    {project.image.caption}
                  </figcaption>
                )}
              </figure>
            )}
            <p className={`tag text-2xl leading-tight ${a.ink}`}>
              {project.tagline}
            </p>
            <p className="text-base leading-7 text-ink/85">
              {project.description}
            </p>
            <ul className="flex flex-col gap-1.5 text-sm font-medium text-ink/90">
              {project.highlights.map((h) => (
                <li key={h} className="flex gap-2">
                  <span className={`${a.ink}`} aria-hidden>
                    ✱
                  </span>
                  {h}
                </li>
              ))}
            </ul>
            <div className="mt-auto pt-3">
              {project.url ? (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener"
                  className="poster inline-flex items-center gap-2 bg-ink px-4 py-2 text-lg text-chalk transition-colors hover:bg-purp"
                >
                  Check it out <span aria-hidden>↗</span>
                </a>
              ) : (
                <span className="tag text-base text-ink/60">
                  Coming soon to a wall near you.
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

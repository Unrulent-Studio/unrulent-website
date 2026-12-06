import Image from "next/image";
import Link from "next/link";
import { kindLabel, type Project } from "@/lib/projects";
import { tornEdges } from "@/lib/rough";
import { accents } from "./projectStyle";
import { StatusStamp } from "./StatusStamp";

const tilts = ["-1.6deg", "1.2deg", "-0.8deg", "1.8deg", "-1.2deg"];

export function ProjectPoster({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const a = accents[project.accent];
  const href = `/work/${project.slug}`;
  const cover = project.media?.cover;
  const hasVideo = !!project.media?.video;
  return (
    <article
      id={project.slug}
      className="group relative transition-transform duration-300 hover:z-10 hover:scale-[1.02] hover:rotate-0!"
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
            <h3 className="poster mt-3 pr-24 text-5xl sm:text-6xl">
              <Link href={href} className="after:absolute after:inset-0">
                {project.title}
              </Link>
            </h3>
            {project.subtitle && (
              <p className="mt-2 text-sm font-medium opacity-80">
                {project.subtitle}
              </p>
            )}
            <StatusStamp
              status={project.status}
              className="absolute top-6 right-5"
            />
          </header>

          <div className="flex flex-1 flex-col gap-4 px-6 pt-5 pb-9">
            {cover && (
              <Link
                href={href}
                tabIndex={-1}
                className="relative block -rotate-1 border-4 border-chalk bg-ink shadow-lg"
              >
                <Image
                  src={cover.src}
                  alt={cover.alt}
                  width={cover.width}
                  height={cover.height}
                  unoptimized
                  className="h-auto w-full"
                />
                {hasVideo && (
                  <span className="poster absolute bottom-3 left-3 inline-flex items-center gap-2 bg-gold px-3 py-1 text-ink shadow-[3px_3px_0_#000]">
                    <span aria-hidden>▶</span> Watch the trailer
                  </span>
                )}
              </Link>
            )}
            <p className={`tag text-2xl leading-tight ${a.ink}`}>
              {project.tagline}
            </p>
            <p className="text-base leading-7 text-ink/85">{project.summary}</p>
            <ul className="flex flex-col gap-1.5 text-sm font-medium text-ink/90">
              {project.highlights.map((h) => (
                <li key={h} className="flex gap-2">
                  <span className={a.ink} aria-hidden>
                    ✱
                  </span>
                  {h}
                </li>
              ))}
            </ul>
            <div className="relative z-10 mt-auto flex flex-wrap items-center gap-3 pt-3">
              <Link
                href={href}
                className="poster inline-flex items-center gap-2 bg-ink px-4 py-2 text-lg text-chalk transition-colors hover:bg-purp"
              >
                The full story <span aria-hidden>→</span>
              </Link>
              {project.url && (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener"
                  className="poster inline-flex items-center gap-2 border-2 border-ink px-3 py-1.5 text-lg text-ink transition-colors hover:bg-ink hover:text-chalk"
                >
                  {project.kind === "game" ? "Play it" : "Open it"}{" "}
                  <span aria-hidden>↗</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

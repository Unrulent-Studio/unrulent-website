import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Drips } from "@/components/Drips";
import { accents } from "@/components/projectStyle";
import { StatusStamp } from "@/components/StatusStamp";
import { site } from "@/content/site";
import { getProject, getProjects, kindLabel } from "@/lib/projects";
import { tornEdges } from "@/lib/rough";

export const dynamicParams = false;

export function generateStaticParams() {
  return getProjects().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(
  props: PageProps<"/work/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const project = getProject(slug);
  if (!project) return {};
  const title = `${project.title} — ${project.tagline} | UNRULENT`;
  const image = project.media?.cover ?? project.media?.gallery?.[0];
  const images = image
    ? [
        {
          url: image.src,
          width: image.width,
          height: image.height,
          alt: image.alt,
        },
      ]
    : [{ url: "/og-image.png", width: 1200, height: 630, alt: "UNRULENT" }];
  return {
    title,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      title,
      description: project.summary,
      type: "website",
      url: `/work/${project.slug}`,
      siteName: site.name,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: project.summary,
      images,
    },
  };
}

export default async function ProjectPage(props: PageProps<"/work/[slug]">) {
  const { slug } = await props.params;
  const project = getProject(slug);
  if (!project) notFound();

  const all = getProjects();
  const index = all.findIndex((p) => p.slug === project.slug);
  const next = all[(index + 1) % all.length];
  const a = accents[project.accent];
  const video = project.media?.video;
  const cover = project.media?.cover;
  const gallery = project.media?.gallery ?? [];
  const portraitVideo = video && video.height > video.width;

  return (
    <article>
      {/* ---- hero ---- */}
      <section className="wall relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 pt-10 pb-24 sm:px-6 sm:pt-14">
          <Link
            href="/#work"
            className="tag text-lg text-chalk/60 transition-colors hover:text-gold"
          >
            ← Back to the wall
          </Link>

          <div
            className={`mt-10 grid items-center gap-14 ${video || cover ? "lg:grid-cols-[1.1fr_1fr]" : ""}`}
          >
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <span className={`sticker -rotate-2 ${a.band} ${a.text}`}>
                  {kindLabel[project.kind]}
                </span>
                <StatusStamp
                  status={project.status}
                  onDark
                  className="rotate-3!"
                />
              </div>
              <h1 className="relative mt-8 inline-block">
                <span
                  className="poster block text-7xl sm:text-8xl lg:text-9xl"
                  style={{
                    textShadow: `0 0 28px ${a.hex}99, 4px 4px 0 #0d0a10`,
                  }}
                >
                  {project.title}
                </span>
                <Drips
                  color={a.hex}
                  seed={project.order * 7}
                  count={8}
                  maxLength={55}
                />
              </h1>
              {project.subtitle && (
                <p className="mt-16 text-chalk/60">{project.subtitle}</p>
              )}
              <p
                className={`tag text-3xl leading-tight sm:text-4xl ${project.subtitle ? "mt-3" : "mt-16"}`}
                style={{ color: a.hex }}
              >
                {project.tagline}
              </p>
              <p className="mt-6 max-w-xl text-lg leading-8 text-chalk/80">
                {project.summary}
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                {project.url ? (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener"
                    className="btn-spray"
                  >
                    {project.kind === "game" ? "Play it" : "Open it"}{" "}
                    <span aria-hidden>↗</span>
                  </a>
                ) : (
                  <span className="sticker rotate-1 bg-ink/70 text-gold">
                    Coming soon to a wall near you
                  </span>
                )}
                {project.links?.map((l) => (
                  <a
                    key={l.url}
                    href={l.url}
                    target="_blank"
                    rel="noopener"
                    className="btn-ghost"
                  >
                    {l.label} <span aria-hidden>↗</span>
                  </a>
                ))}
              </div>
            </div>

            {video ? (
              <div
                className={`justify-self-center ${portraitVideo ? "w-full max-w-sm" : "w-full"}`}
              >
                <div
                  className={`rotate-2 border-[10px] border-ink bg-ink shadow-[0_30px_60px_rgb(0_0_0/0.7)] ${portraitVideo ? "rounded-[2.2rem]" : "rounded-xl"}`}
                  style={{
                    boxShadow: `0 0 0 3px ${a.hex}, 0 30px 60px rgb(0 0 0 / 0.7)`,
                  }}
                >
                  <video
                    src={video.src}
                    poster={video.poster}
                    width={video.width}
                    height={video.height}
                    title={video.title}
                    aria-label={video.title}
                    controls
                    muted
                    autoPlay
                    loop
                    playsInline
                    preload="metadata"
                    className={`h-auto w-full ${portraitVideo ? "rounded-[1.6rem]" : "rounded-md"}`}
                  />
                </div>
                <p className="tag mt-5 text-center text-chalk/50">
                  Sound&apos;s off. Hit the speaker to turn it up.
                </p>
              </div>
            ) : cover ? (
              <figure className="-rotate-2 border-[10px] border-chalk bg-chalk shadow-[0_30px_60px_rgb(0_0_0/0.7)]">
                <Image
                  src={cover.src}
                  alt={cover.alt}
                  width={cover.width}
                  height={cover.height}
                  unoptimized
                  priority
                  className="h-auto w-full"
                />
              </figure>
            ) : null}
          </div>
        </div>
      </section>

      {/* ---- story ---- */}
      <section className="asphalt py-24 sm:py-32">
        <div className="mx-auto grid max-w-7xl gap-14 px-4 sm:px-6 lg:grid-cols-[1.4fr_1fr]">
          <div
            className="drop-shadow-[0_18px_22px_rgb(0_0_0/0.6)]"
            style={{ rotate: "-0.6deg" }}
          >
            <div
              className="paper px-7 py-10 sm:px-12 sm:py-14"
              style={{ clipPath: tornEdges(project.order + 70, 1, 22) }}
            >
              <p className={`tag text-2xl ${a.ink}`}>The story</p>
              <div className="mt-6 flex flex-col gap-5 text-lg leading-8 text-ink/85">
                {project.body.map((para) => (
                  <p key={para.slice(0, 32)}>{para}</p>
                ))}
              </div>
            </div>
          </div>

          <aside className="flex flex-col gap-10">
            <div>
              <h2 className="poster text-4xl">What&apos;s in it</h2>
              <ul className="mt-5 flex flex-col gap-3 text-lg">
                {project.highlights.map((h) => (
                  <li key={h} className="flex gap-3">
                    <span style={{ color: a.hex }} aria-hidden>
                      ✱
                    </span>
                    <span className="text-chalk/85">{h}</span>
                  </li>
                ))}
              </ul>
            </div>
            {project.platforms && project.platforms.length > 0 && (
              <div>
                <h2 className="poster text-4xl">Runs on</h2>
                <ul className="mt-5 flex flex-wrap gap-3">
                  {project.platforms.map((p, i) => (
                    <li
                      key={p}
                      className="sticker bg-ink text-sm text-chalk"
                      style={{ rotate: `${i % 2 ? 2 : -2}deg` }}
                    >
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>
      </section>

      {/* ---- gallery ---- */}
      {gallery.length > 0 && (
        <section className="wall-dim py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <h2 className="poster text-5xl sm:text-6xl">Up close</h2>
            <div className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
              {gallery.map((img, i) => (
                <figure
                  key={img.src}
                  className="border-8 border-chalk bg-chalk shadow-[0_20px_40px_rgb(0_0_0/0.6)]"
                  style={{ rotate: `${[-1.5, 1, -0.5][i % 3]}deg` }}
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    width={img.width}
                    height={img.height}
                    unoptimized
                    className="h-auto w-full"
                  />
                  {img.caption && (
                    <figcaption className="tag px-1 pt-2 text-ink/70">
                      {img.caption}
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ---- next ---- */}
      <section className="wall relative py-24">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-4 sm:flex-row sm:items-center sm:px-6">
          {next && next.slug !== project.slug ? (
            <Link href={`/work/${next.slug}`} className="group">
              <span className="tag text-xl text-gold">Next on the wall</span>
              <span className="poster mt-1 block text-6xl transition-transform group-hover:-rotate-1 sm:text-7xl">
                {next.title}{" "}
                <span aria-hidden className="text-gold">
                  →
                </span>
              </span>
            </Link>
          ) : (
            <span />
          )}
          <Link href="/#contact" className="btn-spray">
            Want one like this?
          </Link>
        </div>
      </section>
    </article>
  );
}

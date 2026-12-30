import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { Ajv2020 } from "ajv/dist/2020.js";

/**
 * Projects live in content/projects/<slug>.json (one file per project) and
 * their artwork in public/projects/<slug>/. This module reads and validates
 * them at build time; an invalid file fails the build with a clear message.
 */

export type ProjectKind = "game" | "web-app" | "software" | "series";
export type ProjectStatus = "live" | "in-the-works";
export type ProjectAccent = "purple" | "yellow" | "pink" | "cyan";

export interface ProjectImage {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption?: string;
}

export interface ProjectVideo {
  src: string;
  poster?: string;
  width: number;
  height: number;
  title: string;
}

export interface Project {
  slug: string;
  order: number;
  title: string;
  subtitle?: string;
  kind: ProjectKind;
  status: ProjectStatus;
  accent: ProjectAccent;
  tagline: string;
  summary: string;
  body: string[];
  highlights: string[];
  platforms?: string[];
  url?: string;
  links?: { label: string; url: string }[];
  media?: {
    cover?: ProjectImage;
    video?: ProjectVideo;
    gallery?: ProjectImage[];
  };
}

export const kindLabel: Record<ProjectKind, string> = {
  game: "Game",
  "web-app": "Web app",
  software: "Custom software",
  series: "Cartoon series",
};

export const statusLabel: Record<ProjectStatus, string> = {
  live: "Live",
  "in-the-works": "In the works",
};

const ROOT = process.cwd();
export const CONTENT_DIR = path.join(ROOT, "content", "projects");
export const PUBLIC_DIR = path.join(ROOT, "public");

/** "cover.webp" -> "/projects/<slug>/cover.webp"; absolute paths and URLs are kept. */
function resolveMedia(slug: string, src: string) {
  if (src.startsWith("/") || src.startsWith("https://")) return src;
  return `/projects/${slug}/${src}`;
}

function resolveAll(project: Project): Project {
  const m = project.media;
  if (!m) return project;
  const r = (src: string) => resolveMedia(project.slug, src);
  return {
    ...project,
    media: {
      cover: m.cover && { ...m.cover, src: r(m.cover.src) },
      video: m.video && {
        ...m.video,
        src: r(m.video.src),
        poster: m.video.poster && r(m.video.poster),
      },
      gallery: m.gallery?.map((img) => ({ ...img, src: r(img.src) })),
    },
  };
}

/** Every local file a project points at, as public URLs. */
export function mediaPaths(project: Project): string[] {
  const m = project.media;
  if (!m) return [];
  return [
    m.cover?.src,
    m.video?.src,
    m.video?.poster,
    ...(m.gallery ?? []).map((g) => g.src),
  ].filter((s): s is string => !!s && s.startsWith("/"));
}

let cache: Project[] | undefined;

export function getProjects(): Project[] {
  if (cache) return cache;
  const schema = JSON.parse(
    readFileSync(path.join(CONTENT_DIR, "project.schema.json"), "utf8"),
  );
  const validate = new Ajv2020({ allErrors: true }).compile(schema);
  const files = readdirSync(CONTENT_DIR).filter(
    (f) => f.endsWith(".json") && f !== "project.schema.json",
  );

  const projects = files.map((file) => {
    const slug = file.replace(/\.json$/, "");
    const where = `content/projects/${file}`;
    if (!/^[a-z0-9-]+$/.test(slug)) {
      throw new Error(
        `${where}: file name must be lowercase a-z, 0-9 and dashes`,
      );
    }
    const data = JSON.parse(readFileSync(path.join(CONTENT_DIR, file), "utf8"));
    if (!validate(data)) {
      const why = validate.errors
        ?.map((e) => `${e.instancePath || "(root)"} ${e.message}`)
        .join("; ");
      throw new Error(`${where}: ${why}`);
    }
    const { $schema: _schema, ...fields } = data as Omit<Project, "slug"> & {
      $schema?: string;
    };
    void _schema;
    const project = resolveAll({ ...fields, slug });
    if (project.status === "live" && !project.url) {
      throw new Error(`${where}: live projects need a "url"`);
    }
    for (const p of mediaPaths(project)) {
      if (!existsSync(path.join(PUBLIC_DIR, p))) {
        throw new Error(`${where}: media file not found: public${p}`);
      }
    }
    return project;
  });

  cache = projects.sort(
    (a, b) => a.order - b.order || a.slug.localeCompare(b.slug),
  );
  return cache;
}

export function getProject(slug: string): Project | undefined {
  return getProjects().find((p) => p.slug === slug);
}

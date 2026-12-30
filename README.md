# unrulent-website

UNRULENT's studio site: the wall where every project goes up. Street-art look,
brick walls, a hero you can spray-paint on.

## Stack

- Next.js (App Router) with `output: "export"`: the whole site is static HTML/CSS/JS.
- Tailwind CSS v4. Fonts are self-hosted via Fontsource (Permanent Marker, Anton,
  Space Grotesk), so builds need no Google Fonts access.
- Served by nginx in a Docker image; deployed with Coolify via `docker-compose.yml`.

## Content

| What                            | Where                             |
| ------------------------------- | --------------------------------- |
| Projects (one JSON per project) | `content/projects/<slug>.json`    |
| Project artwork & trailers      | `public/projects/<slug>/`         |
| Contact & legal details, URL    | `src/content/site.ts`             |
| Privacy page                    | `src/app/privacy/page.tsx`        |
| Homepage sections & copy        | `src/app/page.tsx`                |
| Logo, textures                  | `public/brand`, `public/textures` |

### Adding a project

1. Create `content/projects/<slug>.json` (copy an existing one). The file
   name is the slug and the URL of its landing page: `/work/<slug>`.
   `"$schema": "./project.schema.json"` gives autocomplete and validation in
   VS Code and most editors.
2. Put its artwork in `public/projects/<slug>/` and reference files by name
   in `media` (`"src": "cover.webp"`):
   - `cover`: shown on the wall poster and used as the social preview image.
   - `video`: trailer on the landing page (`poster` = still frame).
   - `gallery`: screenshots shown on the landing page.
3. `order` sets the position on the wall. `status: "live"` needs a `url`.

The build (and `npm test`) validates every project file against
`content/projects/project.schema.json` and checks that every referenced
media file exists, so a typo fails loudly instead of shipping a broken page.

Keep trailers web-sized (e.g. 720p H.264, `-movflags +faststart`); the Data
Tycoon one is ~3 MB for 33 s.

## Development

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint
npm run typecheck
npm test           # project data checks
npm run build      # static export to ./out
```

CI runs format check, lint, typecheck, tests, the static build, and a Docker
image build + smoke test.

## Deployment (Coolify)

1. In Coolify: **New resource → Public/Private Repository → Build pack: Docker Compose**,
   pick this repo and branch `main`, compose file `docker-compose.yml`.
2. Set the domain on the `web` service (e.g. `https://unrulent.com`, and
   `https://www.unrulent.com` if wanted). Coolify's proxy handles TLS.
3. Deploy. Enable auto-deploy on push via the GitHub app/webhook.

The image is multi-stage: Node builds the static export, then only nginx and
the files ship (`/healthz` is the health endpoint). Run it locally with:

```bash
docker compose up --build   # then open the container on port 80
```

# unrulent-website

UNRULENT's studio site: the wall where every project goes up. Street-art look,
brick walls, a hero you can spray-paint on.

## Stack

- Next.js (App Router) with `output: "export"`: the whole site is static HTML/CSS/JS.
- Tailwind CSS v4. Fonts are self-hosted via Fontsource (Permanent Marker, Anton,
  Space Grotesk), so builds need no Google Fonts access.
- Served by nginx in a Docker image; deployed with Coolify via `docker-compose.yml`.

## Content

| What                             | Where                                                |
| -------------------------------- | ---------------------------------------------------- |
| Projects on the wall             | `src/data/projects.ts`                               |
| Contact email, site title, URL   | `src/data/site.ts`                                   |
| Page sections & copy             | `src/app/page.tsx`                                   |
| Logo, brick texture, project art | `public/brand`, `public/textures`, `public/projects` |

**Adding a project:** append an entry to `projects` in `src/data/projects.ts`
(put screenshots/GIFs in `public/projects/`). Order in the array is order on
the wall. `npm test` checks the data.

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

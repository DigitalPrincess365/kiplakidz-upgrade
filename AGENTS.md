<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Bald American Princess (what this app is)

A personal, editorial-style site in the repo's own stack (TanStack Start + React 19 + Tailwind v4):

- `/` — split-screen hero ("PRINCESS" outlined behind the muse; scrolling parts the portrait to reveal the two doors), manifesto, recent days, Atelier teaser.
- `/chronicle` — the photo diary. Seed posts live in `src/lib/chronicle.ts`; new posts are added from the page itself.
- `/atelier` — the dress-up game. The muse is SVG (`src/components/atelier/MuseFigure.tsx`) and every garment is a layered `<g>` in `src/components/atelier/garments.tsx` sharing the same 360 × 660 viewBox. Add a piece by drawing it in that space and registering it in `src/lib/wardrobe.ts`.
- `/reflection` — about page and guestbook.

All imagery is drawn as SVG (`src/components/art/MemoryArt.tsx`) — there are no photo assets and no image CDN.

## Base44 sandbox (dev)

- Start: `docker compose -f docker-compose.base44.yml up -d --build` — the site is served on host port **3000**.
- The `web` service runs `bun install --frozen-lockfile` and then `bun run dev --host 0.0.0.0 --port 3000` from the bind-mounted checkout, so source edits hot-reload. Dependencies live in the `node_modules` volume, not the image.
- No database, no external services, and no secrets are needed to boot.
- Fonts are self-hosted from `public/fonts` (Bodoni Moda, Inter). Do not re-add a Google Fonts `<link>`; the sandbox may not reach it.
- User-generated content (posts, guestbook notes) is stored in the browser's localStorage under `radiant:chronicle:v1` and `radiant:notes:v1`. There is no server-side persistence.
- Checks, run inside the container:
  - `docker compose -f docker-compose.base44.yml exec -T web sh -c "bunx tsc --noEmit"`
  - `docker compose -f docker-compose.base44.yml exec -T web sh -c "bun run lint"`
- The previous KIPLA WordPress theme preview (`public/kipla-preview/`, `kipla-theme/`) is no longer routed by any page.

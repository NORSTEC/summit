# NORSTEC Summit

The Next.js website for NORSTEC Summit. The application lives directly in the repository root.

## Local development

```sh
npm ci
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000. Configure the contact form using the variables listed in `.env.example`.

## Checks

```sh
npm run lint
npx next typegen
npx tsc --noEmit
npm run build
```

## Deployment

Use the repository root as the project root. In Vercel, remove the previous `summit` Root Directory setting when deploying this layout. Build with `npm run build`.

## Content and navigation

- Page content and menu labels: `content/summit.ts`.
- Page routes: `app/(site)/`.
- Shared desktop and mobile navigation: `components/menu/`.
- Theme and shared styles: `app/globals.css`.
- The rotating drawing of Sluppen Arena behind the hero: `components/arena/`. It shows the outside, with the searchlights switched off, until `INSIDE_FROM` in `config/summit.ts`, then the inside with the searchlights on. Add `?v=outside` or `?v=inside` to the address to preview either one.

On desktop, menu links land at `#page-content`. A compact glass navigation appears after the large menu scrolls out of view. The active page is marked in green with the NORSTEC star.

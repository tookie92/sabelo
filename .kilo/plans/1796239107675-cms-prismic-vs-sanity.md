# CMS for Sabelo (Prismic vs Sanity)

## Context

- Next.js 16.5 + React 19 app in `C:\Users\asus\Desktop\frontend\sabelo`.
- No shop yet: collections and pieces are static data in `lib/collections.ts`.
- Planned deployment: Vercel. Email planned later with Resend.
- Goal: let non-devs edit collections/pieces without touching code, with minimal setup.

## Recommendation

Use **Prismic** for this stage.

- Content model maps cleanly to the current `Collection` / `Look` shape (slug, name, index, tagline, description, cover/hero image/hero video, looks with images + price + sold out).
- Simpler editing workflow and lower setup cost for a small, page-centric site.
- Sanity is a strong alternative if richer modelling (references, custom document types, complex relations, multi-editor workflows) is needed later; it adds more complexity and a heavier learning curve for this scope.

## Decisions / Assumptions

- Images: CMS metadata stores asset references. Serving images should go through Next's remote patterns or the CMS CDN domain in `next.config.ts` `images.remotePatterns`.
- Video: keep hosted file in public storage (e.g. `public/sabelo/warmvideo.mp4` or Vercel/CMS asset) and store its URL/asset ref; don't embed raw video in CMS if size is large.
- Keep existing UI/components (`CollectionHero`, `CollectionDetail`, `CollectionViewer`, `Archive`) and swap the data source, not the rendering.

## Plan

1. Decide final content model
   - Collection document: slug (route key), name, index, tagline, description, cover image, hero image (optional), hero video (optional), looks (repeatable).
   - Look document/repeater: name, images (repeatable, first is thumbnail), price label (optional), sold out (boolean).
   - Keep legacy fields (`tagline`, `description`) and confirm which one is authoritative for hero (current behavior: description used in hero bottom-left, tagline unused).

2. Install and configure Prismic
   - Add `@prismicio/client` (and `@prismic/next` if needed for route/preview).
   - Create a Prismic project, define custom types for Collection and Look.
   - Add env vars for repo route/starter URL and access token (server-only).
   - Update `next.config.ts` `images.remotePatterns` for the CMS image host if fetching images externally.

3. Replace static data source
   - Introduce `lib/collections.ts` loader (or new module) that fetches published collections from Prismic and maps to existing `Collection` type.
   - Preserve `getCollection(slug)` API and `generateStaticParams` in `app/collection/[slug]/page.tsx`.
   - Keep `COLLECTIONS` export shape used by `Archive.tsx` and `CollectionDetail.tsx`; avoid changing UI props.

4. Preview / draft mode
   - Enable preview route and link it from Prismic editor.
   - Ensure dynamic rendering for drafts while static pages remain for published content (match current cache settings: `cacheComponents` / partial prefetching).
   - Handle not-found when slug missing (already `notFound()`).

5. Images and media
   - Upload images in Prismic; map to `next/image` `src` with correct alt text.
   - Verify remote image domain config; keep local fallbacks if needed.
   - Confirm hero video source is publicly accessible and CORS/embedding works.

6. Validation
   - `npm run build` succeeds; `/collection`, `/collection/be-free`, `/collection/warm-portals` generate.
   - Add/verify: create collection in Prismic → appears on `/collection` and detail page; edit description/hero; draft preview updates.
   - Confirm no duplicate keys in viewer grid and no missing hero assets (e.g. `/sabelo/be_free.png`, `/sabelo/warmvideo.mp4`).
   - Run `npx tsc --noEmit` and ESLint on touched files.

7. Rollout
   - Ship behind no extra flag if data is fully CMS-driven; otherwise keep a static fallback for a transition window.
   - Document env vars and how editors publish/preview.

## Risks / Notes

- Prismic vs Sanity choice should be confirmed before creating schemas; switching later means re-mapping content.
- If the team expects rich relations/author roles later, re-evaluate Sanity early.
- Keep a rollback path: commit the current static data so content can revert if CMS migration fails.

## Out of Scope (for now)

- Actual shopping/checkout/stock logic.
- Resend integration (email) — separate workstream.
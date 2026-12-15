# Prismic (Sabelo)

## Environment

- `PRISMIC_REPOSITORY_NAME` — Prismic repo name (e.g. `sabelo`).
- `PRISMIC_ACCESS_TOKEN` — optional, only needed for preview/private repos.
- `LIB_COLLECTIONS_FALLBACK=static` — forces using the bundled static data (seed/rollback) instead of Prismic.

Omitting `PRISMIC_REPOSITORY_NAME` or setting `LIB_COLLECTIONS_FALLBACK=static` falls back to the static data in `lib/collections.ts`.

## Content model

Custom type `collection` (repeatable):

- `slug` (UID / key)
- `name` (Plain text, required)
- `index` (Plain text, e.g. "01")
- `tagline` (Plain text, optional)
- `description` (Long text / Rich text, required)
- `cover` (Image, required)
- `hero_image` (Image, optional)
- `hero_video` (Link/URL, optional — points to an MP4)
- `looks` (Repeatable group):
  - `id` or `key` (text; used as the React key)
  - `name` (Plain text, required)
  - `images` (Repeatable Image; first image is the thumbnail)
  - `price_label` (Plain text, optional)
  - `sold_out` (Boolean)

Mapping: `images[0]` is the thumbnail, `hero_image ?? cover` is the hero image, `hero_video` renders the video hero, `sold_out` grayscales the thumbnail and shows "Sold out".

## Data flow

- `lib/prismic-collections.ts` — Prismic client + mapping Prismic docs → `Collection`/`Look`.
- `lib/collections.ts` — exports `COLLECTIONS` (static seed) and async `getCollections` / `getCollection` that use Prismic when enabled.
- `app/collection/[slug]/page.tsx` — calls `getCollections()` for `generateStaticParams` and `getCollection(slug)` for the page (async).

## Preview

Prismic preview isn't wired yet. To preview drafts later: add a preview route (e.g. `/api/preview`) using `@prismic/next`/client preview token and switch `getCollections` to `draft: true` with the token when present.

## Deployment (Vercel)

Add `PRISMIC_REPOSITORY_NAME` (+ `PRISMIC_ACCESS_TOKEN` if private) in Project → Settings → Environment Variables. Leave `LIB_COLLECTIONS_FALLBACK` unset to use Prismic; set it to `static` to pin the bundled data.
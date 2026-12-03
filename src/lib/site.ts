// One place for the site's canonical URL, used by `metadataBase`,
// `sitemap.ts` and `robots.ts` — all three need the same absolute origin.
// `SITE_URL` lets spec 10 point this at a custom domain later; until
// then, Vercel sets `VERCEL_PROJECT_PRODUCTION_URL` automatically on
// every deploy, so previews/production already get a real URL with no
// env var to set by hand. Falls back to localhost for `npm run dev`.
export const siteUrl = process.env.SITE_URL
  ? process.env.SITE_URL
  : process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000";

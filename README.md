# [Devesh Singh's Portfolio](https://devesh.is-a.dev/)

Portfolio content is fetched server-side from the portfolio API and cached with
Incremental Static Regeneration for five minutes. Deploy this app to a Next.js
runtime that supports ISR and route handlers; static export hosting is not
supported.

Set `REVALIDATION_SECRET` in the deployment environment to enable on-demand
cache invalidation. After updating the portfolio API, call
`https://<your-domain>/api/revalidate-cache?secret=<REVALIDATION_SECRET>` with
GET to invalidate the portfolio data and regenerate cached pages.
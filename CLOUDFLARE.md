# Cloudflare Workers deployment

Create a Worker named `sajawat-interior` and connect this repository. In Workers Builds use:

- Build command: `npx opennextjs-cloudflare build`
- Deploy command: `npx opennextjs-cloudflare deploy`
- Node.js: 22 or later

This demo has no configured public backend. Existing API calls fall back to
`127.0.0.1:8000`, which cannot reach a backend from visitors or Workers.
API-dependent content, dynamic detail pages, and contact submission need a
public backend and `NEXT_PUBLIC_API_URL` set at build time. The backend must
allow requests from the deployed domain. Do not use localhost for production.

Next.js image optimization requires the Cloudflare Images binding in
`wrangler.jsonc`. The default OpenNext configuration does not configure a
persistent incremental cache.

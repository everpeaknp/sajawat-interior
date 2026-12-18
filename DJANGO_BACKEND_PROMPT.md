# Build the Sajawat Interiors Django backend and connect the existing frontend

You are taking over an existing project with no previous conversation. Act as a senior Django and Next.js engineer. Implement the complete integration, run it locally, fix failures and demonstrate the result. Deliver working code, migrations, seed tools, tests and setup instructions. Preserve existing uncommitted changes. Keep the current Next.js frontend, URLs, responsive layouts, typography, interactions, accessibility, animations and Cloudflare Workers deployment. Do not publish or change live infrastructure.

## Start here, even if you only received this prompt

Sajawat Interiors is an interior design studio in Pokhara, Nepal. Visitors explore rooms, projects and styles, compare packages in Nepalese rupees, and request consultations or paid site visits. The studio confirms bookings manually. A payment schedule is informational. Do not add checkout. Use English copy, NPR and the Asia/Kathmandu time zone.

The frontend uses Node 24, npm, Next.js 16 App Router, React 19, TypeScript, Tailwind CSS 4, Framer Motion, Lenis and Three.js. The design uses DM Sans, white backgrounds, large interior photography and scroll animations. On Home and Services the 3D kitchen is the focus, with natural proportions and short text at the lower left. Navigation stays transparent through the entire hero, then becomes opaque. Preserve the existing cards, spacing and single divider per section.

**If you have the project folder or the Sajawat-Frontend.zip attachment**, open the folder containing `package.json` and `app/page.tsx`. Read this brief and inspect the source before editing. The ZIP contains the frontend, local assets, configuration and an optional `handoff/seed-catalog.json` snapshot. The snapshot includes real exported data, route templates and a file inventory. Inline content and computed media references still need to be collected from source. Environment values and private customer data are intentionally absent.

**If you have only this prompt**, start the standalone Django backend, Jazzmin editing experience, API, migrations and import commands. Use a configurable `--frontend-root` and `--catalog` so the owner can import the source later. Provide a field-by-field contract, typed Next.js client and integration files. Use the verified text and relationships below wherever applicable. Mark missing media as unresolved and leave incomplete content in draft. Never fabricate missing copy, files or successful integration tests. Explain which parts need the real frontend folder to finish.

## Frontend reference for a new engineer

- The app shell is in `app/layout.tsx`. Global navigation, footer, chat and scroll behavior live in `components/`. The logo is `/images/sajawat-logo.png`. The studio address is BP Marga, Pokhara, Nepal and the public email is hello@sajawatinterior.com. Leave WhatsApp configurable and hidden when empty.
- Home renders HeroSection, HeroTextSection, FeaturedProductsSection, TechnologySection, ProjectTimeline, CollectionSection and FooterSection in that order. Most are in `components/sections/`. The hero side images use `/images/hero-interior-{left,right}-{1,2}.png`. The rotating intro reads “A kitchen for two cooks.”, “A window seat for one.” and “A table for the whole family.” Featured projects come from design ideas tagged `featured`.
- TechnologySection is the room slideshow. Its four slides are Living room (“A seat by the window.”), Dining room (“At the table.”), Bedroom (“Morning light.”) and Kitchen (“Around the island.”). Resolve `/images/luxury-{room-id}.png` dynamically. Surface options have names, prices, images, notes and ordered colour swatches.
- The shared kitchen timeline in `components/services/project-timeline.tsx` has five steps. Initial consultation takes 1–2 days, Design concept 1–2 weeks, Final design 2–4 weeks and Implementation 4–12 weeks. Completion shows Handover. Home places it below the room slideshow and Services uses it as the hero.
- The Services page uses `/images/studio/site-visit.webp`. Visit steps are Before we arrive, In your space and After the visit. Payments are Initial deposit 30%, Design phase 40%, Material procurement 25% and Final payment 5%. The four packages are Basic, Standard, Premium and Luxury. Read price values and features from `lib/pricing-data.ts`.
- Service slugs under `/services/` are residential-interior, custom-design, space-planning, office-workspace, hospitality-cafe, retail-design, furniture-styling, art-selection and accessory-styling.
- There are 25 catalog rooms plus explicit page routes such as laundry-room. Combine the route and data inventories. Preserve `/rooms/{room}`, `/rooms/{room}/style/{slug}` and `/rooms/{room}/location/{slug}`. See `lib/rooms-data-custom.ts` and `components/rooms/*-styles.ts`. Scope style and location assignments to the correct room.
- The 15 design ideas have stable IDs used by `/design-ideas/{id}`. The gallery slides use IDs 1, 3 and 8. Preserve the custom display order and the separate `/design-ideas/style/{slug}` and `/design-ideas/location/{slug}` routes. Read `app/design-ideas/ideas-gallery.tsx` and `lib/design-ideas-data.ts`.
- About uses `app/about/studio-motion.tsx` and `app/about/team-gallery.tsx`. Keep each photo attached to its existing animation slot. The contact form supports Consultation and Site visit. Project choices are Residential interior, Office or workspace, Hospitality or café, and Furniture and styling. Staff stages are New, Contacted, Scheduled, Won and Closed.
- Current authentication and booking logic runs in Next.js server actions with local SQLite and Cloudflare D1 on Workers. Read `BOOKINGS.md` and `CLOUDFLARE.md` for the current setup. The desired system uses Django as the central CMS and backend.

## API contract to implement

Use `GET /api/v1/site/` for global content and `GET /api/v1/pages/?path=/services` for one page. Return a stable page key, path, SEO and an ordered array of sections. Each section must have a stable key, renderer type, order, typed fields and ordered items. Each media placement should resolve to an asset ID, absolute URL, kind, alt text, dimensions, focal point and optional poster. Identify items by stable keys rather than animation array offsets.

For example, a Home room showcase item must preserve the relationship between the title “At the table.”, the label “Dining room”, the destination `/rooms/dining-room` and the original file `/images/luxury-dining-room.png`. The frontend must receive the imported media URL. A staff member can change just that photo without changing other uses of the same original.

## What the site owner needs

I want to open Django admin, choose a page, choose a section, edit its content, preview it and publish it without writing code or rebuilding Next.js. Every displayed content image and video must come from Django-managed storage. The first import must reproduce the existing site with its actual content and assets. Do not invent sample projects, testimonials, team members, prices or generic placeholder text.

Build the backend in `backend/` with compatible pinned versions of Django, Django REST Framework, django-jazzmin and Pillow. Use PostgreSQL for production and provide an easy local setup. Use Django's storage API with local media in development and Cloudflare R2 or another S3-compatible storage backend in production. Keep the frontend deployable on Workers and document a separate Python hosting setup for Django.

## Make Jazzmin easy to use

Brand the dashboard “Sajawat Interiors”. Organize the Jazzmin sidebar around Pages, Shared Content, Media Library, Enquiries, Customers and Site Settings. Provide direct links to individual pages. Use readable titles and breadcrumbs, ordered section lists, inline editing of repeated items, image thumbnails, video previews, search, filters and a link to view the corresponding frontend page. Show editors where a shared asset or item is used before they replace it.

For example, editing the dining room slide should take the owner through **Pages → Home → Room showcase → Dining room**. Editing the site visit photo should take them through **Pages → Services → Site visits → Photo**. Keep service details, individual rooms and design ideas searchable by name. Editors should never need to edit raw JSON, HTML, CSS, source paths or database IDs.

Provide a development-only management command that creates username `admin` with password `admin123` through Django's password API. Require explicit local opt-in and DEBUG. Never reset an existing password on reruns. Refuse these credentials in production. Document secure production superuser creation. Keep secrets out of Git and public frontend variables.

## Map the real site before migrating it

Inspect every route in `app/`, its rendered component tree, metadata and data imports. Build a manifest linking each page URL to its ordered sections, items, editable fields, media slots and original source locations. Include dynamically generated pages and current slugs. Use the following as a starting map and fill in anything else the code renders.

| Admin page | Sections and editable content |
| --- | --- |
| Global | Site identity, logo, favicon, SEO defaults, navigation and mega menus, footer columns, social links, contact details, address, WhatsApp number and chat labels |
| Home | Hero photo composition, intro, Featured projects, scrolling room showcase with individual titles, links and images, 3D project timeline and Surface options |
| Services | 3D hero and timeline, Interior design and installation, room study, What we do cards, Site visits photo, steps, fees and button, Payment options, Pricing & packages |
| Service details | All current service routes, their heroes, descriptions, lists, images, galleries, related items and calls to action |
| About | Intro, studio panorama, section links, Our story and its images, mission, vision, approach, What Matters to Us and Meet the team gallery with each person's details and media |
| Rooms | Video hero and poster, Browse by room, styles, room details, galleries, filters, lightboxes, style and location pages, including all nested routes |
| Design ideas | Gallery, filters, mood boards, palettes, images, details, related designs and style and location pages |
| Pricing and Packages | Separate page introductions, reusable pricing records, NPR prices and ranges, features, labels, links, pricing notes and How It Works steps |
| Contact | Studio details, meeting and project options, form labels, help text, site visit estimate and confirmation content |
| Account pages | Registration, login and account page copy, labels, links and empty states. Preserve dashboard redirects and private account behavior |

Model pages and ordered section placements with stable keys, titles, slugs, visibility, publication state and SEO. Use typed content models, relationships and structured admin forms for section items. Support creating, duplicating, editing, hiding, reordering and removing supported sections and items with safe validation. Allow local overrides or detaching a shared item when appropriate. Use one source for services, packages, prices, visit fees and timeline stages shared across pages. Keep historical booking estimates unchanged. Validate payment percentages and prices.

Preserve the existing transparent-to-opaque navbar behavior, white 3D sections, centered kitchen and lower-left copy. Keep the procedural Three.js renderer in `components/services/kitchen-model.ts`. Expose stage titles, durations, material choices, image textures where applicable and supported display settings through admin. Map steps to stable animation states and handle missing or reordered items safely. Preserve reduced-motion and mobile behavior. Do not replace the 3D scene with a screenshot.

## Seed all existing content and media

1. Before replacing frontend data, create a repeatable export from the existing sources. Inspect `app/`, `components/`, `lib/*data*.ts`, `lib/consultation.ts`, room style files, galleries, menus, CSS background URLs, metadata and `public/`. Resolve imported objects, template strings, computed filenames, posters, responsive variants and remote URLs. Use a TypeScript exporter and rendered-route checks where helpful. Keep a reproducible seed snapshot outside the shipped frontend.
2. Account for all 78 current files in `public/`, including `/videos/hero-followup.mp4` and `/videos/rooms-hero.mp4`. Recount in case the repository changes. Include referenced external media such as Unsplash and Vercel Blob. Import unused media into the library as unassigned, without enabling unused sections. Never import secrets, private databases, build artifacts or customer records into public content.
3. Implement `python manage.py seed_frontend --dry-run` and `python manage.py seed_frontend`. Import dependencies in order, preserve original copy and ordering, map media to exact slots, deduplicate files by checksum and use stable source keys. Reruns must avoid duplicate records and preserve admin edits. Require an explicit option for overwriting seeded content.
4. Download permitted remote assets into managed storage at import time. Restrict sources to approved public hosts, validate redirects, file types and sizes, sanitize SVGs and report inaccessible assets by page and section. Preserve the originals until verified. Report counts for imported, reused, unassigned, skipped and missing items. Never silently substitute a different image.
5. Provide searchable media records with previews, alt text, titles, captions, focal points, dimensions, video posters and usage references. Support replacement, per-placement overrides and protected deletion. Serve versioned media URLs from Django or its managed media domain with correct content types and video seeking support.

## Connect Next.js and protect customer data

Expose versioned read APIs under `/api/v1/` for the site shell, pages by path, ordered sections and related catalog records. Provide paginated filters for large collections. Return published content only to anonymous visitors. Use typed Next.js data fetching, server-rendered content, dynamic route discovery, metadata and sitemap updates. Make new entries accessible without a frontend rebuild. Use authenticated preview and cache invalidation on publish with a bounded fallback cache lifetime. Document how Cloudflare caching is handled.

Replace hardcoded content and all content media references in the running frontend, including background images, navigation thumbnails, galleries, posters and social previews. Configure Next Image for the managed media origin. Optimized image URLs may proxy Django-managed originals. No runtime fallback to old frontend files, seed JSON or third-party hotlinks. Keep UI icon components and procedural graphics in code. Handle missing media, API downtime and empty sections gracefully.

Inspect the existing Next.js server actions, `lib/studio-db.ts`, `lib/customers.ts`, `lib/leads.ts` and the SQLite/D1 setup. Make Django the authoritative backend for accounts, consultations and staff workflows. Preserve guest booking, customer login, registration, logout, user-specific booking history, rate limits, status updates, private notes and follow-up dates. Link bookings only to the authenticated customer. Never assign historical guest bookings by email. Keep staff permissions separate from customer access.

Provide a separate, opt-in migration path for existing private records with backups, dry-run counts, relationship checks and a rollback plan. Support compatible legacy password verification and rehashing or a secure reset flow. Never copy active sessions, expose hashes or delete the original data. Preserve existing URLs including a safe transition for `/admin/leads`. Avoid two live databases accepting writes for the same feature.

Use least-privilege editor, staff and administrator roles, secure session handling, CSRF protection, restricted origins, validated uploads and server-side permissions. Keep private endpoints and preview responses out of shared caches.

## Verify and deliver

- Run migrations, Django checks and tests, seed twice and show counts proving repeatability. Verify a manual edit survives reseeding.
- Compare the original manifest to every migrated route, item and media slot. Check broken links, video playback, mobile layouts and the 3D scenes. Use browser network checks to confirm every content image and video originates from managed storage.
- Demonstrate editing a Home slide, replacing the Rooms video, changing a team photo, reordering a service card and updating a shared package price. Confirm the published changes appear without a frontend rebuild and drafts remain private.
- Test guest and authenticated bookings, isolation between customers, staff updates and restricted admin permissions. Run TypeScript checks, the Next.js production build and `npm run check:cloudflare`. Exercise the integrated local Worker against the Django API.
- Supply migrations, scripts, API documentation, a page-to-section admin guide, environment examples without secrets, exact local startup commands, admin URL, deployment instructions and a verification report. Clearly identify any remaining failures, missing media or external configuration. Do not claim untested work passed.

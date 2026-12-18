# Cloudflare Workers deployment

Deploy this Next.js application as a **Worker** with OpenNext. It uses server actions,
Cloudflare Images and a D1 database for accounts, sessions and consultations.
Use Node.js 24 and npm. Use a Workers plan with enough CPU time for password hashing.
The [Free plan's 10 ms CPU budget](https://developers.cloudflare.com/workers/platform/limits/#cpu-time)
can interrupt registration and sign-in. Use Workers Paid for the full account flow.

## Test locally

```sh
npm ci
npm run check:cloudflare
npm run preview:cloudflare
```

The check builds the Worker and runs a deployment dry run. The preview serves it
at `http://localhost:8787` with a local D1 database under `.wrangler/`. To test
staff access, set a temporary `LEADS_ADMIN_PASSWORD` in the ignored `.dev.vars`.
Use the npm build scripts so the final step removes OpenNext's embedded environment
values and checks for accidentally bundled private directories.

## First deployment

Set `NEXT_PUBLIC_WHATSAPP_NUMBER` in the build environment if you want the
WhatsApp links. Use digits including the country code. Rebuild after changing it.

```sh
npx wrangler login
npm run deploy:cloudflare
npx wrangler secret put LEADS_ADMIN_PASSWORD
```

Enter a unique random staff password of at least 16 characters when prompted.
Staff access at `/admin/leads` stays disabled until this Worker secret is set.
Keep the password out of source control and build variables.

The Worker name and self-reference in `wrangler.jsonc` must match. The `DB`
binding uses [Wrangler automatic provisioning](https://developers.cloudflare.com/workers/wrangler/configuration/#automatic-provisioning)
for `sajawat-interior-db`. If you already have a production database, set its
name and `database_id` on that binding before deploying. Save the assigned ID
in the configuration after the first deployment. The schema initializes on
first database use. Local SQLite and preview data stay separate from production.

## Workers Builds

Connect the repository to the `sajawat-interior` Worker and use the repository root.
Set the build command to `npm run build:cloudflare` and the deploy command to
`npx opennextjs-cloudflare deploy`. Include dev dependencies during installation.
If the dashboard provisions D1, copy the database ID into `wrangler.jsonc`.
Set the staff password as a runtime secret in the Worker settings.

After deploying, verify registration, a signed-in booking at `/contact`, its
appearance at `/account` and staff access at `/admin/leads`. See [Bookings](BOOKINGS.md)
for the staff workflow.

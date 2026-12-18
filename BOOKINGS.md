# Consultation enquiries

Run the Next.js project with Node.js 24 and a writable, persistent disk. The contact form uses Next.js server actions and the built-in Node SQLite module. It saves appointment requests for staff to confirm manually.

## Configuration

Set these in the local, Git-ignored `.env.local` file or your host’s environment.

| Variable | Purpose |
| --- | --- |
| `LEADS_ADMIN_PASSWORD` | Private staff password. Use a unique random value of at least 16 characters. Changing it invalidates existing sessions. |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Business WhatsApp number including country code, digits only. Leave blank to hide the floating chat and Chat Now links. Rebuild after changing this variable. |
| `LEADS_DB_PATH` | Optional server-side database path. Defaults to `.data/leads.sqlite` in the project folder. Use a persistent volume outside the public directory in production. |

Run `npm run dev` for development. For production use `npm run build` and `npm start`, with HTTPS for customer and staff cookies. This implementation is intended for a single Node server. An ephemeral or multi-instance host needs a shared persistent database before accepting real enquiries. Back up the database securely and restrict access to the staff responsible for enquiries.

## Customer accounts

Visitors can create an account at `/register`, log in at `/login`, and review requests or log out at `/account`. The previous `/dashboard` address now leads to the account page. Staff continue to sign in separately at `/admin/leads`.

- A customer can still submit a request as a guest. Only a request submitted while signed in is linked to the account. Older and guest requests stay private even if the email addresses match.
- The account shows the project type, meeting type, location and preferred date. A requested date needs confirmation by the studio. Staff notes, sales stages and follow-up reminders are private.
- Customer passwords need at least 12 characters. The server stores a randomly salted scrypt hash. Logging out revokes the current session. Sessions expire after seven days and production cookies require HTTPS.
- Customer data uses the same persistent SQLite file as enquiries, in separate tables created on first use. Include those tables in backups. There is no email verification or self-service password reset.

## Staff workflow

1. Open `/admin/leads` and sign in with the configured password.
2. Filter by New, Contacted, Scheduled, Won or Closed.
3. Confirm the preferred date and applicable fee with the client by phone or email.
4. Save status, follow-up date and internal notes. Sign out after use.

No email, calendar invite, WhatsApp message or payment is sent automatically. Visit pricing comes from the site-visit entry in `lib/pricing-data.ts`. Each on-site enquiry records the estimate shown at the time. The studio address, project options, service descriptions and visit steps are in `lib/consultation.ts`.

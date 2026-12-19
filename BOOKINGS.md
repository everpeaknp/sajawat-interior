# Consultation enquiries

The contact form uses Next.js server actions to save appointment requests for staff to confirm manually. [Cloudflare Workers](CLOUDFLARE.md) uses D1. Local development and standalone Node.js 24 servers use SQLite on disk.

## Configuration

Use the Git-ignored `.env.local` file for Node development. On Workers, set the staff password as a runtime secret and the public WhatsApp number at build time.

| Variable | Purpose |
| --- | --- |
| `LEADS_ADMIN_PASSWORD` | Private staff password. Use a unique random value of at least 16 characters. Changing it invalidates existing sessions. |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Business WhatsApp number including country code, digits only. Leave blank to hide the floating chat and Chat Now links. Rebuild after changing this variable. |
| `LEADS_DB_PATH` | Optional SQLite path for Node only. Defaults to `.data/leads.sqlite` in the project folder. Use a persistent volume outside the public directory in production. |

Run `npm run dev` for Node development or `npm run preview:cloudflare` for a local Worker. A single Node production server can use `npm run build` and `npm start` with persistent storage. Use HTTPS for production cookies. Back up the database securely and restrict access to the staff responsible for enquiries.

## Customer accounts

Visitors can create an account at `/register` and log in at `/login`. The private profile at `/profile` includes personal details, saved designs, consultation requests and logout. Both `/account` and `/dashboard` redirect there. Staff continue to sign in separately at `/admin/leads`.

- Customers can edit their name, phone, project location, project type and preferred design style. The login email is read-only. New bookings use the saved contact and project details as editable defaults. Past requests keep the details submitted at the time.
- Designs saved while signed in belong to that customer. Guest saves stay in the browser. The app creates the `customer_profiles` and `saved_designs` tables alongside existing customer records on first use.
- A customer can still submit a request as a guest. Only a request submitted while signed in is linked to the account. Older and guest requests stay private even if the email addresses match.
- The account shows the project type, meeting type, location and preferred date. A requested date needs confirmation by the studio. Staff notes, sales stages and follow-up reminders are private.
- Customer passwords need at least 12 characters. The server stores a randomly salted scrypt hash. Logging out revokes the current session. Sessions expire after seven days and production cookies require HTTPS.
- Customer data uses the same database as enquiries, in separate tables created on first use. Include those tables in backups. There is no email verification or self-service password reset.

## Staff workflow

1. Open `/admin/leads` and sign in with the configured password.
2. Filter by New, Contacted, Scheduled, Won or Closed.
3. Confirm the preferred date and applicable fee with the client by phone or email.
4. Save status, follow-up date and internal notes. Sign out after use.

No email, calendar invite, WhatsApp message or payment is sent automatically. The studio confirms any applicable fees and payment terms directly. Existing requests retain their previously recorded estimates. The studio address, project options and service descriptions are in `lib/consultation.ts`.

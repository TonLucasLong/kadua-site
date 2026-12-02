# Kadua Worker (report form and weekly-letter signups)

Not deployed. The site runs these two forms in demo mode until `js/config.js` has the endpoints.

## Go-live steps, once the domain is bought and on Cloudflare (about 30 minutes)

1. Cloudflare dashboard, the domain: **Email > Email Routing**, turn it on, add the Kadua inbox as a
   destination and verify it.
2. In this folder: `npx wrangler login`, then `npx wrangler d1 create kadua` and paste the
   `database_id` into `wrangler.toml`.
3. `npx wrangler d1 execute kadua --remote --file=schema.sql`
4. Fill `ALLOWED_ORIGIN`, `INBOX`, `MAIL_FROM`, `destination_address`, and the `routes` line in
   `wrangler.toml`. Add a secret salt: `npx wrangler secret put IP_SALT` (any long random text).
5. `npx wrangler deploy`
6. In `js/config.js` set `endpoints.subscribe` to `https://<domain>/api/subscribe` and
   `endpoints.report` to `https://<domain>/api/report`. The demo notes disappear on their own.

## Reading what came in

- Reports: `npx wrangler d1 execute kadua --remote --command "SELECT * FROM reports WHERE status='open'"`.
  Each one also lands in the inbox as `KADUA-REPORT-0001: category`. Wrong-number reports are
  flagged `[CHECK TODAY]` because a dead hotline is the worst thing this site can show.
- Close one: `UPDATE reports SET status='closed', email=NULL WHERE id=1` (the privacy notice
  promises the reporter's email is deleted when the report closes).
- Weekly letter list: `SELECT email FROM subscribers WHERE unsubscribed_at IS NULL`. Import it into
  the newsletter tool the team picks (MailerLite and Buttondown both have free tiers); send from
  there so every letter carries a working unsubscribe link.

## What it stores

Email addresses for the letter, report text, an optional reply email, the page, and a shortened
one-way hash of the sender's IP used only to limit each sender to 5 submissions an hour.

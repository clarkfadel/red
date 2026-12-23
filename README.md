# RED Façade Engineering website

Company website for **RED (Resilient Envelope Design) Façade Engineering**, with a private admin area to manage it.

- **Public site:** Home, Services, Projects (25 project pages with drawings and photos), About (leadership, organisation charts, work samples), Insights (publications), Contact (enquiry form), Privacy.
- **Admin** at `/admin`: enquiries inbox (status, private notes, search), projects (add, edit, hide, feature on the home page, upload and reorder photos), publications, contact details shown on the site, password change and admin accounts.

Built with Next.js 16 (App Router, Cache Components), React 19, Tailwind CSS 4, Prisma 7 and PostgreSQL.

## Run it locally

Needs Node.js 20.9+ and a PostgreSQL database.

```bash
npm install                 # also generates the Prisma client
cp .env.example .env        # then fill in DATABASE_URL, SESSION_SECRET, ADMIN_EMAIL, ADMIN_PASSWORD
npm run db:deploy           # creates the tables
npm run db:seed             # adds the first admin + all projects, publications and contact details
npm run dev                 # http://localhost:3000, admin at http://localhost:3000/admin
```

`db:seed` only fills an empty database, so running it again never overwrites changes made in the admin.

## Environment variables

| Name | Required | What it is |
|---|---|---|
| `DATABASE_URL` | yes | PostgreSQL connection string |
| `SESSION_SECRET` | yes | Random string, 32+ characters, signs admin sessions |
| `SITE_URL` | yes in production | Public address: `https://redfacade.com` (sitemap, link previews, alert emails) |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `ADMIN_NAME` | for `db:seed` | First admin account. Change the password in Admin → Account after the first sign-in |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM` | optional | Email alert for every new enquiry. Without them, enquiries still appear in the admin |

For Gmail alerts: `SMTP_HOST=smtp.gmail.com`, `SMTP_PORT=465`, `SMTP_USER=<the Gmail address>`, `SMTP_PASS=<a Google app password>`.

## Deploy

The build prerenders the public pages from the database, so **`DATABASE_URL` must be reachable during `npm run build`**.

**Production (redfacade.com, on the skyvia server)**

| What | Where |
|---|---|
| Code | `/var/www/redfacade.com` |
| Process | pm2 `red-web`, `127.0.0.1:3030` |
| Database | Postgres database `red`, user `red` |
| nginx | `deploy/redfacade.com.conf` → `/etc/nginx/sites-available/redfacade.com` |

To update the site:
```bash
ssh skyvia
cd /var/www/redfacade.com
git pull --ff-only
npm ci && npm run db:deploy
systemd-run --scope -p MemoryMax=1300M -p MemorySwapMax=1500M npm run build   # the cap protects the other sites on the server
pm2 restart red-web
```

**Vercel + a hosted Postgres (Neon, Supabase, etc.)**
1. Import the GitHub repo in Vercel.
2. Add the environment variables above (Production and Preview).
3. Run `npm run db:deploy` and `npm run db:seed` once against the production database (from your computer with that `DATABASE_URL`).
4. Deploy. Uploaded images are stored in the database, so nothing else is needed for file storage.

**Any other server**
```bash
npm ci
npm run db:deploy && npm run db:seed
npm run build
npm start          # port 3000; put Nginx or Caddy in front for HTTPS
```
Keep it running with pm2 or systemd. Behind a reverse proxy, forward the `Host` / `X-Forwarded-Host` header so form submissions pass Next.js's origin check.

## How it works

- `app/(site)`: public pages. Their data comes from cached reads in `lib/data.ts`; every save in the admin refreshes the pages that use it straight away.
- `app/admin`: admin pages and server actions (`app/admin/actions`). Every page and action checks the session against the database (`lib/auth.ts`); `proxy.ts` only does a quick redirect when there is no session cookie at all.
- Sessions are sealed, httpOnly cookies (iron-session), valid for 7 days. Changing a password signs out every other device.
- Uploaded photos are checked, resized to at most 2400 px, converted to WebP (`lib/media.ts`) and served from `/media/<id>.webp`.
- The contact form has a hidden spam trap and a per-connection limit (5 enquiries per 10 minutes); login is limited to 8 tries per 15 minutes.
- Fixed copy (services, methodology, organisation charts, leadership bio, work samples) lives in `lib/content.ts`.
- Starting content for the database is in `lib/seed-data.ts`.

## Scripts

| Command | Does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` / `npm start` | Production build / server |
| `npm run lint`, `npm run typecheck` | ESLint, TypeScript |
| `npm run db:migrate` | Create a migration after editing `prisma/schema.prisma` (development) |
| `npm run db:deploy` | Apply migrations (production) |
| `npm run db:seed` | First admin + starting content (empty database only) |
| `npm run db:studio` | Browse the database |

## Content notes

Project references are the prior professional experience of RED leadership, as stated in the company portfolio; the site says so on the home, projects and project pages. Keep that note if you edit the project copy.

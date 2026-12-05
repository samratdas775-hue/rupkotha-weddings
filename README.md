# Rupkotha Weddings 💍

A full-stack matrimonial site for the Bengali / South Asian community — built
with **Next.js (App Router)**, **Tailwind CSS v4** and a lightweight JSON data
store (swappable for SQLite/Postgres later).

> প্রতিটি প্রেমের গল্প শুরু হয় এক রূপকথা দিয়ে — *every love story begins as a রূপকথা.*

## Features

| Area | What's inside |
|---|---|
| **Browse & search** | SSR filterable search — keyword, gender, age range, religion, community, city, education, marital status, diet + pagination |
| **Auth** | Register / login with scrypt-hashed passwords and httpOnly cookie sessions |
| **Profile wizard** | 6-step guided form: basics → background → career → about → partner preferences → review |
| **Matchmaking** | Compatibility scoring (age, height, faith, community, location, education, diet) with visible % + reasons |
| **Interests** | Send with a personal message, accept/decline, cancel; contact details unlock only on mutual acceptance |
| **Shortlists** | Heart any profile, revisit under Matches → Shortlisted |
| **Admin console** | Stats, approval queue, approve/reject, premium toggling, full moderation table |
| **Privacy** | Phone & email hidden until interest is accepted; profiles human-moderated before going live |
| **Photo uploads** | JPG/PNG/WebP up to 2.5 MB, served from `/api/media` with strict filename validation; photos visible to logged-in members only |
| **Safety & reports** | One-click report from any profile (6 reasons), open-report queue in the admin console with resolve/dismiss |
| **Premium membership** | Free / Gold / Family plans, demo checkout, priority placement + gold badge; admins can also toggle it |
| **বাংলা / EN toggle** | Full UI translation (navbar, landing, auth, browse, footer) with a one-click language switch |

## Deployment

**Live:** https://rupkotha-weddings-production.up.railway.app
**GitHub:** https://github.com/samratdas775-hue/rupkotha-weddings

Hosted on **Railway** with a persistent volume mounted at `/data`
(`RUPKOTHA_DATA_DIR=/data`) so `db.json` and uploaded photos survive deploys.
Redeploy from this directory with:

```bash
railway up -y        # requires railway login
```

To use a custom domain: `railway domain your-domain.com`, then add the DNS
records Railway prints at your registrar.

## Quick start

```bash
npm install
npm run dev        # http://localhost:3000
```

Production:

```bash
npm run build
npm start
```

## Demo accounts

| Role | Email | Password |
|---|---|---|
| Admin | `admin@rupkotha.com` | `admin123` |
| Bride demo | `priyanka@example.com` | `demo123` |
| Groom demo | `arjun@example.com` | `demo123` |

Every seeded profile's login is `<first>.<last>@example.com` / `demo123`.

## Project structure

```
app/
  page.js                # landing
  browse/                # SSR search + filters
  profile/[id]/          # public profile (SEO'd)
  wizard/                # 6-step profile creation
  dashboard/             # member home, stats, status
  matches/               # compatibility ranking + shortlist
  interests/             # sent / received / accepted
  admin/                 # moderation console + open reports
  premium/               # membership plans (demo checkout)
  api/                   # auth, profiles (+photo), media, interests,
                         # shortlist, reports, premium, lang, admin
components/              # Navbar, ProfileCard, Wizard, Actions, PhotoUploader…
lib/
  db.js                  # JSON store repository (swap point for a real DB)
  auth.js                # sessions & guards
  match.js               # compatibility scoring
  query.js               # shared search/filter logic
  social.js              # interest/shortlist state + contact visibility
  i18n.js                # বাংলা/EN dictionaries + locale cookie
  seedData.js            # ~20 realistic Bengali profiles + demo report
data/db.json             # created & seeded on first run
data/uploads/            # uploaded profile photos
```

## Notes

- **Data** lives in `data/db.json`. Delete it to reseed.
- **Swap for SQLite/Postgres** by reimplementing the functions in `lib/db.js` —
  no page or API code needs to change.
- **Design**: maroon & gold with Playfair Display / Noto Serif Bengali —
  warm, family-friendly, Bengali at heart.

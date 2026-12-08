# WAT's on Your Plate

Site for the University of Waterloo paper club. Next.js 16 (App Router) + TypeScript + Tailwind v4, fully static.
Layout and type follow YC's Paper Club library page. The University of Waterloo logo
(`public/uwaterloo-logo.svg`, from uwaterloo.ca) is used with the university's approval; the header uses its shield
(`public/uwaterloo-shield.svg`, the same artwork without the wordmark).

## Editing content

Everything lives in `src/data/`:

| File | What |
| --- | --- |
| `sessions.ts` | One entry per meetup (copy the Dec 7 one). Date, optional time, room, description, presenters (name and/or X handle, topic, summary, media links), guests, photos, and links like the recap post. The date is the URL (`/sessions/2026-12-07`); session numbers and playing cards come from date order. |
| `members.ts` | Name + email. Rendered lower-cased on `/members`. "Join Us" links there. |
| `site.ts` | Club name, description, footer tagline and footer links. |

All visible text is lower-cased with CSS (`lowercase` on `<body>`), so type content in normal case.

Photos for a session go in `public/sessions/<date>/` and are listed in its `photos` array (width, height, alt text).

Each session gets a playing card by its number (#1 → A♠, #2 → 2♥, …) and a Waterloo term badge (W/S/F + year) computed from its date.

## Type

YC sets this in Avenir (a licensed Linotype face). `globals.css` uses the Avenir installed on macOS/iOS through
`local()` with YC's weight mapping (200 → Light, 300 → Book, 400 → Roman, 500 → Medium). Other platforms fall back to
self-hosted Nunito Sans (OFL), one weight step heavier so the thin weights match. Titles and the Join Us button use
Source Serif 4, as YC does.

## Develop / deploy

```bash
npm install
npm run dev            # http://localhost:3000
npx vercel --prod      # deploy (project: watyp) → https://watoyp.xyz
```

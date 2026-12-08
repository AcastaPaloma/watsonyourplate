# WAT's on Your Plate

Site for the University of Waterloo paper club. Next.js 16 (App Router) + TypeScript + Tailwind v4, fully static.
Layout and type follow YC's Paper Club library page.

## Editing content

Everything lives in `src/data/`:

| File | What |
| --- | --- |
| `sessions.ts` | Past sessions: date/time, room, description, optional YouTube recording, and per-presenter topic + media links (`paper`, `slides`, `recording`, `code`, `notes`, `link`). |
| `members.ts` | Name + email. Rendered lower-cased on `/members`. |
| `site.ts` | Club name, description, footer tagline/links, and `joinUrl` (the "Get on the list" button on `/join`). |

The current sessions and members are **placeholders**. The paper links are real; the people, rooms and dates are not.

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
npx vercel --prod      # deploy (project: watyp)
```

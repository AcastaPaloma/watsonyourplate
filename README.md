# WAT's on Your Plate

Site for the University of Waterloo paper club. Next.js 16 (App Router) + TypeScript + Tailwind v4, fully static.
Layout and type follow YC's Paper Club library page. The University of Waterloo logo
(`public/uwaterloo-logo.svg`, from uwaterloo.ca) is used with the university's approval; the header uses its shield
(`public/uwaterloo-shield.svg`, the same artwork without the wordmark).

## Editing content

Everything lives in `src/data/`:

| File | What |
| --- | --- |
| `sessions.ts` | Past sessions: date/time, room, description, optional YouTube recording, and per-presenter topic + media links (`paper`, `slides`, `recording`, `code`, `notes`, `link`). Empty for now; there's a commented example entry at the top. |
| `members.ts` | Name + email. Rendered lower-cased on `/members`. "Join Us" links there. |
| `site.ts` | Club name, description, footer tagline and footer links. |

All visible text is lower-cased with CSS (`lowercase` on `<body>`), so type content in normal case.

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

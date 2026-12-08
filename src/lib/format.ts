import type { MediaKind, Person, Session } from "@/data/sessions";

// Session dates are calendar dates ("2026-12-07") in Waterloo time. Format
// them as UTC midnight so the day never shifts with the server's time zone.
const day = (date: string) => new Date(`${date}T00:00:00Z`);
const fmt = (opts: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("en-US", { timeZone: "UTC", ...opts });

const monthDayFmt = fmt({ month: "short", day: "numeric" });
const weekdayFmt = fmt({ weekday: "short" });
const shortDateFmt = fmt({ month: "short", day: "numeric", year: "numeric" });
const longDateFmt = fmt({ weekday: "long", month: "long", day: "numeric", year: "numeric" });

/** "Dec 7" */
export const formatMonthDay = (s: Session) => monthDayFmt.format(day(s.date));

/** "Dec 7, 2026" */
export const formatShortDate = (s: Session) => shortDateFmt.format(day(s.date));

/** "Monday, December 7, 2026" */
export const formatLongDate = (s: Session) => longDateFmt.format(day(s.date));

/** "18:30" → { text: "6:30", period: "PM" } */
function clock(hhmm: string) {
  const [h, m] = hhmm.split(":").map(Number);
  return { text: `${h % 12 || 12}:${String(m).padStart(2, "0")}`, period: h >= 12 ? "PM" : "AM" };
}

/** "6:30 – 8:00 PM", "6:30 PM", or null when no time is set. */
export function formatTimeRange(s: Session): string | null {
  if (!s.start) return null;
  const a = clock(s.start);
  if (!s.end) return `${a.text} ${a.period}`;
  const b = clock(s.end);
  return a.period === b.period
    ? `${a.text} – ${b.text} ${b.period}`
    : `${a.text} ${a.period} – ${b.text} ${b.period}`;
}

/** "Mon · 6:30 PM", or just "Mon". */
export function formatWeekdayTime(s: Session) {
  const wd = weekdayFmt.format(day(s.date));
  if (!s.start) return wd;
  const c = clock(s.start);
  return `${wd} · ${c.text} ${c.period}`;
}

/** Waterloo term code: W (Jan–Apr), S (May–Aug), F (Sep–Dec) + 2-digit year. */
export function termCode(s: Session) {
  const [y, m] = s.date.split("-").map(Number);
  return `${m <= 4 ? "W" : m <= 8 ? "S" : "F"}${String(y).slice(-2)}`;
}

const RANKS = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];
const SUITS = ["♠", "♥", "♦", "♣"] as const;

/** Each session gets a playing card: #1 → A♠, #2 → 2♥, … */
export function sessionCard(n: number) {
  const i = Math.max(0, n - 1);
  const suit = SUITS[i % 4];
  return { rank: RANKS[i % 13], suit, red: suit === "♥" || suit === "♦" };
}

export const pad2 = (n: number) => String(n).padStart(2, "0");

export const presenterCount = (s: Session) =>
  `${s.presenters.length} ${s.presenters.length === 1 ? "presenter" : "presenters"}`;

/** A person's display name: their name, else their @handle. */
export const personName = (p: Person) => p.name ?? (p.x ? `@${p.x}` : "");

export const xUrl = (handle: string) => `https://x.com/${handle}`;

const MEDIA_LABELS: Record<MediaKind, string> = {
  github: "GitHub",
  demo: "Demo",
  slides: "Slides",
  recording: "Recording",
  paper: "Paper",
  notes: "Notes",
  post: "Post",
  link: "Link",
};

export const mediaLabel = (kind: MediaKind, label?: string) => label ?? MEDIA_LABELS[kind];

/** Pulls the video id out of any common YouTube URL shape. */
export function youtubeId(url: string): string | null {
  try {
    const u = new URL(url);
    if (u.hostname === "youtu.be") return u.pathname.slice(1) || null;
    if (u.hostname.endsWith("youtube.com")) {
      if (u.pathname === "/watch") return u.searchParams.get("v");
      const m = u.pathname.match(/^\/(embed|shorts|live)\/([^/?]+)/);
      if (m) return m[2];
    }
  } catch {}
  return null;
}

/** "a, b and c" */
export function joinNames(names: string[]) {
  if (names.length <= 1) return names.join("");
  return `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
}

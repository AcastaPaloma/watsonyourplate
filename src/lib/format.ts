import { site } from "@/data/site";
import type { MediaKind, Session } from "@/data/sessions";

const tz = site.timeZone;

const fmt = (opts: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("en-US", { timeZone: tz, ...opts });

const monthDayFmt = fmt({ month: "short", day: "numeric" });
const weekdayFmt = fmt({ weekday: "short" });
const timeFmt = fmt({ hour: "numeric", minute: "2-digit" });
const shortDateFmt = fmt({ month: "short", day: "numeric", year: "numeric" });
const longDateFmt = fmt({ weekday: "long", month: "long", day: "numeric", year: "numeric" });
const monthYearFmt = fmt({ month: "numeric", year: "2-digit" });

/** "Nov 5" */
export const formatMonthDay = (iso: string) => monthDayFmt.format(new Date(iso));

/** "Thu · 6:30 PM" */
export const formatWeekdayTime = (iso: string) =>
  `${weekdayFmt.format(new Date(iso))} · ${timeFmt.format(new Date(iso))}`;

/** "6:30 PM" */
export const formatTime = (iso: string) => timeFmt.format(new Date(iso));

/** "6:30 – 8:00 PM" */
export function formatTimeRange(start: string, end: string) {
  const a = timeFmt.format(new Date(start));
  const b = timeFmt.format(new Date(end));
  // Intl puts a narrow no-break space before AM/PM; split on any whitespace.
  const [aTime, aPeriod] = a.split(/\s/);
  const [, bPeriod] = b.split(/\s/);
  return aPeriod === bPeriod ? `${aTime} – ${b}` : `${a} – ${b}`;
}

/** "Nov 5, 2026" */
export const formatShortDate = (iso: string) => shortDateFmt.format(new Date(iso));

/** "Thursday, November 5, 2026" */
export const formatLongDate = (iso: string) => longDateFmt.format(new Date(iso));

/** Waterloo term code: W (Jan–Apr), S (May–Aug), F (Sep–Dec) + 2-digit year. */
export function termCode(iso: string) {
  const [month, year] = monthYearFmt.format(new Date(iso)).split("/");
  const m = Number(month);
  const t = m <= 4 ? "W" : m <= 8 ? "S" : "F";
  return `${t}${year}`;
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

const MEDIA_LABELS: Record<MediaKind, string> = {
  paper: "Paper",
  slides: "Slides",
  recording: "Recording",
  code: "Code",
  notes: "Notes",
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

/** "Alex Chen, Priya Raman and Jordan Lee" */
export function joinNames(names: string[]) {
  if (names.length <= 1) return names.join("");
  return `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
}

// Past sessions. Times are ISO strings with the Waterloo offset
// (-04:00 in summer, -05:00 in winter). Example entry:
//
//   {
//     slug: "attention",                      // URL: /sessions/attention
//     number: 1,                              // session #1 gets A♠, #2 gets 2♥, …
//     title: "Attention, Revisited",
//     startsAt: "2027-01-14T18:30:00-05:00",
//     endsAt: "2027-01-14T20:00:00-05:00",
//     location: "E7 4053",
//     locationDetail: "Engineering 7",
//     description: "One or two sentences on what the session covered.",
//     recording: "https://youtu.be/…",        // optional, embeds on the page
//     presenters: [
//       {
//         name: "Kuan Yi Wang",
//         topic: "Attention Is All You Need",
//         source: "Vaswani et al. · NeurIPS 2017",
//         media: [
//           { kind: "paper", url: "https://arxiv.org/abs/1706.03762" },
//           { kind: "slides", url: "https://…" },
//         ],
//       },
//     ],
//   },

export type MediaKind = "paper" | "slides" | "recording" | "code" | "notes" | "link";

export type Media = {
  kind: MediaKind;
  url: string;
  /** Overrides the default label ("paper", "slides", …). */
  label?: string;
};

export type Presenter = {
  name: string;
  /** What they presented — usually the paper title. */
  topic: string;
  /** Authors / venue line under the topic. */
  source?: string;
  media: Media[];
};

export type Session = {
  slug: string;
  number: number;
  title: string;
  startsAt: string;
  endsAt: string;
  /** Room, e.g. "E7 4053". */
  location: string;
  /** Building / campus line. */
  locationDetail?: string;
  description: string;
  /** YouTube URL of the session recording, if there is one. */
  recording?: string;
  presenters: Presenter[];
};

const sessions: Session[] = [];

/** Newest first. */
export function getSessions(): Session[] {
  return [...sessions].sort((a, b) => Date.parse(b.startsAt) - Date.parse(a.startsAt));
}

export function getSession(slug: string): Session | undefined {
  return sessions.find((s) => s.slug === slug);
}

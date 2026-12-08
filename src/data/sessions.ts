// ─────────────────────────────────────────────────────────────────────────────
// Sessions. One entry per meetup; copy the first one as a template.
//
//  • `date` is the session's URL too: /sessions/2026-12-07
//  • session numbers (and their playing card: #1 → A♠, #2 → 2♥, …) are
//    worked out from the dates, so just add the entry
//  • photos go in /public/sessions/<date>/ and are listed under `photos`
//  • everything renders lower-case, so type normally
// ─────────────────────────────────────────────────────────────────────────────

export type MediaKind =
  | "github"
  | "demo"
  | "slides"
  | "recording"
  | "paper"
  | "notes"
  | "post"
  | "link";

export type Media = {
  kind: MediaKind;
  url: string;
  /** Overrides the default label ("github", "slides", …). */
  label?: string;
};

/** Someone at the table. Give a name, an X handle (without @), or both. */
export type Person = {
  name?: string;
  x?: string;
};

export type Presenter = Person & {
  /** What they presented, as a short title. */
  topic: string;
  /** One or two lines on what it was. */
  summary?: string;
  media?: Media[];
};

export type Photo = {
  /** Path under /public, e.g. "/sessions/2026-12-07/1.jpg". */
  src: string;
  width: number;
  height: number;
  /** What's in the picture, for screen readers. */
  alt: string;
};

export type Session = {
  /** "YYYY-MM-DD" (Waterloo time). Also the URL slug. */
  date: string;
  /** 24h "HH:MM", optional. */
  start?: string;
  end?: string;
  title: string;
  /** Room or building, e.g. "E7" or "E7 4053". */
  location: string;
  /** Building name / campus line. */
  locationDetail?: string;
  description: string;
  presenters: Presenter[];
  /** People who came out, credited on the page. */
  guests?: Person[];
  photos?: Photo[];
  /** Recap post, shared folder, … */
  links?: Media[];
  /** YouTube URL of a recording; embeds at the top of the page. */
  recording?: string;
};

const sessions: Session[] = [
  {
    date: "2026-12-07",
    title: "What are Waterloo's first years up to?",
    location: "E7",
    locationDetail: "Engineering 7",
    description:
      "Every other week, a group of us get together to show off the stuff we've built, shipped, or thought about. At the first one, six people presented: diffusion models debugged from scratch, an LLM inference engine, transformers from scratch, a self-improving Instagram pipeline, an ego-data-to-simulation pipeline, and robot-use agents. Thanks to everyone who pulled up, and to Kuan for the free pizza.",
    presenters: [
      {
        name: "Kuan Yi Wang",
        x: "kuan_yiii",
        topic: "Debugging diffusion models from scratch",
        summary:
          "What makes diffusion models work well? Training a prompt-to-image pixel-art generator, then fixing it by hand, commit by commit.",
        media: [{ kind: "github", url: "https://github.com/AcastaPaloma/diffusion" }],
      },
      {
        name: "Eason Huang",
        x: "GuyOnWifi",
        topic: "An LLM inference engine",
        summary: "Built one, then explained how it works.",
      },
      {
        x: "ypawania_",
        topic: "Transformers from scratch",
        summary: "How a transformer works, built up from the basics.",
      },
      {
        x: "AThoduvakkal",
        topic: "A self-improving Instagram content pipeline",
        summary: "An automated content pipeline that improves itself using Claude.",
      },
      {
        name: "Shao Ming Wu",
        x: "shaomng",
        topic: "Ego data to simulation",
        summary: "A pipeline that turns ego data into simulation.",
      },
      {
        name: "Nathan Yan",
        x: "OfficialNathanY",
        topic: "Robot-use agents",
        summary: "Early tinkering with agents that use robots.",
      },
    ],
    guests: [
      { name: "James Cao", x: "jamescowjam" },
      { name: "Rohanth Marem", x: "rohanth" },
      { name: "Sofia Bodnar", x: "sofiiabodnar" },
      { x: "z6rui" },
    ],
    photos: [
      {
        src: "/sessions/2026-12-07/1.jpg",
        width: 900,
        height: 1200,
        alt: "A presenter sketches a transformer block (attention, MLP, softmax) on the whiteboard.",
      },
      {
        src: "/sessions/2026-12-07/4.jpg",
        width: 900,
        height: 1200,
        alt: "A presenter at the lectern in front of a slide titled “ODE curves clearly apart”, with velocity-field plots.",
      },
      {
        src: "/sessions/2026-12-07/2.jpg",
        width: 900,
        height: 1200,
        alt: "A presenter at the lectern in an E7 lecture hall, with a dashboard on the projector screen.",
      },
      {
        src: "/sessions/2026-12-07/3.jpg",
        width: 900,
        height: 1200,
        alt: "A presenter at the lectern in an E7 lecture hall, with a write-up on the projector screen.",
      },
    ],
    links: [
      {
        kind: "post",
        label: "recap on x",
        url: "https://x.com/OfficialNathanY/status/2129719551327924511",
      },
    ],
  },
];

export type SessionEntry = Session & {
  slug: string;
  /** 1-based, in date order. */
  number: number;
};

const sortKey = (s: Session) => `${s.date}T${s.start ?? "00:00"}`;

const numbered: SessionEntry[] = [...sessions]
  .sort((a, b) => sortKey(a).localeCompare(sortKey(b)))
  .map((s, i) => ({ ...s, slug: s.date, number: i + 1 }));

/** Newest first. */
export function getSessions(): SessionEntry[] {
  return [...numbered].reverse();
}

export function getSession(slug: string): SessionEntry | undefined {
  return numbered.find((s) => s.slug === slug);
}

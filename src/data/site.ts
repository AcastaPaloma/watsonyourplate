export const site = {
  name: "WAT's on Your Plate",
  shortName: "WATYP",
  description:
    "Waterloo students and researchers present and discuss the latest research at WAT's on Your Plate.",
  tagline: "Read the paper. Call the bluff.",
  /**
   * Where "Get on the list" on /join points: a Google Form, Tally, Discord
   * invite, or a mailto: link. Leave empty and the button sends people to
   * the members page instead.
   */
  joinUrl: "",
  year: 2026,
  timeZone: "America/Toronto",
} as const;

export const footerColumns: {
  heading: string;
  links: { label: string; href: string }[];
}[] = [
  {
    heading: "Club",
    links: [
      { label: "Past Sessions", href: "/sessions" },
      { label: "Members", href: "/members" },
      { label: "Join Us", href: "/join" },
    ],
  },
  {
    heading: "Reading",
    links: [
      { label: "arXiv", href: "https://arxiv.org" },
      { label: "Hugging Face Papers", href: "https://huggingface.co/papers" },
      { label: "Semantic Scholar", href: "https://www.semanticscholar.org" },
    ],
  },
  {
    heading: "Waterloo",
    links: [
      { label: "University of Waterloo", href: "https://uwaterloo.ca" },
      { label: "Cheriton School of CS", href: "https://cs.uwaterloo.ca" },
      { label: "WUSA Clubs", href: "https://clubs.wusa.ca" },
    ],
  },
];

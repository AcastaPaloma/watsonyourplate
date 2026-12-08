export const site = {
  name: "WAT's on Your Plate",
  shortName: "WATYP",
  description:
    "Waterloo students and researchers present and discuss the latest research at WAT's on Your Plate.",
  tagline: "bet on us.",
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
    ],
  },
];

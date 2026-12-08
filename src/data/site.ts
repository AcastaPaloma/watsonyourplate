export const site = {
  name: "WAT's on Your Plate",
  shortName: "WATYP",
  description:
    "Every other week, Waterloo first years get together to show off what they've built, shipped, and thought about.",
  tagline: "bet on us.",
  year: 2026,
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

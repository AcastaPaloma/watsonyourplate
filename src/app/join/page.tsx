import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/PageIntro";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Join Us",
  description: `How to come to, present at, and hear about ${site.name}.`,
};

const steps = [
  {
    title: "Pull up a chair",
    body: "Come to any session. No prep needed: the papers go out a week ahead, and listening is a perfectly good way to play.",
  },
  {
    title: "Bring a paper",
    body: "Present something you've read and can't stop thinking about. Fifteen minutes, any field, slides optional.",
  },
  {
    title: "Stay in the loop",
    body: "Get on the list to hear about the next session: the date, the room, and what's on the plate.",
  },
];

export default function JoinPage() {
  const external = site.joinUrl.length > 0;

  return (
    <PageIntro
      title="Join Us"
      description="We meet every other week during the term. Anyone at Waterloo who reads papers is welcome: bring one to present, or just come listen."
    >
      <ol className="mt-12 grid max-w-4xl gap-10 sm:grid-cols-3 sm:gap-8">
        {steps.map((s, i) => (
          <li key={s.title} className="border-t border-black/15 pt-4">
            <div className="text-sm font-light tabular-nums text-neutral-500">0{i + 1}</div>
            <h2 className="mt-2 font-serif text-xl font-medium leading-7 tracking-[-0.3px] text-ink">{s.title}</h2>
            <p className="mt-2 text-base font-extralight leading-7">{s.body}</p>
          </li>
        ))}
      </ol>

      <div className="mb-10 mt-12 flex flex-wrap items-center gap-4">
        {external ? (
          <a
            href={site.joinUrl}
            className="flex h-10 items-center justify-center rounded-full bg-black px-5 pb-[2px] font-serif text-sm font-normal italic tracking-[0.015rem] text-white transition-opacity hover:opacity-80"
          >
            Get on the list
          </a>
        ) : (
          <Link
            href="/members"
            className="flex h-10 items-center justify-center rounded-full bg-black px-5 pb-[2px] font-serif text-sm font-normal italic tracking-[0.015rem] text-white transition-opacity hover:opacity-80"
          >
            Say hi to a member
          </Link>
        )}
        <Link href="/sessions" className="text-sm tracking-[0.3px] text-ink transition-opacity hover:opacity-60">
          See past sessions
        </Link>
      </div>
    </PageIntro>
  );
}

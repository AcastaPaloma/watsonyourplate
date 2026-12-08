import type { Metadata } from "next";
import { members } from "@/data/members";

export const metadata: Metadata = {
  title: "Members",
  description: "The people at the table.",
};

export default function MembersPage() {
  return (
    <div className="relative isolate overflow-hidden px-4 pb-24 pt-10 lowercase lg:pt-16">
      <h1 className="text-center text-[40px] font-extralight leading-none sm:text-[48px]">members</h1>

      <div className="relative mx-auto mt-12 max-w-xl sm:mt-16">
        <div className="aura -z-10" aria-hidden="true" />
        <ul>
          {members.map((m) => (
            <li key={m.email}>
              <a
                href={`mailto:${m.email}`}
                className="aura-row flex flex-wrap items-baseline justify-between gap-x-8 py-3 text-lg font-extralight leading-7 text-ink outline-none"
              >
                <span>{m.name.toLowerCase()}</span>
                <span className="text-neutral-500">{m.email.toLowerCase()}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

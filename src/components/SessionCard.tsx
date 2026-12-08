import Link from "next/link";
import type { SessionEntry } from "@/data/sessions";
import { formatShortDate, presenterCount } from "@/lib/format";
import { SessionTile } from "./SessionTile";

export function SessionCard({ session }: { session: SessionEntry }) {
  return (
    <Link href={`/sessions/${session.slug}`} className="group block">
      <SessionTile session={session} />
      <div className="pr-3">
        <div className="mt-2 line-clamp-2 text-sm font-medium leading-5 text-ink">{session.title}</div>
        <div className="mb-1 flex items-center text-sm leading-5 text-neutral-500">
          <div>{presenterCount(session)}</div>
          <span className="mx-2 text-[9px]" aria-hidden="true">
            ●
          </span>
          <div>{formatShortDate(session)}</div>
        </div>
      </div>
    </Link>
  );
}

export function SessionGrid({ sessions }: { sessions: SessionEntry[] }) {
  return (
    <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-[repeat(3,minmax(0,340px))]">
      {sessions.map((s) => (
        <SessionCard key={s.slug} session={s} />
      ))}
    </div>
  );
}

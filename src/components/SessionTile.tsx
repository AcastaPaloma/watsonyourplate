import type { Session } from "@/data/sessions";
import { formatMonthDay, formatWeekdayTime, sessionCard, termCode } from "@/lib/format";

/**
 * Stands in for YC's video thumbnail: a felt-green "card" with the session's
 * date, time and location. Type scales with the tile (container query units), so
 * the same component works at 160px, 340px and 661px wide.
 */
export function SessionTile({
  session,
  hover = true,
  compact = false,
  className = "",
}: {
  session: Session;
  hover?: boolean;
  /** Thumbnail size: drop the small lines that would be unreadable. */
  compact?: boolean;
  className?: string;
}) {
  const card = sessionCard(session.number);
  const suitColor = card.red ? "text-[#f0a49a]" : "text-beige-light";

  return (
    <div
      className={`@container relative aspect-video w-full overflow-hidden rounded-md bg-felt text-beige-light ${className}`}
      style={{
        backgroundImage:
          "radial-gradient(120% 95% at 50% 30%, var(--color-felt-light) 0%, var(--color-felt) 62%, #11291f 100%)",
      }}
    >
      {/* table rail line */}
      <div className="pointer-events-none absolute inset-[4.5cqw] rounded-[6cqw] border border-beige-light/10" />

      {/* card index, top-left */}
      <div
        className={`absolute left-[3.4cqw] top-[2.6cqw] flex flex-col items-center font-serif normal-case leading-none ${suitColor}`}
        aria-hidden="true"
      >
        <span className="text-[6cqw] font-medium tracking-[-0.02em]">{card.rank}</span>
        <span className="mt-[0.6cqw] text-[4.6cqw]">{card.suit}</span>
      </div>

      {/* time + location */}
      <div className="absolute inset-0 flex flex-col items-center justify-center px-[10cqw] text-center">
        {compact ? (
          <div className="text-[12cqw] font-extralight leading-none tracking-[-0.01em]">
            {formatMonthDay(session.startsAt)}
          </div>
        ) : (
          <>
            <div className="text-[3.3cqw] font-light leading-none tracking-[0.14em] text-beige-light/75">
              {formatWeekdayTime(session.startsAt)}
            </div>
            <div className="mt-[2.2cqw] text-[10.5cqw] font-extralight leading-none tracking-[-0.01em]">
              {formatMonthDay(session.startsAt)}
            </div>
            <div className="mt-[3cqw] text-[3.8cqw] font-light leading-tight text-beige-light/80">
              {session.location}
              {session.locationDetail ? (
                <span className="text-beige-light/55"> · {session.locationDetail}</span>
              ) : null}
            </div>
          </>
        )}
      </div>

      {/* YC's duration badge, carrying the Waterloo term instead */}
      <div className="absolute bottom-1.5 right-1 z-30 rounded-md bg-gray-900 px-1 py-0.5 text-xs font-medium leading-4 text-white">
        {termCode(session.startsAt)}
      </div>

      {hover && (
        <div className="absolute inset-0 z-20 bg-black opacity-0 transition-opacity duration-200 group-hover:opacity-30" />
      )}
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SessionTile } from "@/components/SessionTile";
import { site } from "@/data/site";
import { getSession, getSessions, type Session } from "@/data/sessions";
import {
  formatLongDate,
  formatShortDate,
  formatTimeRange,
  joinNames,
  mediaLabel,
  pad2,
  presenterCount,
  termCode,
  youtubeId,
} from "@/lib/format";

export function generateStaticParams() {
  const sessions = getSessions();
  // Cache Components needs at least one param at build time; with no sessions
  // yet, build a stand-in that resolves to the 404 page.
  if (sessions.length === 0) return [{ slug: "__none__" }];
  return sessions.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/sessions/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const session = getSession(slug);
  if (!session) return {};
  return { title: session.title.toLowerCase(), description: session.description.toLowerCase() };
}

export default async function SessionPage({ params }: PageProps<"/sessions/[slug]">) {
  const { slug } = await params;
  const session = getSession(slug);
  if (!session) notFound();

  const all = getSessions();
  const idx = all.findIndex((s) => s.slug === session.slug);
  const upNext = all[idx + 1] ?? all.find((s) => s.slug !== session.slug);
  const more = all.filter((s) => s.slug !== session.slug && s.slug !== upNext?.slug).slice(0, 4);
  const videoId = session.recording ? youtubeId(session.recording) : null;
  const names = [...new Set(session.presenters.map((p) => p.name))];

  return (
    <div className="mx-auto max-w-page px-4 pb-16 pt-6">
      <div className="grid gap-y-12 lg:grid-cols-[minmax(0,661px)_325px] lg:gap-x-14">
        <article className="min-w-0">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center text-xs font-extralight text-ink">
            <Link href="/" className="underline decoration-gray-500 underline-offset-2 transition-all hover:decoration-gray-700">
              Home
            </Link>
            <span className="mx-1">›</span>
            <Link
              href="/sessions"
              className="underline decoration-gray-500 underline-offset-2 transition-all hover:decoration-gray-700"
            >
              Past Sessions
            </Link>
            <span className="mx-1">›</span>
            <span className="truncate">{session.title}</span>
          </nav>

          <div>
            <Link
              href="/sessions"
              className="mb-3 mt-4 inline-block bg-black px-2.5 py-1 text-[11px] font-light leading-[1.2] tracking-[0.05em] text-white"
            >
              Session {pad2(session.number)}
            </Link>
            <h1 className="font-serif text-[32px] font-medium leading-10 tracking-[-0.8px] text-ink">{session.title}</h1>
            <div className="mt-2 text-[15px] text-gray-600">Presented by {joinNames(names)}</div>
          </div>

          <div className="mt-4">
            {videoId ? (
              <iframe
                className="aspect-video w-full"
                src={`https://www.youtube-nocookie.com/embed/${videoId}`}
                title={`${session.title} — recording`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            ) : (
              <SessionTile session={session} hover={false} className="rounded-none" />
            )}
          </div>

          <div className="mb-1 mt-2 flex flex-wrap items-center text-sm leading-5 text-neutral-500">
            <span>{formatLongDate(session.startsAt)}</span>
            <Dot />
            <span>{formatTimeRange(session.startsAt, session.endsAt)}</span>
            <Dot />
            <span>{session.location}</span>
          </div>

          <div className="mt-6 text-lg font-extralight leading-8">
            <p>{session.description}</p>
          </div>

          <section className="mt-12" aria-labelledby="presenters">
            <h2 id="presenters" className="text-xl font-medium leading-7 text-black">
              Presenters
            </h2>
            <ol className="mt-4 border-t border-black/10">
              {session.presenters.map((p, i) => (
                <li key={`${p.name}-${i}`} className="grid grid-cols-[2.25rem_1fr] gap-x-3 border-b border-black/10 py-6">
                  <span className="pt-px text-sm font-light tabular-nums text-neutral-500">{pad2(i + 1)}</span>
                  <div className="min-w-0">
                    <div className="text-sm font-medium leading-5 text-ink">{p.name}</div>
                    <h3 className="mt-1.5 font-serif text-xl font-medium leading-7 tracking-[-0.3px] text-ink">{p.topic}</h3>
                    {p.source ? <div className="mt-1 text-sm leading-5 text-neutral-500">{p.source}</div> : null}
                    {p.media.length > 0 ? (
                      <ul className="mt-3 flex flex-wrap gap-2">
                        {p.media.map((m) => (
                          <li key={m.url}>
                            <a
                              href={m.url}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 rounded-full border border-ink/20 px-3 py-1 text-xs font-normal tracking-[0.02em] text-ink transition-colors hover:border-ink hover:bg-ink hover:text-beige-light"
                            >
                              {mediaLabel(m.kind, m.label)}
                              <span aria-hidden="true">↗</span>
                            </a>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                </li>
              ))}
            </ol>
          </section>
        </article>

        <aside className="min-w-0 lg:pt-[25px]">
          {upNext ? (
            <section>
              <h2>
                <Link href="/sessions" className="text-base font-medium text-black">
                  Up next from {site.name}
                </Link>
              </h2>
              <div className="mt-1">
                <SideItem session={upNext} />
              </div>
            </section>
          ) : null}

          {more.length > 0 ? (
            <section className="mt-4">
              <h2>
                <Link href="/sessions" className="text-base font-medium text-black">
                  More sessions
                </Link>
              </h2>
              <div className="mt-1 space-y-4">
                {more.map((s) => (
                  <SideItem key={s.slug} session={s} />
                ))}
              </div>
            </section>
          ) : null}

          <div className="mt-4 bg-white p-4">
            <div className="text-sm font-medium leading-6 text-black">Session details</div>
            <div className="text-sm leading-6 text-card-red">
              Session {pad2(session.number)} · {termCode(session.startsAt)}
            </div>
            <dl className="mt-3 space-y-2 text-sm leading-6">
              <div>
                <dt className="sr-only">Time</dt>
                <dd>
                  {formatLongDate(session.startsAt)}
                  <br />
                  {formatTimeRange(session.startsAt, session.endsAt)}
                </dd>
              </div>
              <div>
                <dt className="sr-only">Location</dt>
                <dd>
                  {session.location}
                  {session.locationDetail ? `, ${session.locationDetail}` : ""}
                  <br />
                  University of Waterloo
                </dd>
              </div>
            </dl>
          </div>
        </aside>
      </div>
    </div>
  );
}

function Dot() {
  return (
    <span className="mx-2 text-[9px]" aria-hidden="true">
      ●
    </span>
  );
}

function SideItem({ session }: { session: Session }) {
  return (
    <Link href={`/sessions/${session.slug}`} className="group flex">
      <div className="w-[160px] shrink-0">
        <SessionTile session={session} compact />
      </div>
      <div className="ml-2 basis-full">
        <div className="line-clamp-3 overflow-hidden text-sm font-medium leading-tight text-black group-hover:underline">
          {session.title}
        </div>
        <div className="mt-1 flex flex-row flex-wrap items-center text-xs font-thin text-neutral-500">
          <span className="whitespace-nowrap">{presenterCount(session)}</span>
          <span className="mx-1">·</span>
          <span className="whitespace-nowrap">{formatShortDate(session.startsAt)}</span>
        </div>
      </div>
    </Link>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SessionTile } from "@/components/SessionTile";
import { site } from "@/data/site";
import { getSession, getSessions, type Media, type Person, type SessionEntry } from "@/data/sessions";
import {
  formatLongDate,
  formatShortDate,
  formatTimeRange,
  joinNames,
  mediaLabel,
  pad2,
  personName,
  presenterCount,
  termCode,
  xUrl,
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
  const cover = session.photos?.[0];
  return {
    title: session.title.toLowerCase(),
    description: session.description.toLowerCase(),
    openGraph: cover ? { images: [{ url: cover.src, width: cover.width, height: cover.height }] } : undefined,
  };
}

const h2 = "text-xl font-medium leading-7 text-black";

export default async function SessionPage({ params }: PageProps<"/sessions/[slug]">) {
  const { slug } = await params;
  const session = getSession(slug);
  if (!session) notFound();

  const all = getSessions();
  const idx = all.findIndex((s) => s.slug === session.slug);
  const upNext = all[idx + 1] ?? all.find((s) => s.slug !== session.slug);
  const more = all.filter((s) => s.slug !== session.slug && s.slug !== upNext?.slug).slice(0, 4);
  const videoId = session.recording ? youtubeId(session.recording) : null;
  const names = [...new Set(session.presenters.map(personName))];
  const time = formatTimeRange(session);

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
                title={`${session.title}: recording`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            ) : (
              <SessionTile session={session} hover={false} className="rounded-none" />
            )}
          </div>

          <div className="mb-1 mt-2 flex flex-wrap items-center text-sm leading-5 text-neutral-500">
            <span>{formatLongDate(session)}</span>
            {time ? (
              <>
                <Dot />
                <span>{time}</span>
              </>
            ) : null}
            <Dot />
            <span>{session.location}</span>
          </div>

          <div className="mt-6 text-lg font-extralight leading-8">
            <p>{session.description}</p>
          </div>

          {session.links?.length ? <MediaPills media={session.links} className="mt-5" /> : null}

          <section className="mt-12" aria-labelledby="presenters">
            <h2 id="presenters" className={h2}>
              Presenters
            </h2>
            <ol className="mt-4 border-t border-black/10">
              {session.presenters.map((p, i) => (
                <li key={`${personName(p)}-${i}`} className="grid grid-cols-[2.25rem_1fr] gap-x-3 border-b border-black/10 py-6">
                  <span className="pt-px text-sm font-light tabular-nums text-neutral-500">{pad2(i + 1)}</span>
                  <div className="min-w-0">
                    <PersonLine person={p} />
                    <h3 className="mt-1.5 font-serif text-xl font-medium leading-7 tracking-[-0.3px] text-ink">{p.topic}</h3>
                    {p.summary ? <p className="mt-1 text-base font-extralight leading-7">{p.summary}</p> : null}
                    {p.media?.length ? <MediaPills media={p.media} className="mt-3" /> : null}
                  </div>
                </li>
              ))}
            </ol>
          </section>

          {session.photos?.length ? (
            <section className="mt-12" aria-labelledby="photos">
              <h2 id="photos" className={h2}>
                Photos
              </h2>
              <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {session.photos.map((ph) => (
                  <li key={ph.src}>
                    <a href={ph.src} target="_blank" rel="noreferrer" className="group block overflow-hidden rounded-md bg-black/5">
                      <Image
                        src={ph.src}
                        alt={ph.alt}
                        width={ph.width}
                        height={ph.height}
                        sizes="(min-width: 1024px) 160px, (min-width: 640px) 25vw, 50vw"
                        className="aspect-[3/4] h-auto w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          {session.guests?.length ? (
            <section className="mt-12" aria-labelledby="guests">
              <h2 id="guests" className={h2}>
                Also at the table
              </h2>
              <p className="mt-3 text-base font-extralight leading-7">
                {session.guests.map((g, i) => (
                  <span key={`${personName(g)}-${i}`}>
                    {g.x ? (
                      <a
                        href={xUrl(g.x)}
                        target="_blank"
                        rel="noreferrer"
                        className="underline decoration-gray-400 underline-offset-4 transition-colors hover:decoration-ink"
                      >
                        {personName(g)}
                      </a>
                    ) : (
                      personName(g)
                    )}
                    {i < session.guests!.length - 2 ? ", " : i === session.guests!.length - 2 ? " and " : ""}
                  </span>
                ))}
                , thanks for pulling up.
              </p>
            </section>
          ) : null}
        </article>

        <aside className="min-w-0 lg:pt-[25px]">
          {upNext ? (
            <section className="mb-4">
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
            <section className="mb-4">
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

          <div className="bg-white p-4">
            <div className="text-sm font-medium leading-6 text-black">Session details</div>
            <div className="text-sm leading-6 text-card-red">
              Session {pad2(session.number)} · {termCode(session)}
            </div>
            <dl className="mt-3 space-y-2 text-sm leading-6">
              <div>
                <dt className="sr-only">Time</dt>
                <dd>
                  {formatLongDate(session)}
                  {time ? (
                    <>
                      <br />
                      {time}
                    </>
                  ) : null}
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
              <div>
                <dt className="sr-only">Presenters</dt>
                <dd>{presenterCount(session)}</dd>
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

function PersonLine({ person }: { person: Person }) {
  return (
    <div className="flex flex-wrap items-baseline gap-x-2 text-sm leading-5">
      {person.name ? <span className="font-medium text-ink">{person.name}</span> : null}
      {person.x ? (
        <a
          href={xUrl(person.x)}
          target="_blank"
          rel="noreferrer"
          className={person.name ? "text-neutral-500 transition-colors hover:text-ink" : "font-medium text-ink hover:underline"}
        >
          @{person.x}
        </a>
      ) : null}
    </div>
  );
}

function MediaPills({ media, className = "" }: { media: Media[]; className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {media.map((m) => (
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
  );
}

function SideItem({ session }: { session: SessionEntry }) {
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
          <span className="whitespace-nowrap">{formatShortDate(session)}</span>
        </div>
      </div>
    </Link>
  );
}

import Link from "next/link";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";
import { site } from "@/data/site";

const navLink =
  "inline-flex items-center justify-center rounded-md px-3 py-2 text-sm font-normal tracking-[0.025rem] text-ink transition-all duration-200 hover:text-black";

export function JoinButton({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/members"
      className={`flex h-10 items-center justify-center rounded-full bg-black px-5 pb-[2px] font-serif text-sm font-normal italic tracking-[0.015rem] text-white transition-opacity hover:opacity-80 ${className}`}
    >
      Join Us
    </Link>
  );
}

export function SiteHeader() {
  return (
    <header className="relative z-40 bg-beige-light">
      {/* desktop — mirrors YC: links meet at the centered mark, CTA pinned right */}
      <nav className="relative hidden items-center justify-center px-5 py-3 md:flex">
        <div className="flex w-full max-w-[1400px] items-center gap-6 min-[1400px]:gap-10">
          <div className="flex flex-1 items-center justify-end gap-4 min-[1400px]:gap-8">
            <Link href="/sessions" className={navLink}>
              Past Sessions
            </Link>
          </div>
          <div className="flex shrink-0 items-center">
            <Link href="/" title={site.name} className="inline-flex h-10 items-center">
              <span className="sr-only">{site.name}</span>
              <Logo />
            </Link>
          </div>
          <div className="flex flex-1 items-center justify-start gap-4 min-[1400px]:gap-8">
            <Link href="/members" className={navLink}>
              Members
            </Link>
          </div>
        </div>
        <div className="absolute right-5 flex items-center gap-4">
          <JoinButton />
        </div>
      </nav>

      {/* mobile */}
      <nav className="relative flex items-center justify-center px-2 py-2 md:hidden">
        <Link href="/" title={site.name} className="my-1 inline-flex h-10 items-center">
          <span className="sr-only">{site.name}</span>
          <Logo />
        </Link>
        <MobileMenu />
      </nav>
    </header>
  );
}

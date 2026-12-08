import Link from "next/link";
import { Logo } from "./Logo";
import { footerColumns, site } from "@/data/site";

const isExternal = (href: string) => /^https?:\/\//.test(href);

export function SiteFooter() {
  return (
    <footer aria-labelledby="footer-heading" className="bg-black text-beige-light">
      <h2 id="footer-heading" className="sr-only">
        Footer
      </h2>
      <div className="mx-auto max-w-page px-6 py-12 lg:py-16">
        <div className="flex flex-col space-y-8 md:flex-row md:items-start md:justify-between md:space-y-0">
          <div className="flex flex-col items-start md:max-w-xs md:shrink-0">
            <div className="flex flex-row items-center gap-3">
              <Link href="/" title={site.name} className="block h-10 w-10 shrink-0">
                <span className="sr-only">{site.name}</span>
                <Logo />
              </Link>
              <h3 className="text-base font-light text-beige-light">{site.tagline}</h3>
            </div>
          </div>

          <div className="grid grid-cols-2 items-start gap-8 sm:grid-cols-3 md:ml-16 md:gap-16 lg:ml-24 lg:gap-20">
            {footerColumns.map((col) => (
              <div key={col.heading}>
                <h3 className="text-sm font-medium tracking-wider text-beige-light">{col.heading}</h3>
                <ul className="mt-2 space-y-1">
                  {col.links.map((l) => (
                    <li key={l.href}>
                      {isExternal(l.href) ? (
                        <a
                          href={l.href}
                          target="_blank"
                          rel="noreferrer"
                          className="text-sm font-light text-beige-light transition-colors hover:text-white"
                        >
                          {l.label}
                        </a>
                      ) : (
                        <Link
                          href={l.href}
                          className="text-sm font-light text-beige-light transition-colors hover:text-white"
                        >
                          {l.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 border-t border-gray-200 pt-8 md:flex md:items-center md:justify-between">
          {/* where YC keeps its social icons: the four suits */}
          <div className="flex space-x-6 md:order-2" aria-hidden="true">
            {["♠", "♥", "♦", "♣"].map((s) => (
              <span key={s} className="flex h-6 w-6 items-center justify-center text-[22px] leading-none text-[#f5f5ee]">
                {s}
              </span>
            ))}
          </div>
          <p className="mt-8 text-sm font-light text-beige-light md:order-1 md:mt-0">
            © {site.year} {site.name}
          </p>
        </div>
      </div>
    </footer>
  );
}

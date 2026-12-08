"use client";

import Link from "next/link";
import { useState } from "react";

const items = [
  { href: "/sessions", label: "Past Sessions" },
  { href: "/members", label: "Members" },
];

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <>
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((o) => !o)}
        className="absolute right-2 inline-flex items-center justify-center rounded-md bg-white p-2 text-ink focus:outline-hidden focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ink"
      >
        <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-6 w-6" aria-hidden="true">
          {open ? (
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 6l12 12M18 6 6 18" />
          ) : (
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 8h16M4 16h16" />
          )}
        </svg>
      </button>

      {open && (
        <div
          id="mobile-menu"
          className="absolute inset-x-0 top-full z-50 border-t border-black/5 bg-beige-light px-4 pb-6 pt-2 shadow-[0_12px_24px_-12px_rgb(0_0_0/0.15)]"
        >
          <ul className="flex flex-col">
            {items.map((item) => (
              <li key={item.href}>
                <Link href={item.href} onClick={close} className="block py-3 text-base font-normal tracking-[0.025rem] text-ink">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/members"
            onClick={close}
            className="mt-3 flex h-10 items-center justify-center rounded-full bg-black px-5 pb-[2px] font-serif text-sm font-normal italic tracking-[0.015rem] text-white"
          >
            Join Us
          </Link>
        </div>
      )}
    </>
  );
}

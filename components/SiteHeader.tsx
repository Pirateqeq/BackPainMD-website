"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { nav, site } from "@/lib/site";

/**
 * Sticky site header.
 *
 * On the home page it floats transparently over the hero image (white text).
 * On every other page it sits on a solid sand background with dark text.
 */
export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const overHero = pathname === "/";

  const shell = overHero
    ? "absolute inset-x-0 top-0 bg-transparent text-white"
    : "sticky top-0 border-b border-sand-300/60 bg-sand-50/95 text-ink backdrop-blur";

  const linkBase =
    "rounded-full px-3 py-1.5 text-sm transition hover:opacity-100 focus:outline-none focus-visible:ring-2";
  const linkIdle = overHero
    ? "text-white/90 drop-shadow-sm hover:text-white focus-visible:ring-white/70"
    : "text-ink/60 hover:text-ink focus-visible:ring-ink/30";
  const linkActive = overHero
    ? "bg-white/15 text-white"
    : "bg-ink/5 text-ink font-medium";

  return (
    <header className={`z-50 ${shell}`}>
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-4 sm:px-8">
        <Link
          href="/"
          className="text-lg font-medium tracking-tight focus:outline-none focus-visible:underline"
        >
          {site.name}
        </Link>

        {/* Desktop */}
        <nav aria-label="Main" className="hidden gap-1 sm:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
              className={`${linkBase} ${
                pathname === item.href ? linkActive : linkIdle
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          className="sm:hidden"
        >
          <span className="block h-0.5 w-6 bg-current" />
          <span className="mt-1.5 block h-0.5 w-6 bg-current" />
          <span className="mt-1.5 block h-0.5 w-6 bg-current" />
        </button>
      </div>

      {/* Mobile panel */}
      {open && (
        <nav
          id="mobile-nav"
          aria-label="Main"
          className={`flex flex-col gap-1 px-6 pb-5 sm:hidden ${
            overHero ? "" : "border-t border-sand-300/60"
          }`}
        >
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              aria-current={pathname === item.href ? "page" : undefined}
              className={`${linkBase} ${
                pathname === item.href ? linkActive : linkIdle
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}

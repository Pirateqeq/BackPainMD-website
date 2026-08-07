"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { nav, site } from "@/lib/site";

/**
 * Sticky site header. Sits in normal document flow on every page, so it
 * always pushes page content down rather than overlapping it.
 *
 * Its background matches the page behind it: sand-300 on the home page
 * (so the bar melds into the hero) and sand-50 on the inner pages.
 */
export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isHome = pathname === "/";

  const shell = isHome
    ? "bg-sand-300 text-white"
    : "border-b border-sand-300/60 bg-sand-50/95 text-ink backdrop-blur";

  const linkBase =
    "rounded-full px-3 py-1.5 text-sm transition focus:outline-none focus-visible:ring-2";
  const linkIdle = isHome
    ? "text-white/80 hover:text-white focus-visible:ring-white/70"
    : "text-ink/60 hover:text-ink focus-visible:ring-ink/30";
  const linkActive = isHome
    ? "bg-white/15 text-white"
    : "bg-ink/5 font-medium text-ink focus-visible:ring-ink/30";

  // Shared by the desktop row and the mobile panel.
  const links = (onNavigate?: () => void) =>
    nav.map((item) => (
      <Link
        key={item.href}
        href={item.href}
        onClick={onNavigate}
        aria-current={pathname === item.href ? "page" : undefined}
        className={`${linkBase} ${
          pathname === item.href ? linkActive : linkIdle
        }`}
      >
        {item.label}
      </Link>
    ));

  return (
    <header className={`sticky top-0 z-50 ${shell}`}>
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-4 sm:px-8">
        {isHome ? (
          // Spacer keeps the nav right-aligned without repeating the wordmark.
          <span aria-hidden />
        ) : (
          <Link
            href="/"
            className="text-lg font-medium tracking-tight focus:outline-none focus-visible:underline"
          >
            {site.name}
          </Link>
        )}

        <nav aria-label="Main" className="hidden gap-1 sm:flex">
          {links()}
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          className="sm:hidden"
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className={`block h-0.5 w-6 bg-current ${i > 0 ? "mt-1.5" : ""}`}
            />
          ))}
        </button>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Main"
          className={`flex flex-col items-start gap-1 border-t px-6 pb-5 pt-3 sm:hidden ${
            isHome
              ? "border-white/20 bg-sand-300"
              : "border-sand-300/60 bg-sand-50"
          }`}
        >
          {links(() => setOpen(false))}
        </nav>
      )}
    </header>
  );
}

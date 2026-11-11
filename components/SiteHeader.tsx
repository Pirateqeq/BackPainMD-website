"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, site } from "@/lib/site";

/**
 * Sticky site header, 4rem tall (`h-16`).
 *
 * Inner pages: a frosted sand-50 bar in normal document flow.
 *
 * Home page: the hero pulls itself up underneath the header (`-mt-16` in
 * app/page.tsx), so the bar starts fully transparent over the photo. Once the
 * page scrolls, or the mobile menu opens, it fills in with a translucent
 * sand-700 so the white links stay legible over whatever is behind them.
 */
export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const homeSolid = scrolled || open;

  const shell = isHome
    ? `text-white ${homeSolid ? "bg-sand-700/85 backdrop-blur" : "bg-transparent"}`
    : "border-b border-sand-300/60 bg-sand-50/95 text-ink backdrop-blur";

  const linkBase =
    "rounded-full px-3 py-1.5 text-sm transition focus:outline-none focus-visible:ring-2";
  const linkIdle = isHome
    ? "text-white/85 hover:text-white focus-visible:ring-white/70"
    : "text-ink/60 hover:text-ink focus-visible:ring-ink/30";
  const linkActive = isHome
    ? "bg-white/20 text-white"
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

  // Hamburger bars: 2px tall, 8px apart centre-to-centre, so translating the
  // outer bars 8px onto the middle one and rotating them forms an X.
  const bar = "block h-0.5 w-6 rounded-full bg-current transition duration-200";

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${shell}`}
    >
      <div className="mx-auto flex h-16 w-full max-w-5xl items-center justify-between px-6 sm:px-8">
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
          className="-mr-2 flex size-10 flex-col items-center justify-center gap-1.5 sm:hidden"
        >
          <span className={`${bar} ${open ? "translate-y-2 rotate-45" : ""}`} />
          <span className={`${bar} ${open ? "opacity-0" : ""}`} />
          <span
            className={`${bar} ${open ? "-translate-y-2 -rotate-45" : ""}`}
          />
        </button>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Main"
          className={`flex flex-col items-start gap-1 border-t px-6 pb-5 pt-3 sm:hidden ${
            isHome ? "border-white/20" : "border-sand-300/60"
          }`}
        >
          {links(() => setOpen(false))}
        </nav>
      )}
    </header>
  );
}

import Link from "next/link";
import type { ReactNode } from "react";
import { nav, site } from "@/lib/site";

const link =
  "underline decoration-sand-100/30 underline-offset-4 transition hover:decoration-sand-50 " +
  "focus:outline-none focus-visible:rounded focus-visible:ring-2 focus-visible:ring-sand-100/60";

function Column({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="text-[11px] font-medium uppercase tracking-[0.12em] text-sand-300">
        {title}
      </h2>
      <div className="mt-4 space-y-2 text-sm leading-relaxed">{children}</div>
    </div>
  );
}

/** Site-wide footer: contact details, hours, and page links. */
export default function SiteFooter() {
  return (
    <footer className="bg-sand-700 text-sand-50">
      <div className="mx-auto w-full max-w-5xl px-6 pt-14 pb-10 sm:px-8 sm:pt-16">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-[1.4fr_1fr_1fr_0.8fr]">
          <div className="col-span-2 lg:col-span-1">
            <p className="text-lg font-medium tracking-tight">{site.name}</p>
            <p className="mt-2 text-sm text-sand-100">{site.tagline}</p>
          </div>

          <Column title="Visit">
            <a
              href={site.address.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`block ${link}`}
            >
              {/* "4500 Satellite Blvd, Suite 1140" → one line each, so the
                  narrow mobile column never breaks inside "Suite 1140". */}
              {site.address.streetAddress.split(", ").map((part) => (
                <span key={part} className="block">
                  {part}
                </span>
              ))}
              {site.address.locality}, {site.address.region}{" "}
              {site.address.postalCode}
            </a>
            <p className="text-sand-100">{site.hours}</p>
          </Column>

          <Column title="Contact">
            <p>
              <span className="text-sand-100">Phone </span>
              <a href={site.phone.href} className={link}>
                {site.phone.display}
              </a>
            </p>
            <p>
              <span className="text-sand-100">Fax </span>
              {site.fax.display}
            </p>
            <p>
              <a href={site.email.href} className={link}>
                {site.email.display}
              </a>
            </p>
          </Column>

          <Column title="Pages">
            <nav aria-label="Footer">
              <ul className="space-y-2">
                {nav.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sand-100 transition hover:text-white focus:outline-none focus-visible:rounded focus-visible:ring-2 focus-visible:ring-sand-100/60"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </Column>
        </div>

        <p className="mt-12 border-t border-sand-100/15 pt-6 text-xs text-sand-300">
          &copy; {new Date().getFullYear()} {site.name}
        </p>
      </div>
    </footer>
  );
}

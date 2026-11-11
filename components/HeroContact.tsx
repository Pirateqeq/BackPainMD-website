import { site } from "@/lib/site";

const link =
  "underline decoration-white/30 underline-offset-4 transition hover:decoration-white " +
  "focus:outline-none focus-visible:rounded focus-visible:ring-2 focus-visible:ring-white/70";

/**
 * Address and email as one quiet line under the hero. The phone number is
 * left out here because the hero's primary button already dials it.
 */
export default function HeroContact() {
  return (
    <address className="flex flex-col items-center gap-2 text-sm not-italic text-white/90 sm:flex-row sm:justify-center sm:gap-0">
      <a
        href={site.address.mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={link}
      >
        {site.address.line}
      </a>
      <span aria-hidden className="hidden px-3 text-white/40 sm:inline">
        |
      </span>
      <a href={site.email.href} className={link}>
        {site.email.display}
      </a>
    </address>
  );
}

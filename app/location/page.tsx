import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Location & Contact",
  description: `${site.name} is located at ${site.address.line}. ${site.hours}. Call ${site.phone.display}.`,
};

function DetailRow({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="border-b border-sand-300 py-5">
      <dt className="text-[11px] font-medium uppercase tracking-[0.12em] text-ink/45">
        {label}
      </dt>
      <dd className="mt-2 text-base text-ink/85">{children}</dd>
    </div>
  );
}

export default function LocationPage() {
  return (
    <PageShell
      title="Location & contact"
      lead="Our clinic is in Duluth, Georgia, with same-day appointments available seven days a week."
    >
      <div>
        <div className="max-w-2xl">
          <dl className="border-t border-sand-300">
            <DetailRow label="Address">
              <a
                href={site.address.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-sand-300 underline-offset-4 transition hover:decoration-ink"
              >
                {site.address.streetAddress}
                <br />
                {site.address.locality}, {site.address.region}{" "}
                {site.address.postalCode}
              </a>
            </DetailRow>

            <DetailRow label="Phone">
              <a
                href={site.phone.href}
                className="underline decoration-sand-300 underline-offset-4 transition hover:decoration-ink"
              >
                {site.phone.display}
              </a>
            </DetailRow>

            <DetailRow label="Fax">{site.fax.display}</DetailRow>

            <DetailRow label="Email">
              <a
                href={site.email.href}
                className="underline decoration-sand-300 underline-offset-4 transition hover:decoration-ink"
              >
                {site.email.display}
              </a>
            </DetailRow>

            <DetailRow label="Hours">{site.hours}</DetailRow>
          </dl>

          <ul className="mt-10 space-y-2">
            {site.highlights.map((item) => (
              <li
                key={item}
                className="flex items-baseline gap-3 text-[15px] text-ink/80"
              >
                <span aria-hidden className="text-sand-500">
                  &middot;
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href={site.phone.href}
              className="rounded-full bg-ink px-6 py-3 text-[11px] font-medium uppercase tracking-[0.06em] text-white transition hover:opacity-90"
            >
              Call {site.phone.display}
            </a>
            <a
              href={site.address.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-ink/20 px-6 py-3 text-[11px] font-medium uppercase tracking-[0.06em] text-ink transition hover:bg-sand-100"
            >
              Open in Maps
            </a>
          </div>
        </div>
      </div>
    </PageShell>
  );
}

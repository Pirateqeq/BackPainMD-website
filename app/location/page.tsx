import type { Metadata } from "next";
import type { ReactNode } from "react";
import PageShell from "@/components/PageShell";
import BulletList from "@/components/BulletList";
import Button from "@/components/Button";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Location & Contact",
  alternates: { canonical: "/location" },
  description: `${site.name} is located at ${site.address.line}. ${site.hours}. Call ${site.phone.display}.`,
};

const inlineLink =
  "underline decoration-sand-300 underline-offset-4 transition hover:decoration-ink";

function DetailRow({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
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
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-14">
        <div>
          <dl className="border-t border-sand-300">
            <DetailRow label="Address">
              <a
                href={site.address.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={inlineLink}
              >
                {site.address.streetAddress}
                <br />
                {site.address.locality}, {site.address.region}{" "}
                {site.address.postalCode}
              </a>
            </DetailRow>

            <DetailRow label="Phone">
              <a href={site.phone.href} className={inlineLink}>
                {site.phone.display}
              </a>
            </DetailRow>

            <DetailRow label="Fax">{site.fax.display}</DetailRow>

            <DetailRow label="Email">
              <a href={site.email.href} className={inlineLink}>
                {site.email.display}
              </a>
            </DetailRow>

            <DetailRow label="Hours">{site.hours}</DetailRow>
          </dl>

          <BulletList items={site.highlights} className="mt-10 space-y-2" />

          <div className="mt-10 flex flex-wrap gap-3">
            <Button href={site.phone.href}>Call {site.phone.display}</Button>
            <Button href={site.address.mapsUrl} variant="secondary">
              Open in Maps
            </Button>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-sand-100 bg-sand-100 shadow-[0_1px_2px_rgb(0_0_0/0.03)]">
          <iframe
            src={site.address.embedUrl}
            title={`Map showing ${site.name} at ${site.address.line}`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="block aspect-4/3 h-full w-full lg:aspect-auto lg:min-h-[28rem]"
          />
        </div>
      </div>
    </PageShell>
  );
}

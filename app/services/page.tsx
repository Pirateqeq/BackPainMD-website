import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import {
  conditionGroups,
  otherProcedures,
  procedures,
  site,
} from "@/lib/site";

export const metadata: Metadata = {
  title: "Services & Injections",
  description: `Outpatient pain procedures including ${procedures
    .slice(0, 4)
    .map((p) => p.name)
    .join(", ")} and more.`,
};

export default function ServicesPage() {
  return (
    <PageShell title="Services & injections">
      <div className="space-y-16 sm:space-y-20">
        <section>
          <h2 className="text-xl font-medium tracking-tight sm:text-2xl">
            Outpatient treatments
          </h2>

          <dl className="mt-8 grid gap-x-12 gap-y-10 sm:grid-cols-2">
            {procedures.map((procedure) => (
              <div key={procedure.name}>
                <dt className="border-b border-sand-300 pb-2 text-base font-medium text-ink">
                  {procedure.name}
                </dt>
                <dd className="mt-3 text-[15px] leading-relaxed text-ink/75">
                  {"subtitle" in procedure && procedure.subtitle && (
                    <span className="mb-1 block text-sm text-ink/50">
                      {procedure.subtitle}
                    </span>
                  )}
                  {procedure.description}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section>
          <h2 className="text-xl font-medium tracking-tight sm:text-2xl">
            Other procedures
          </h2>
          <ul className="mt-6 sm:columns-2 sm:gap-x-12">
            {otherProcedures.map((item) => (
              <li
                key={item}
                className="mb-2 flex break-inside-avoid items-baseline gap-3 text-[15px] text-ink/80"
              >
                <span aria-hidden className="text-sand-500">
                  &middot;
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-medium tracking-tight sm:text-2xl">
            Conditions we treat
          </h2>

          <div className="mt-8 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {conditionGroups.map((group) => (
              <div key={group.title}>
                <h3 className="border-b border-sand-300 pb-2 text-[15px] font-medium text-ink">
                  {group.title}
                </h3>
                <ul className="mt-3 space-y-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-baseline gap-2.5 text-[15px] leading-snug text-ink/75"
                    >
                      <span aria-hidden className="text-sand-500">
                        &middot;
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl bg-sand-100 px-6 py-10 text-center sm:px-12">
          <h2 className="text-xl font-medium tracking-tight sm:text-2xl">
            Not sure which applies to you?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-balance text-[15px] leading-relaxed text-ink/70">
            Same-day appointments are available seven days a week, with
            multilingual support{" "}
            <span className="whitespace-nowrap">on-site</span>.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <a
              href={site.phone.href}
              className="rounded-full bg-ink px-6 py-3 text-[11px] font-medium uppercase tracking-[0.06em] text-white transition hover:opacity-90"
            >
              Call {site.phone.display}
            </a>
            <Link
              href="/location"
              className="rounded-full border border-ink/20 px-6 py-3 text-[11px] font-medium uppercase tracking-[0.06em] text-ink transition hover:bg-sand-50"
            >
              Get directions
            </Link>
          </div>
        </section>
      </div>
    </PageShell>
  );
}

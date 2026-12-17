import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import SectionHeading from "@/components/SectionHeading";
import BulletList from "@/components/BulletList";
import Button from "@/components/Button";
import { conditionGroups, otherProcedures, procedures, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services & Injections",
  alternates: { canonical: "/services" },
  description: `Outpatient pain procedures including ${procedures
    .slice(0, 4)
    .map((p) => p.name)
    .join(", ")} and more.`,
};

/** Shared card surface for procedures and condition groups. */
const card =
  "rounded-2xl border border-sand-100 bg-white/70 p-6 shadow-[0_1px_2px_rgb(0_0_0/0.03)] sm:p-7";

export default function ServicesPage() {
  return (
    <PageShell title="Services & injections">
      <div className="space-y-16 sm:space-y-20">
        <section>
          <SectionHeading>Outpatient treatments</SectionHeading>

          <dl className="mt-8 grid gap-4 sm:grid-cols-2 sm:gap-5">
            {procedures.map((procedure) => (
              <div key={procedure.name} className={card}>
                <dt className="text-base font-medium text-ink">
                  {procedure.name}
                  {"subtitle" in procedure && (
                    <span className="mt-1 block text-sm font-normal text-ink/50">
                      {procedure.subtitle}
                    </span>
                  )}
                </dt>
                <dd className="mt-3 text-[15px] leading-relaxed text-ink/75">
                  {procedure.description}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section>
          <SectionHeading>Other procedures</SectionHeading>
          <BulletList
            items={otherProcedures}
            className="mt-6 sm:columns-2 sm:gap-x-12"
            itemClassName="mb-2 break-inside-avoid text-[15px] text-ink/80"
          />
        </section>

        <section>
          <SectionHeading>Conditions we treat</SectionHeading>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {conditionGroups.map((group) => (
              <div key={group.title} className={card}>
                <h3 className="text-base font-medium text-ink">
                  {group.title}
                </h3>
                <BulletList
                  items={group.items}
                  className="mt-3 space-y-2"
                  itemClassName="text-[15px] leading-snug text-ink/75"
                />
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl bg-sand-100 px-6 py-10 text-center sm:px-12">
          <SectionHeading>Not sure which applies to you?</SectionHeading>
          <p className="mx-auto mt-3 max-w-xl text-balance text-[15px] leading-relaxed text-ink/70">
            Same-day appointments are available seven days a week, with
            multilingual support{" "}
            <span className="whitespace-nowrap">on-site</span>.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Button href={site.phone.href}>Call {site.phone.display}</Button>
            <Button href="/location" variant="secondary">
              Get directions
            </Button>
          </div>
        </section>
      </div>
    </PageShell>
  );
}

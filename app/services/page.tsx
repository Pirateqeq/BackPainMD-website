import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import SectionHeading from "@/components/SectionHeading";
import BulletList from "@/components/BulletList";
import Button from "@/components/Button";
import { conditionGroups, otherProcedures, procedures, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services & Injections",
  description: `Outpatient pain procedures including ${procedures
    .slice(0, 4)
    .map((p) => p.name)
    .join(", ")} and more.`,
};

const rule = "border-b border-sand-300 pb-2 font-medium text-ink";

export default function ServicesPage() {
  return (
    <PageShell title="Services & injections">
      <div className="space-y-16 sm:space-y-20">
        <section>
          <SectionHeading>Outpatient treatments</SectionHeading>

          <dl className="mt-8 grid gap-x-12 gap-y-10 sm:grid-cols-2">
            {procedures.map((procedure) => (
              <div key={procedure.name}>
                <dt className={`text-base ${rule}`}>{procedure.name}</dt>
                <dd className="mt-3 text-[15px] leading-relaxed text-ink/75">
                  {"subtitle" in procedure && (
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
          <SectionHeading>Other procedures</SectionHeading>
          <BulletList
            items={otherProcedures}
            className="mt-6 sm:columns-2 sm:gap-x-12"
            itemClassName="mb-2 break-inside-avoid text-[15px] text-ink/80"
          />
        </section>

        <section>
          <SectionHeading>Conditions we treat</SectionHeading>

          <div className="mt-8 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {conditionGroups.map((group) => (
              <div key={group.title}>
                <h3 className={`text-[15px] ${rule}`}>{group.title}</h3>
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

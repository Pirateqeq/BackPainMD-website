import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import { about, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: about.mission,
};

export default function AboutPage() {
  return (
    <PageShell
      title="About the clinic"
      lead="Complete spine care and pain management, delivered by a double board-certified Anesthesiology and Pain Management physician."
    >
      <div>
        <div className="max-w-2xl space-y-12">
          <section>
            <h2 className="text-xl font-medium tracking-tight sm:text-2xl">
              Our mission
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink/80">
              {about.mission}
            </p>

            <p className="mt-6 text-base leading-relaxed text-ink/80">
              {about.prioritiesIntro}
            </p>
            <ul className="mt-3 space-y-2">
              {about.priorities.map((item) => (
                <li
                  key={item}
                  className="flex items-baseline gap-3 text-base text-ink/80"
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
              Our approach
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink/80">
              {about.approach}
            </p>
          </section>

          <section>
            <h2 className="text-xl font-medium tracking-tight sm:text-2xl">
              Working with your care team
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink/80">
              {about.partnersIntro}
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {about.partners.map((partner) => (
                <li
                  key={partner}
                  className="rounded-full bg-sand-100 px-4 py-1.5 text-sm text-ink/80"
                >
                  {partner}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-medium tracking-tight sm:text-2xl">
              What to expect
            </h2>
            <ul className="mt-4 space-y-2">
              {site.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-baseline gap-3 text-base text-ink/80"
                >
                  <span aria-hidden className="text-sand-500">
                    &middot;
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/services"
                className="rounded-full bg-ink px-6 py-3 text-[11px] font-medium uppercase tracking-[0.06em] text-white transition hover:opacity-90"
              >
                View services
              </Link>
              <a
                href={site.phone.href}
                className="rounded-full border border-ink/20 px-6 py-3 text-[11px] font-medium uppercase tracking-[0.06em] text-ink transition hover:bg-sand-100"
              >
                Call {site.phone.display}
              </a>
            </div>
          </section>
        </div>
      </div>
    </PageShell>
  );
}

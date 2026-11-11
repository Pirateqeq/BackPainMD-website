import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import SectionHeading from "@/components/SectionHeading";
import BulletList from "@/components/BulletList";
import Button from "@/components/Button";
import Image from "next/image";
import WhiteCoat from "@/assets/kurokawa-white-coat.webp";
import { about, physician, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  alternates: { canonical: "/about" },
  description: about.mission,
};

const body = "text-base leading-relaxed text-ink/80";

export default function AboutPage() {
  return (
    <PageShell title="About the clinic">
      {/* Physician card: right column on desktop, compact row at the top on mobile. */}
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-16">
        <figure className="grid grid-cols-[7.5rem_1fr] items-center gap-5 lg:order-2 lg:block lg:self-start">
          <Image
            src={WhiteCoat}
            alt={physician.name}
            className="h-auto w-full rounded-2xl"
          />
          <figcaption className="text-lg font-medium tracking-tight lg:mt-5">
            {physician.name}
          </figcaption>
        </figure>
        <div className="max-w-2xl space-y-12 lg:order-1">
          <section>
            <SectionHeading>Our mission</SectionHeading>
            <p className={`mt-4 ${body}`}>{about.mission}</p>
            <p className={`mt-6 ${body}`}>{about.prioritiesIntro}</p>
            <BulletList
              items={about.priorities}
              className="mt-3 space-y-2"
              itemClassName="text-base text-ink/80"
            />
          </section>

          <section>
            <SectionHeading>Our approach</SectionHeading>
            <p className={`mt-4 ${body}`}>{about.approach}</p>
          </section>

          <section>
            <SectionHeading>Working with your care team</SectionHeading>
            <p className={`mt-4 ${body}`}>{about.partnersIntro}</p>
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

          <div className="flex flex-wrap gap-3">
            <Button href="/services">View services</Button>
            <Button href={site.phone.href} variant="secondary">
              Call {site.phone.display}
            </Button>
          </div>
        </div>
      </div>
    </PageShell>
  );
}

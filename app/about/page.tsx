import type { Metadata } from "next";
import Image from "next/image";
import PageShell from "@/components/PageShell";
import SectionHeading from "@/components/SectionHeading";
import BulletList from "@/components/BulletList";
import Button from "@/components/Button";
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
      <div className="space-y-16 sm:space-y-20">
        <div className="max-w-2xl space-y-12">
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
        </div>

        {/*
          Physician bio. One grid, two arrangements:
          - mobile: small photo beside the name, bio full width below;
          - desktop: name and bio on the left, photo in a right-hand column.
          `id` is the target of the "full bio" link on the home page;
          `scroll-mt` keeps the heading clear of the sticky header.
        */}
        <section
          id="physician"
          className="grid scroll-mt-24 grid-cols-[7.5rem_1fr] gap-x-5 gap-y-6 border-t border-sand-300 pt-12 sm:pt-16 lg:grid-cols-[minmax(0,42rem)_17rem] lg:justify-between lg:gap-x-16 lg:gap-y-0"
        >
          <Image
            src={WhiteCoat}
            alt={physician.name}
            className="col-start-1 row-start-1 h-auto w-full rounded-2xl lg:col-start-2 lg:row-span-2"
          />
          <div className="col-start-2 row-start-1 self-center lg:col-start-1 lg:self-start">
            <SectionHeading>{physician.name}</SectionHeading>
          </div>
          <div className="col-span-2 row-start-2 space-y-5 lg:col-span-1 lg:col-start-1 lg:mt-4">
            {physician.bio.map((paragraph) => (
              <p key={paragraph.slice(0, 40)} className={body}>
                {paragraph}
              </p>
            ))}
          </div>
        </section>

        <div className="flex flex-wrap gap-3">
          <Button href="/services">View services</Button>
          <Button href={site.phone.href} variant="secondary">
            Call {site.phone.display}
          </Button>
        </div>
      </div>
    </PageShell>
  );
}

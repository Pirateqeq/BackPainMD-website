import HeroBackground from "@/components/HeroBackground";
import HeroHeading from "@/components/HeroHeading";
import ServiceList from "@/components/ServiceList";
import HeroContact from "@/components/HeroContact";
import Button from "@/components/Button";
import StructuredData from "@/components/StructuredData";
import PhysicianFeature from "@/components/PhysicianFeature";
import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

/**
 * From the `sm` breakpoint up, the hero fills the viewport (on phones it is
 * only as tall as its content, so the physician card follows straight after
 * the contact line). It slides up under the sticky 4rem SiteHeader
 * (`-mt-16`), so the header can sit transparently over the photo. The extra
 * top padding keeps the content clear of it.
 *
 * The physician card shares the hero's wrapper, so the background photo runs
 * on behind it instead of ending in a hard edge.
 */
export default function Home() {
  return (
    <main className="-mt-16">
      <div className="relative overflow-hidden bg-sand-500">
        <HeroBackground />

        <div className="relative z-10 mx-auto flex w-full sm:min-h-dvh max-w-3xl flex-col items-center px-6 pt-28 pb-16 text-center sm:px-8 sm:pt-36 sm:pb-20">
          <HeroHeading />

          <div className="mt-8 flex flex-wrap justify-center gap-3 sm:mt-10">
            <Button href={site.phone.href} variant="light">
              Call {site.phone.display}
            </Button>
            <Button href={site.address.mapsUrl} variant="lightOutline">
              Get directions
            </Button>
          </div>

          <div className="mt-12 sm:mt-14">
            <ServiceList />
          </div>

          <div className="mt-auto w-full pt-12 sm:pt-14">
            <HeroContact />
          </div>
        </div>

        <PhysicianFeature />
      </div>

      <StructuredData />
    </main>
  );
}

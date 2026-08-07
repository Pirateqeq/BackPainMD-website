import HeroBackground from "@/components/HeroBackground";
import HeroHeading from "@/components/HeroHeading";
import ServiceList from "@/components/ServiceList";
import ContactPills from "@/components/ContactPills";
import StructuredData from "@/components/StructuredData";

/**
 * SiteHeader sits above this page in normal flow and is 4rem tall, so the
 * hero targets `100dvh - 4rem` to fill exactly one viewport without
 * introducing a stray scrollbar.
 */
export default function Home() {
  return (
    <main className="relative min-h-[calc(100dvh-4rem)] overflow-hidden bg-sand-500">
      <HeroBackground />

      <div className="relative z-10 mx-auto flex min-h-[calc(100dvh-4rem)] w-full max-w-3xl flex-col items-center px-6 pt-12 pb-16 text-center sm:px-8 sm:pt-20 sm:pb-20">
        <HeroHeading />

        <div className="mt-8 sm:mt-12">
          <ServiceList />
        </div>

        <div className="mt-12 w-full max-w-md sm:mt-14 sm:max-w-none">
          <ContactPills />
        </div>
      </div>

      <StructuredData />
    </main>
  );
}

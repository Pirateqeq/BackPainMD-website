import HeroBackground from "@/components/HeroBackground";
import HeroHeading from "@/components/HeroHeading";
import ServiceList from "@/components/ServiceList";
import ContactPills from "@/components/ContactPills";
import StructuredData from "@/components/StructuredData";

export default function Home() {
  return (
    <main className="relative min-h-dvh overflow-hidden bg-sand-500">
      <HeroBackground />

      <div className="relative z-10 mx-auto flex min-h-dvh w-full max-w-3xl flex-col items-center px-6 pt-24 pb-16 text-center sm:px-8 sm:pt-32 sm:pb-20">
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

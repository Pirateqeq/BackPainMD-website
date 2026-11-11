import Image from "next/image";
import Scrubs from "@/assets/kurokawa-scrubs.webp";
import { physician } from "@/lib/site";

/** Home page band introducing the physician, below the hero. */
export default function PhysicianFeature() {
  return (
    <section className="bg-sand-50 text-ink">
      <div className="mx-auto grid w-full max-w-5xl items-center gap-8 px-6 py-16 sm:grid-cols-[15rem_1fr] sm:gap-12 sm:px-8 sm:py-24 lg:grid-cols-[18rem_1fr] lg:gap-16">
        <Image
          src={Scrubs}
          alt={physician.name}
          className="mx-auto h-auto w-full max-w-xs rounded-2xl sm:max-w-none"
        />
        <h2 className="text-center text-3xl font-normal tracking-tight sm:text-left sm:text-4xl">
          {physician.name}
        </h2>
      </div>
    </section>
  );
}

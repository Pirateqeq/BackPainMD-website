import Image from "next/image";
import Scrubs from "@/assets/kurokawa-scrubs.webp";
import Button from "./Button";
import { physician } from "@/lib/site";

/**
 * Frosted card introducing the physician. Sits inside the home hero, below
 * the contact line, so the sand photo continues behind it with no hard edge.
 * Shows the first paragraph of the bio; the full bio is on the About page.
 */
export default function PhysicianFeature() {
  return (
    <section className="relative z-10 mx-auto w-full max-w-5xl px-6 pb-20 text-ink sm:px-8 sm:pb-28">
      <div className="grid items-center gap-8 rounded-3xl bg-white/70 p-6 shadow-lg backdrop-blur-md sm:grid-cols-[15rem_1fr] sm:gap-12 sm:p-10 lg:grid-cols-[18rem_1fr] lg:gap-16">
        <Image
          src={Scrubs}
          alt={physician.name}
          className="mx-auto h-auto w-full max-w-xs rounded-2xl sm:max-w-none"
        />
        <div className="text-center sm:text-left">
          <h2 className="text-3xl font-normal tracking-tight sm:text-4xl">
            {physician.name}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink/75 sm:text-lg">
            {physician.bio[0]}
          </p>
          <div className="mt-7">
            <Button href="/about#physician">Read full bio</Button>
          </div>
        </div>
      </div>
    </section>
  );
}

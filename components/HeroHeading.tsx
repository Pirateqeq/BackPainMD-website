import { site } from "@/lib/site";

/** Practice name + tagline. */
export default function HeroHeading() {
  return (
    <header className="flex flex-col items-center">
      <h1 className="text-[2.75rem] font-normal leading-none tracking-tight text-white drop-shadow-sm sm:text-6xl md:text-7xl">
        {site.name}
      </h1>
      <p className="mt-4 text-base font-light text-white/95 sm:mt-5 sm:text-xl md:text-2xl">
        {site.tagline}
      </p>
    </header>
  );
}

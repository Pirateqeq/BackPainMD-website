import Image from "next/image";
import BGImage from "@/public/bg_image.jpg"

/**
 * Full-bleed background render plus a subtle scrim that keeps white text
 * legible over the lighter areas of the image.
 *
 * Expects the render at `public/hero.jpg`.
 */
export default function HeroBackground() {
  return (
    <>
      <Image
        src={BGImage}
        alt=""
        fill
        priority
        quality={90}
        sizes="100vw"
        className="object-cover object-center"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-linear-to-b from-black/30 via-black/25 to-black/40"
      />
    </>
  );
}

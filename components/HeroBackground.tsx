import Image from "next/image";
import BGImage from "@/assets/bg_image.webp";

/**
 * Full-bleed background render plus a scrim that keeps white text legible
 * over the lighter areas of the image.
 *
 * The source lives in `assets/` rather than `public/` on purpose: a static
 * import is emitted to `_next/static/media` with a content hash, while
 * anything in `public/` is *also* copied verbatim, so keeping it there
 * shipped the same file twice under two URLs.
 *
 * `next.config.ts` sets `images.unoptimized`, so next/image renders a plain
 * <img> with no srcset — `quality` and `sizes` below are inert under that
 * config and kept only for if an image loader is introduced later (they do
 * not re-encode the file). In practice every device downloads this one file
 * at full size, so its encoding is the whole performance story: compress
 * any replacement before committing it.
 *
 * On the home page this also sits behind the physician card, since the card
 * shares the hero's wrapper.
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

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
 * config and kept only for if an image loader is introduced later. In
 * practice that means every device downloads this one file at full size, so
 * its encoding is the whole performance story: WebP q80, which measured as
 * the largest file still clearing Google's 2.5s LCP threshold on mobile.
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

import type { MetadataRoute } from "next";
import { nav, site } from "@/lib/site";

/** Required by `output: "export"`: generate this file once, at build time. */
export const dynamic = "force-static";

/** One entry per page in the main navigation. Generated at build time. */
export default function sitemap(): MetadataRoute.Sitemap {
  return nav.map((item) => ({
    url: `${site.url}${item.href === "/" ? "" : item.href}`,
    changeFrequency: "monthly",
    priority: item.href === "/" ? 1 : 0.8,
  }));
}

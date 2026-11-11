import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

/** Required by `output: "export"`: generate this file once, at build time. */
export const dynamic = "force-static";

/** Allow all crawlers and point them at the sitemap. Generated at build time. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${site.url}/sitemap.xml`,
  };
}

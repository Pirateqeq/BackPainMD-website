import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import Button from "@/components/Button";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Page not found",
  // Overrides the site-wide "index, follow" from app/layout.tsx. (Next.js
  // also adds its own noindex here; the repeat is harmless.)
  robots: { index: false },
};

/** Shown for any URL that doesn't match a page (exported as 404.html). */
export default function NotFound() {
  return (
    <PageShell
      title="Page not found"
      lead="The page you're looking for doesn't exist or may have moved."
    >
      <div className="flex flex-wrap gap-3">
        <Button href="/">Back to home</Button>
        <Button href={site.phone.href} variant="secondary">
          Call {site.phone.display}
        </Button>
      </div>
    </PageShell>
  );
}

import { site } from "@/lib/site";

/** schema.org MedicalClinic markup — helps local search surface the practice. */
export default function StructuredData() {
  const json = {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    name: site.name,
    description: site.tagline,
    telephone: site.phone.display,
    email: site.email.display,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.streetAddress,
      addressLocality: site.address.locality,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: "US",
    },
    hasMap: site.address.mapsUrl,
    availableService: site.services.map((name) => ({
      "@type": "MedicalProcedure",
      name,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(json) }}
    />
  );
}

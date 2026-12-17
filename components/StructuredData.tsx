import Scrubs from "@/assets/kurokawa-scrubs.webp";
import { physician, site } from "@/lib/site";

/** schema.org MedicalClinic markup — helps local search surface the practice. */
export default function StructuredData() {
  const json = {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    name: site.name,
    description: site.tagline,
    url: site.url,
    // E.164 form of the number in `site.phone.href` ("tel:+1…").
    telephone: site.phone.href.replace("tel:", ""),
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
    employee: {
      "@type": "Person",
      name: physician.personName,
      honorificSuffix: physician.credential,
      jobTitle: "Physician",
      description: physician.bio[0],
      image: `${site.url}${Scrubs.src}`,
      url: `${site.url}/about#physician`,
      alumniOf: physician.education.map((name) => ({
        "@type": "EducationalOrganization",
        name,
      })),
      memberOf: physician.memberships.map((name) => ({
        "@type": "Organization",
        name,
      })),
    },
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

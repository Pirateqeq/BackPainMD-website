/**
 * Single source of truth for all site copy and contact details.
 * Edit here — every component reads from this object.
 */
export const site = {
  name: "Back Pain MD",
  tagline: "Personal Injury & Car Accidents",
  services: [
    "Medication Management",
    "Epidural Steroid Injection",
    "SI Joint Injections",
    "Facet Joint Injection",
    "Peripheral Joint Injections",
    "Radio Frequency Ablation (RFA)",
    "Nerve Blocks",
    "Platelet-Rich Plasma (PRP)",
    "Spinal Cord Stimulation",
  ],
  address: {
    line: "4500 Satellite Blvd, Suite 1140, Duluth, GA 30096",
    streetAddress: "4500 Satellite Blvd, Suite 1140",
    locality: "Duluth",
    region: "GA",
    postalCode: "30096",
    mapsUrl:
      "https://maps.google.com/?q=4500+Satellite+Blvd+Suite+1140+Duluth+GA+30096",
  },
  phone: { display: "678-404-7643", href: "tel:+16784047643" },
  email: { display: "admin@backpainmd.org", href: "mailto:admin@backpainmd.org" },
} as const;

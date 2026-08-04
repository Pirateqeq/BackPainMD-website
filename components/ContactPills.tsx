import { site } from "@/lib/site";
import Pill from "./Pill";

/** Address, phone, and email — each a working link. */
export default function ContactPills() {
  return (
    <address className="flex w-full flex-col items-center gap-5 not-italic sm:gap-3">
      <Pill
        href={site.address.mapsUrl}
        label={`Open ${site.address.line} in Google Maps`}
        className="w-full sm:w-auto"
      >
        {site.address.line}
      </Pill>
      <Pill href={site.phone.href} label={`Call ${site.phone.display}`}>
        {site.phone.display}
      </Pill>
      <Pill href={site.email.href} label={`Email ${site.email.display}`}>
        {site.email.display}
      </Pill>
    </address>
  );
}
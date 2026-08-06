import { site } from "@/lib/site";

/** Left-aligned bulleted service list inside a centered column. */
export default function ServiceList() {
  return (
    <ul aria-label="Services offered" className="space-y-3.5 text-left sm:space-y-3">
      {site.services.map((service) => (
        <li
          key={service}
          className="flex items-baseline gap-3 text-[15px] text-white/95 sm:text-lg"
        >
          <span aria-hidden className="text-white/70">
            &middot;
          </span>
          <span>{service}</span>
        </li>
      ))}
    </ul>
  );
}
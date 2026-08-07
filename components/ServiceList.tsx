import BulletList from "./BulletList";
import { site } from "@/lib/site";

/** Left-aligned bulleted service list inside a centered column. */
export default function ServiceList() {
  return (
    <BulletList
      items={site.services}
      label="Services offered"
      className="space-y-3.5 text-left sm:space-y-3"
      itemClassName="text-[15px] text-white/95 sm:text-lg"
      dotClassName="text-white/70"
    />
  );
}

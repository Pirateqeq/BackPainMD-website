/**
 * The middot-prefixed list used throughout the site.
 * Replaces five near-identical inline copies.
 */
export default function BulletList({
  items,
  label,
  className = "space-y-2",
  itemClassName = "text-[15px] text-ink/80",
  dotClassName = "text-sand-500",
}: {
  items: readonly string[];
  /** aria-label, when the list needs naming for screen readers. */
  label?: string;
  className?: string;
  itemClassName?: string;
  dotClassName?: string;
}) {
  return (
    <ul aria-label={label} className={className}>
      {items.map((item) => (
        <li key={item} className={`flex items-baseline gap-3 ${itemClassName}`}>
          <span aria-hidden className={dotClassName}>
            &middot;
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/**
 * The dot-bulleted list used throughout the site. The dot takes its colour
 * from `dotClassName` (via `bg-current`) and is centred on the first line of
 * its item using the `lh` unit, so it stays aligned at any font size.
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
        <li key={item} className={`flex items-start gap-3 ${itemClassName}`}>
          <span
            aria-hidden
            className={`mt-[calc(0.5lh-3px)] size-1.5 shrink-0 rounded-full bg-current ${dotClassName}`}
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

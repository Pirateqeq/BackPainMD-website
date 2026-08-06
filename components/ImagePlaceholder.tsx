/**
 * Temporary stand-in for photography.
 * Swap each instance for a `next/image` once real assets are available.
 */
export default function ImagePlaceholder({
  label,
  className = "",
  ratio = "aspect-[4/3]",
}: {
  /** Describes the intended photo, e.g. "Clinic exterior". */
  label: string;
  className?: string;
  /** Tailwind aspect-ratio utility. */
  ratio?: string;
}) {
  return (
    <div
      role="img"
      aria-label={`Placeholder: ${label}`}
      className={`flex items-center justify-center rounded-xl border border-dashed border-sand-300 bg-sand-100 ${ratio} ${className}`}
    >
      <span className="px-4 text-center text-xs uppercase tracking-[0.12em] text-sand-700">
        {label}
      </span>
    </div>
  );
}

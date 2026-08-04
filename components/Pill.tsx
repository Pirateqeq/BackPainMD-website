import type { ReactNode } from "react";

type PillProps = {
  href: string;
  children: ReactNode;
  /** Screen-reader label, when the visible text isn't self-explanatory. */
  label?: string;
  className?: string;
};

export default function Pill({ href, children, label, className = "" }: PillProps) {
  const external = href.startsWith("http");

  const styles =
    "inline-flex items-center justify-center rounded-full bg-white " +
    "px-6 py-3 sm:px-5 sm:py-2.5 " +
    "text-[11px] font-medium uppercase leading-snug tracking-[0.06em] text-black " +
    "shadow-sm transition hover:bg-white/90 hover:shadow-md " +
    "focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70 " +
    "focus-visible:ring-offset-2 focus-visible:ring-offset-transparent";

  return (
    <a
      href={href}
      aria-label={label}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={`${styles} ${className}`}
    >
      <span className="block text-balance text-center">{children}</span>
    </a>
  );
}
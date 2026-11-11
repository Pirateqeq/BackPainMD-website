import Link from "next/link";
import type { ReactNode } from "react";

const base =
  "inline-flex items-center justify-center rounded-full px-6 py-3 text-[11px] font-medium uppercase tracking-[0.06em] transition " +
  "focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2";

const variants = {
  primary: "bg-ink text-white hover:opacity-90 focus-visible:ring-ink/40",
  secondary:
    "border border-ink/20 text-ink hover:bg-ink/5 focus-visible:ring-ink/40",
  /** For dark backgrounds such as the home hero. */
  light:
    "bg-white text-ink shadow-sm hover:bg-white/90 hover:shadow-md focus-visible:ring-white/70 focus-visible:ring-offset-transparent",
  /** Outline counterpart to `light`. */
  lightOutline:
    "border border-white/60 text-white hover:bg-white/10 focus-visible:ring-white/70 focus-visible:ring-offset-transparent",
} as const;

/**
 * Pill-shaped CTA. Renders a `next/link` for internal routes and a plain
 * anchor for tel:/mailto:/external URLs.
 */
export default function Button({
  href,
  children,
  variant = "primary",
}: {
  href: string;
  children: ReactNode;
  variant?: keyof typeof variants;
}) {
  const className = `${base} ${variants[variant]}`;

  if (href.startsWith("/")) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }

  const external = href.startsWith("http");

  return (
    <a
      href={href}
      className={className}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
    >
      {children}
    </a>
  );
}

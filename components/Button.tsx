import Link from "next/link";
import type { ReactNode } from "react";

const base =
  "rounded-full px-6 py-3 text-[11px] font-medium uppercase tracking-[0.06em] transition";

const variants = {
  primary: "bg-ink text-white hover:opacity-90",
  secondary: "border border-ink/20 text-ink hover:bg-ink/5",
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

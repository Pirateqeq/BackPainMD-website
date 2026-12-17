import type { ReactNode } from "react";

/** The `h2` used at the top of every content section. */
export default function SectionHeading({ children }: { children: ReactNode }) {
  return (
    <h2 className="text-xl font-medium tracking-tight sm:text-2xl">
      {children}
    </h2>
  );
}

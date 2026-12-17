import type { ReactNode } from "react";

/**
 * Shared wrapper for the inner pages: sand background, page title,
 * optional lead paragraph, and a centered content column. Fills the viewport
 * below the 4rem header, so the footer never floats mid-screen.
 */
export default function PageShell({
  title,
  lead,
  children,
}: {
  title: string;
  lead?: string;
  children: ReactNode;
}) {
  return (
    <main className="min-h-[calc(100dvh-4rem)] bg-sand-50 text-ink">
      <div className="mx-auto w-full max-w-5xl px-6 pt-12 pb-20 sm:px-8 sm:pt-16 sm:pb-28">
        <header className="max-w-2xl">
          <h1 className="text-3xl font-normal tracking-tight sm:text-5xl">
            {title}
          </h1>
          {lead && (
            <p className="mt-4 text-base leading-relaxed text-ink/70 sm:text-lg">
              {lead}
            </p>
          )}
        </header>

        <div className={lead ? "mt-12 sm:mt-16" : "mt-8 sm:mt-10"}>
          {children}
        </div>
      </div>
    </main>
  );
}

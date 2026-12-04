import Link from "next/link";
import type { ReactNode } from "react";
import { Logo } from "@/components/logo";

/**
 * Small shared shell for the legal placeholder pages, so /privacy and
 * /terms are real routes rather than dead links in the sign-up form.
 */
export function SimplePage({
  title,
  intro,
  children,
}: {
  title: string;
  intro: string;
  children: ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b border-line bg-canvas">
        <div className="mx-auto flex w-full max-w-3xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <Logo />

          <Link
            href="/"
            className="rounded-full px-3 py-2 text-sm font-medium text-ink-soft transition-colors hover:bg-white hover:text-ink"
          >
            Back to home
          </Link>
        </div>
      </header>

      <main
        id="main"
        className="mx-auto w-full max-w-3xl flex-1 px-4 py-10 sm:px-6 sm:py-14"
      >
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          {title}
        </h1>
        <p className="mt-3 leading-relaxed text-ink-soft">{intro}</p>

        <div className="mt-8 space-y-4 rounded-2xl border border-line bg-surface p-6 text-sm leading-relaxed text-ink-soft">
          {children}
        </div>

        <p className="mt-6 text-xs text-ink-soft">
          Placeholder document — it will be replaced before real accounts are
          enabled.
        </p>
      </main>
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/logo";
import { RegisterForm } from "@/components/register-form";

export const metadata: Metadata = {
  title: "Create your account",
  description:
    "Create a CareerOS account. This screen is a UI prototype — no account is created and no data is stored yet.",
};

export default function RegisterPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b border-line bg-canvas">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <Logo />

          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium text-ink-soft transition-colors hover:bg-white hover:text-ink"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.8}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="h-4 w-4"
            >
              <path d="M19 12H5" />
              <path d="m11 18-6-6 6-6" />
            </svg>
            Back to home
          </Link>
        </div>
      </header>

      <main
        id="main"
        className="flex flex-1 items-start justify-center px-4 py-10 sm:px-6 sm:py-14"
      >
        <div className="w-full max-w-lg">
          <div className="rounded-3xl border border-line bg-surface p-6 shadow-[0_30px_70px_-55px_rgba(17,17,20,0.5)] sm:p-8">
            <span className="inline-flex rounded-full border border-line px-2.5 py-1 text-[11px] font-medium text-ink-soft">
              UI prototype
            </span>
            <h1 className="mt-3 text-2xl font-semibold tracking-tight">
              Create your account
            </h1>

            <p className="mt-2 text-sm leading-relaxed text-ink-soft">
              Start with a few details. You can add skills and goals later.
            </p>

            <div className="mt-5 rounded-xl border border-accent/20 bg-accent-soft px-3.5 py-3 text-[13px] leading-relaxed text-ink">
              <strong className="font-semibold">
                No account is created yet.
              </strong>{" "}
              This screen validates your details only — CareerOS has no database
              or authentication service. Passwords are never sent or stored.
            </div>

            <RegisterForm />
          </div>

          <p className="mt-4 text-center text-xs leading-relaxed text-ink-soft">
            Prototype build. When real accounts exist, this page will require a
            backend with an authentication library — never plaintext passwords
            (SRS SEC-01).
          </p>
        </div>
      </main>
    </div>
  );
}

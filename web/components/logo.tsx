import Link from "next/link";

/**
 * CareerOS symbol: a rising route that ends in an arrowhead.
 * Direction, progress and clarity — no gradient, no robot, works at 24px.
 * Change `currentColor` to restyle it everywhere it is used.
 */
export function LogoMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M4.5 24.5 12 17l6 4 9-12"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M20.5 9H27v6.5"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Full lockup: symbol + wordmark. Used in the navbar and the
 * registration screen so the mark is always identical.
 */
export function Logo({
  href = "/",
  className = "",
}: {
  href?: string;
  className?: string;
}) {
  return (
    <Link
      href={href}
      aria-label="CareerOS — home"
      className={`inline-flex items-center gap-2 rounded-full ${className}`}
    >
      <LogoMark className="h-8 w-8 text-accent" />
      <span className="text-[1.05rem] font-semibold tracking-tight text-ink">
        Career<span className="text-accent">OS</span>
      </span>
    </Link>
  );
}

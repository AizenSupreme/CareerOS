import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "quiet";
type Size = "sm" | "md" | "lg";

const base =
  "group inline-flex items-center justify-center gap-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all duration-200 disabled:pointer-events-none disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary:
    "bg-accent text-[#04201d] shadow-[0_16px_36px_-20px_rgba(20,184,166,0.85)] hover:-translate-y-0.5 hover:bg-accent-hover hover:shadow-[0_20px_44px_-18px_rgba(20,184,166,0.7)] active:translate-y-0",
  secondary:
    "border border-line-strong bg-white/[0.03] text-ink hover:border-accent/40 hover:bg-white/[0.06]",
  quiet: "text-ink-soft hover:bg-white/[0.04] hover:text-ink",
};

const sizes: Record<Size, string> = {
  sm: "px-4 py-2 text-[13px]",
  md: "px-5 py-3 text-sm",
  lg: "px-6 py-3.5 text-[15px]",
};

/**
 * Shared link styled as a button, so every call to action in the
 * navbar, hero and footer looks and behaves the same way.
 */
export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  className = "",
  onClick,
  children,
}: {
  href: string;
  variant?: Variant;
  size?: Size;
  className?: string;
  onClick?: () => void;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {children}
    </Link>
  );
}

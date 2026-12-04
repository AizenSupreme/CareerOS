import Link from "next/link";
import { Logo } from "@/components/logo";
import { Container } from "@/components/landing/container";

const navigation = [
  { href: "/#top", label: "Home" },
  { href: "/#how-it-works", label: "How It Works" },
  { href: "/#careers", label: "Careers" },
  { href: "/#resources", label: "Resources" },
  { href: "/#about", label: "About" },
];

const product = [
  { href: "/register", label: "Career Assessment" },
  { href: "/#careers", label: "Career Recommendations" },
  { href: "/#skill-gap", label: "Skill Gap Analysis" },
  { href: "/#resources", label: "Learning Roadmaps" },
  { href: "/#progress", label: "Progress Tracking" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-[#060910]">
      <Container className="py-14 sm:py-16">
        <div className="grid gap-10 md:grid-cols-[1.5fr_0.75fr_0.95fr] md:gap-8">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-4 text-[13px] font-medium text-ink">
              Career Intelligence &amp; Personalized Development
            </p>
            <p className="mt-2 text-[12px] leading-relaxed text-ink-soft">
              Assess your skills, discover fitting careers, close the gaps and
              follow a roadmap to career readiness.
            </p>
            <span className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-accent/25 bg-accent-soft px-2.5 py-1 text-[10px] font-medium text-accent">
              <span
                className="h-1.5 w-1.5 rounded-full bg-accent"
                aria-hidden="true"
              />
              Early preview build
            </span>
          </div>

          <nav aria-label="Footer navigation">
            <h2 className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-soft">
              Navigation
            </h2>
            <ul className="mt-4 space-y-2.5">
              {navigation.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[12.5px] text-ink-soft transition-colors hover:text-ink"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Product">
            <h2 className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-soft">
              Product
            </h2>
            <ul className="mt-4 space-y-2.5">
              {product.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-[12.5px] text-ink-soft transition-colors hover:text-ink"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[11px] text-ink-soft">
            © 2026 CareerOS. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <Link
              href="/privacy"
              className="text-[11px] text-ink-soft transition-colors hover:text-ink"
            >
              Privacy
            </Link>
            <Link
              href="/terms"
              className="text-[11px] text-ink-soft transition-colors hover:text-ink"
            >
              Terms
            </Link>
            <Link
              href="/#top"
              className="text-[11px] text-ink-soft transition-colors hover:text-ink"
            >
              Back to top ↑
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}

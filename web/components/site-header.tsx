"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ButtonLink } from "@/components/button-link";
import { Logo } from "@/components/logo";
import { Container } from "@/components/landing/container";
import { Icon } from "@/components/landing/icons";

const links = [
  { href: "/#top", label: "Home" },
  { href: "/#how-it-works", label: "How It Works" },
  { href: "/#careers", label: "Careers" },
  { href: "/#resources", label: "Resources" },
  { href: "/#about", label: "About" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 border-b backdrop-blur-xl transition-colors duration-300 ${
        scrolled
          ? "border-line bg-canvas shadow-[0_18px_40px_-32px_rgba(0,0,0,0.9)]"
          : "border-line/60 bg-canvas/75"
      }`}
    >
      <Container>
        <div className="flex h-[68px] items-center justify-between gap-6">
          <Logo />

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="rounded-full px-3 py-2 text-[13px] font-medium text-ink-soft transition-colors hover:bg-white/[0.04] hover:text-ink"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="hidden items-center gap-2 lg:flex">
            <Link
              href="/register"
              title="Login is not available in this preview — registration is a UI prototype."
              className="rounded-full px-3.5 py-2 text-[13px] font-medium text-ink-soft transition-colors hover:text-ink"
            >
              Login
            </Link>
            <ButtonLink href="/register" size="sm">
              Get Started
              <Icon
                name="arrowRight"
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </ButtonLink>
          </div>

          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            className="grid h-10 w-10 place-items-center rounded-xl border border-line text-ink-soft transition-colors hover:border-line-strong hover:text-ink lg:hidden"
          >
            <Icon name={open ? "close" : "menu"} className="h-5 w-5" />
          </button>
        </div>
      </Container>

      {open ? (
        <div
          id="mobile-menu"
          className="animate-fade-in border-t border-line bg-canvas/95 backdrop-blur-xl lg:hidden"
        >
          <Container className="pb-5 pt-3">
            <nav aria-label="Mobile primary">
              <ul className="space-y-1">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="flex items-center justify-between rounded-xl px-3 py-3 text-sm font-medium text-ink-soft transition-colors hover:bg-white/[0.04] hover:text-ink"
                    >
                      {link.label}
                      <Icon name="arrowRight" className="h-4 w-4 text-line-strong" />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="mt-3 grid gap-2 border-t border-line pt-4">
              <Link
                href="/register"
                onClick={() => setOpen(false)}
                title="Login is not available in this preview — registration is a UI prototype."
                className="rounded-full px-4 py-3 text-center text-sm font-medium text-ink-soft transition-colors hover:bg-white/[0.04] hover:text-ink"
              >
                Login
              </Link>
              <ButtonLink
                href="/register"
                size="md"
                className="w-full"
                onClick={() => setOpen(false)}
              >
                Get Started
                <Icon name="arrowRight" className="h-4 w-4" />
              </ButtonLink>
            </div>
          </Container>
        </div>
      ) : null}
    </header>
  );
}

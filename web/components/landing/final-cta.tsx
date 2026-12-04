import { ButtonLink } from "@/components/button-link";
import { Container } from "@/components/landing/container";
import { Icon } from "@/components/landing/icons";
import { Reveal } from "@/components/landing/reveal";

export function FinalCTA() {
  return (
    <section className="py-20 sm:py-24 lg:py-28">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-accent/20 bg-surface px-6 py-14 text-center shadow-[0_40px_100px_-60px_rgba(20,184,166,0.5)] sm:px-10 sm:py-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-70"
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(148,163,184,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.045) 1px, transparent 1px)",
                backgroundSize: "52px 52px",
                maskImage:
                  "radial-gradient(ellipse 65% 80% at 50% 0%, #000 20%, transparent 75%)",
                WebkitMaskImage:
                  "radial-gradient(ellipse 65% 80% at 50% 0%, #000 20%, transparent 75%)",
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[42rem] max-w-full -translate-x-1/2 rounded-full bg-accent/[0.14] blur-[110px]"
            />

            <div className="relative mx-auto max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent-soft px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">
                <Icon name="sparkles" className="h-3.5 w-3.5" />
                Your next step
              </span>

              <h2 className="mt-5 text-balance text-[2rem] font-semibold leading-[1.08] tracking-[-0.035em] text-ink sm:text-4xl lg:text-[2.9rem]">
                Ready to build your career?
              </h2>
              <p className="mx-auto mt-4 max-w-lg text-pretty text-[15px] leading-relaxed text-ink-soft sm:text-base">
                Discover where your skills can take you — and what it takes to
                get there.
              </p>

              <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
                <ButtonLink
                  href="/register"
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  Get Started
                  <Icon
                    name="arrowRight"
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  />
                </ButtonLink>
                <ButtonLink
                  href="/#how-it-works"
                  variant="secondary"
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  Explore How It Works
                  <Icon name="arrowUpRight" className="h-4 w-4 text-accent" />
                </ButtonLink>
              </div>

              <p className="mt-5 text-[11px] text-ink-soft">
                Preview build — example data only. Accounts are not available
                yet.
              </p>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

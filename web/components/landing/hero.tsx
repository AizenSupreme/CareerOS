import { ButtonLink } from "@/components/button-link";
import { Container } from "@/components/landing/container";
import { DashboardPreview } from "@/components/landing/dashboard-preview";
import { Icon } from "@/components/landing/icons";
import { Reveal } from "@/components/landing/reveal";

const proofPoints = [
  "Explainable matches",
  "Skill-gap clarity",
  "Prerequisite-aware roadmaps",
];

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden pb-16 pt-14 sm:pb-20 sm:pt-20 lg:pb-24 lg:pt-24"
    >
      <div
        aria-hidden="true"
        className="landing-grid pointer-events-none absolute inset-x-0 top-0 h-[620px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[460px] w-[900px] -translate-x-1/2 rounded-full bg-[#14b8a6]/[0.07] blur-[130px]"
      />

      <Container className="relative">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-[1.02fr_0.98fr] lg:gap-10 xl:gap-16">
          <Reveal className="min-w-0">
            <div className="max-w-xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent-soft px-3 py-1.5 text-[11px] font-medium tracking-wide text-accent">
                <Icon name="sparkles" className="h-3.5 w-3.5" />
                AI-Powered Career Platform
              </span>

              <h1 className="mt-6 text-balance text-[clamp(2.65rem,7.4vw,4.35rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-ink">
                <span className="block">Your Career.</span>
                <span className="block">
                  Your <span className="text-accent">Skills.</span>
                </span>
                <span className="block">
                  Your <span className="text-accent">Roadmap.</span>
                </span>
              </h1>

              <p className="mt-6 max-w-lg text-pretty text-[15px] leading-relaxed text-ink-soft sm:text-[17px] sm:leading-8">
                CareerOS connects your skills, interests and career goals with
                real-world job requirements — then gives you a personalized path
                to become career-ready.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <ButtonLink
                  href="/register"
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  Build Your Career Profile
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
                  <Icon name="play" className="h-4 w-4 text-accent" />
                  See How It Works
                </ButtonLink>
              </div>

              <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2.5">
                {proofPoints.map((point) => (
                  <li
                    key={point}
                    className="flex items-center gap-1.5 text-xs text-ink-soft"
                  >
                    <Icon
                      name="check"
                      className="h-3.5 w-3.5 text-accent"
                    />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={140} className="min-w-0">
            <DashboardPreview />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

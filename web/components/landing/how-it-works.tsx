import { Container } from "@/components/landing/container";
import { Reveal } from "@/components/landing/reveal";
import { SectionHeading } from "@/components/landing/section-heading";

const steps = [
  {
    number: "01",
    title: "Assess",
    body: "Tell us about your skills, interests and goals.",
  },
  {
    number: "02",
    title: "Discover",
    body: "Get career options that fit your profile.",
  },
  {
    number: "03",
    title: "Identify",
    body: "Understand the skills you need to develop.",
  },
  {
    number: "04",
    title: "Learn",
    body: "Follow a personalized roadmap with relevant resources.",
  },
  {
    number: "05",
    title: "Track",
    body: "Monitor your progress and career readiness.",
  },
];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="py-20 sm:py-24 lg:py-28"
    >
      <Container>
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow="The journey"
            title="How CareerOS Works"
            description="A simple, guided journey from self-assessment to career readiness."
          />
        </Reveal>

        <div className="relative mt-14">
          <span
            aria-hidden="true"
            className="absolute bottom-6 left-5 top-6 w-px bg-gradient-to-b from-transparent via-line to-transparent lg:hidden"
          />
          <span
            aria-hidden="true"
            className="absolute left-0 right-0 top-5 hidden h-px bg-gradient-to-r from-transparent via-line to-transparent lg:block"
          />

          <ol className="relative grid gap-8 lg:grid-cols-5 lg:gap-4">
            {steps.map((step, index) => (
              <li key={step.number} className="relative min-w-0">
                <Reveal delay={index * 70}>
                  <div className="flex gap-4 lg:block">
                    <span className="relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full border border-accent/30 bg-canvas text-[11px] font-semibold tracking-wide text-accent shadow-[0_0_0_5px_var(--color-canvas)]">
                      {step.number}
                    </span>
                    <div className="min-w-0 pt-1 lg:pt-5">
                      <h3 className="text-base font-semibold tracking-tight text-ink">
                        {step.title}
                      </h3>
                      <p className="mt-1.5 text-[13px] leading-relaxed text-ink-soft">
                        {step.body}
                      </p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}

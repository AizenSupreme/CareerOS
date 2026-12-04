import { Container } from "@/components/landing/container";
import { Icon, type IconName } from "@/components/landing/icons";
import { Reveal } from "@/components/landing/reveal";
import { SectionHeading } from "@/components/landing/section-heading";

const problems: {
  label: string;
  title: string;
  body: string;
  icon: IconName;
}[] = [
  {
    label: "01",
    title: "Too Many Career Choices",
    body: "Students often struggle to understand which career paths actually fit their profile.",
    icon: "compass",
  },
  {
    label: "02",
    title: "Unclear Skill Requirements",
    body: "It can be difficult to know which skills employers expect for a target career.",
    icon: "listCheck",
  },
  {
    label: "03",
    title: "No Clear Learning Path",
    body: "Even after choosing a career, students may not know what to learn first.",
    icon: "map",
  },
];

const flow: { label: string; icon: IconName }[] = [
  { label: "Your Profile", icon: "user" },
  { label: "Career Match", icon: "target" },
  { label: "Skill Gap", icon: "scan" },
  { label: "Learning Roadmap", icon: "route" },
  { label: "Career Readiness", icon: "award" },
];

export function ProblemSolution() {
  return (
    <section
      id="about"
      className="border-y border-line/80 bg-surface/30 py-20 sm:py-24 lg:py-28"
    >
      <Container>
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow="Why CareerOS"
            title="Career decisions shouldn't feel like guesswork."
            description="The hard part is rarely finding a list of careers. It is knowing which one fits, what it requires, and what to do next."
          />
        </Reveal>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {problems.map((problem, index) => (
            <Reveal key={problem.title} delay={index * 80}>
              <article className="group h-full rounded-2xl border border-line bg-canvas p-6 transition-all duration-300 hover:-translate-y-1 hover:border-line-strong hover:bg-surface">
                <div className="flex items-center justify-between">
                  <span className="grid h-10 w-10 place-items-center rounded-xl border border-line bg-white/[0.03] text-ink-soft transition-colors group-hover:border-accent/25 group-hover:text-accent">
                    <Icon name={problem.icon} className="h-5 w-5" />
                  </span>
                  <span className="text-[10px] font-semibold tracking-[0.16em] text-ink-soft/60">
                    {problem.label}
                  </span>
                </div>
                <h3 className="mt-5 text-base font-semibold tracking-tight text-ink">
                  {problem.title}
                </h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-ink-soft">
                  {problem.body}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <div className="relative mt-12 overflow-hidden rounded-3xl border border-line bg-canvas p-6 sm:p-8">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-32 h-72 w-72 rounded-full bg-accent/[0.08] blur-3xl"
            />

            <div className="relative grid gap-8 lg:grid-cols-[280px_minmax(0,1fr)] lg:items-center">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">
                  One connected system
                </p>
                <h3 className="mt-3 text-[1.35rem] font-semibold leading-tight tracking-tight text-ink sm:text-2xl">
                  CareerOS connects the three.
                </h3>
                <p className="mt-2 text-[13px] leading-relaxed text-ink-soft">
                  Your profile feeds the match. The match defines the gap. The
                  gap becomes the roadmap.
                </p>
              </div>

              <div className="flex flex-col gap-2 lg:flex-row lg:items-center">
                {flow.map((item, index) => (
                  <div
                    key={item.label}
                    className="flex min-w-0 flex-1 flex-col items-center lg:flex-row"
                  >
                    <div
                      className={`flex w-full min-w-0 flex-1 items-center gap-3 rounded-xl border px-3 py-3 lg:flex-col lg:items-center lg:justify-center lg:gap-2.5 lg:px-2 lg:py-4 lg:text-center ${
                        index === flow.length - 1
                          ? "border-accent/30 bg-accent-soft"
                          : "border-line bg-surface/60"
                      }`}
                    >
                      <span
                        className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg border ${
                          index === flow.length - 1
                            ? "border-accent/25 bg-accent/10 text-accent"
                            : "border-line bg-canvas text-ink-soft"
                        }`}
                      >
                        <Icon name={item.icon} className="h-4 w-4" />
                      </span>
                      <span
                        className={`min-w-0 text-[10px] font-semibold uppercase leading-tight tracking-[0.1em] ${
                          index === flow.length - 1
                            ? "text-accent"
                            : "text-ink"
                        }`}
                      >
                        {item.label}
                      </span>
                    </div>

                    {index < flow.length - 1 ? (
                      <>
                        <Icon
                          name="arrowDown"
                          className="mx-auto h-4 w-4 shrink-0 text-accent/50 lg:hidden"
                        />
                        <Icon
                          name="arrowRight"
                          className="mx-1 hidden h-3.5 w-3.5 shrink-0 text-accent/40 lg:block"
                        />
                      </>
                    ) : null}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

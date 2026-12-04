import { Container } from "@/components/landing/container";
import { Icon, type IconName } from "@/components/landing/icons";
import { ProgressBar, ReadinessRing } from "@/components/landing/progress-bar";
import { Reveal } from "@/components/landing/reveal";
import { SectionHeading } from "@/components/landing/section-heading";

type StepStatus = "completed" | "current" | "upcoming";

const steps: {
  title: string;
  description: string;
  status: StepStatus;
  resource: string;
  resourceIcon: IconName;
}[] = [
  {
    title: "Python Fundamentals",
    description: "Core syntax, functions and problem solving.",
    status: "completed",
    resource: "Official Documentation",
    resourceIcon: "globe",
  },
  {
    title: "NumPy & Pandas",
    description: "Load, clean and reshape real datasets.",
    status: "completed",
    resource: "YouTube",
    resourceIcon: "play",
  },
  {
    title: "Statistics",
    description: "Descriptive statistics and hypothesis testing.",
    status: "completed",
    resource: "Coursera",
    resourceIcon: "book",
  },
  {
    title: "SQL",
    description: "Joins, aggregations and analytical queries.",
    status: "completed",
    resource: "LeetCode / HackerRank",
    resourceIcon: "code",
  },
  {
    title: "Power BI",
    description: "Build dashboards that explain a decision.",
    status: "current",
    resource: "Udemy",
    resourceIcon: "layers",
  },
  {
    title: "Data Visualization",
    description: "Choose and design the right chart for the message.",
    status: "upcoming",
    resource: "Official Documentation",
    resourceIcon: "globe",
  },
  {
    title: "Real-World Project",
    description: "Ship a portfolio project from question to insight.",
    status: "upcoming",
    resource: "YouTube",
    resourceIcon: "play",
  },
];

const resources: { name: string; icon: IconName; note: string }[] = [
  { name: "YouTube", icon: "play", note: "Free video walkthroughs" },
  { name: "Coursera", icon: "book", note: "Structured courses" },
  { name: "Udemy", icon: "layers", note: "Focused skill courses" },
  { name: "Official Documentation", icon: "globe", note: "Primary reference" },
  { name: "LeetCode / HackerRank", icon: "code", note: "Practice problems" },
];

function statusLabel(status: StepStatus) {
  if (status === "completed") return "Completed";
  if (status === "current") return "In progress";
  return "Upcoming";
}

export function RoadmapPreview() {
  return (
    <section id="resources" className="py-20 sm:py-24 lg:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow="Personalized roadmap"
            title="Turn skill gaps into a clear learning path."
            description="Skills are ordered by prerequisite, so you always know what to learn next — and why it comes before the step after it."
          />
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.34fr_0.66fr] lg:items-start lg:gap-8">
          <Reveal className="min-w-0">
            <div className="relative">
              <span
                aria-hidden="true"
                className="absolute bottom-7 left-4 top-7 w-px bg-gradient-to-b from-accent/40 via-line to-line"
              />

              <ol className="relative space-y-2.5">
                {steps.map((step, index) => {
                  const completed = step.status === "completed";
                  const current = step.status === "current";

                  return (
                    <li
                      key={step.title}
                      className="relative min-w-0 pl-12 sm:pl-14"
                    >
                      <span
                        className={`absolute left-0 top-3 grid h-8 w-8 place-items-center rounded-full border text-[10px] font-semibold ${
                          completed
                            ? "border-accent/40 bg-accent text-[#04201d]"
                            : current
                              ? "border-accent bg-accent-soft text-accent shadow-[0_0_0_4px_rgba(20,184,166,0.08)]"
                              : "border-line bg-surface text-ink-soft"
                        }`}
                      >
                        {completed ? (
                          <Icon name="check" className="h-4 w-4" />
                        ) : current ? (
                          <Icon name="play" className="h-3.5 w-3.5" />
                        ) : (
                          String(index + 1).padStart(2, "0")
                        )}
                      </span>

                      <div
                        className={`rounded-xl border p-4 transition-colors sm:p-5 ${
                          current
                            ? "border-accent/35 bg-accent-soft/45"
                            : completed
                              ? "border-line bg-surface/45"
                              : "border-line bg-surface/25"
                        }`}
                      >
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <div className="min-w-0">
                            <h3
                              className={`text-[13.5px] font-semibold tracking-tight ${
                                completed ? "text-ink-soft" : "text-ink"
                              }`}
                            >
                              {step.title}
                            </h3>
                            <p className="mt-0.5 text-[11.5px] leading-relaxed text-ink-soft">
                              {step.description}
                            </p>
                          </div>
                          <span
                            className={`shrink-0 rounded-full border px-2 py-0.5 text-[9px] font-medium ${
                              completed
                                ? "border-line bg-canvas text-ink-soft"
                                : current
                                  ? "border-accent/30 bg-accent/10 text-accent"
                                  : "border-line bg-canvas text-ink-soft/70"
                            }`}
                          >
                            {statusLabel(step.status)}
                          </span>
                        </div>

                        <div className="mt-3 flex items-center gap-1.5 text-[10px] text-ink-soft">
                          <Icon
                            name={step.resourceIcon}
                            className="h-3 w-3 text-accent/70"
                          />
                          {step.resource}
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>
          </Reveal>

          <Reveal delay={140} className="min-w-0 lg:sticky lg:top-24">
            <div className="space-y-4">
              <div className="rounded-2xl border border-line bg-surface p-5">
                <div className="flex items-center gap-4">
                  <ReadinessRing
                    value={62}
                    size={76}
                    stroke={6}
                    textClassName="text-base"
                  />
                  <div className="min-w-0">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-soft">
                      Career readiness
                    </p>
                    <p className="mt-1 text-2xl font-semibold leading-none tracking-tight text-ink">
                      62%
                    </p>
                    <p className="mt-1.5 text-[11px] text-ink-soft">
                      4 of 7 skills developed
                    </p>
                  </div>
                </div>

                <div className="mt-5 border-t border-line pt-4">
                  <div className="flex items-center justify-between text-[10px]">
                    <span className="text-ink-soft">Roadmap progress</span>
                    <span className="font-medium text-ink">4 / 7</span>
                  </div>
                  <ProgressBar
                    value={57}
                    className="mt-1.5 h-1.5"
                    tone="bg-accent"
                    label="Roadmap progress: 4 of 7 steps complete"
                  />
                </div>

                <p className="mt-4 rounded-lg border border-accent/20 bg-accent-soft px-3 py-2.5 text-[11px] leading-relaxed text-accent">
                  Next up: Power BI fundamentals
                </p>
              </div>

              <div className="rounded-2xl border border-line bg-surface/55 p-5">
                <h3 className="text-[13.5px] font-semibold tracking-tight text-ink">
                  Learning resources
                </h3>
                <p className="mt-1 text-[11px] leading-relaxed text-ink-soft">
                  Example sources attached to roadmap steps.
                </p>
                <ul className="mt-4 space-y-2.5">
                  {resources.map((resource) => (
                    <li
                      key={resource.name}
                      className="flex items-center gap-2.5 text-[11.5px] text-ink"
                    >
                      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-md border border-line bg-canvas text-ink-soft">
                        <Icon name={resource.icon} className="h-3 w-3" />
                      </span>
                      <span className="min-w-0 flex-1 truncate">
                        {resource.name}
                      </span>
                      <span className="hidden shrink-0 text-[9.5px] text-ink-soft sm:inline">
                        {resource.note}
                      </span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 border-t border-line pt-3 text-[10px] leading-relaxed text-ink-soft">
                  Resource names are illustrative examples. Curated links arrive
                  with the roadmap module.
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        <p className="mt-6 text-center text-[11px] leading-relaxed text-ink-soft">
          Illustrative roadmap — example sequence and progress, not a live plan.
        </p>
      </Container>
    </section>
  );
}
